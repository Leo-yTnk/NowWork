import { Disclosure } from '../components/Disclosure';
import { SelectField } from '../components/Select';
import { useApp } from '../state/AppState';
import { adaptiveEstimate } from '../lib/learning';
import { cyclicDependency } from '../lib/planning';
import { Button } from '../components/ui';
import type { Entry, EntryInput, Intention } from '../types';

export function TaskPlanningFields({ value, change, entryId }: { value: EntryInput; change: (next: EntryInput) => void; entryId?: string }) {
  const { data } = useApp();
  const dependencies = data.entries.filter((item) => item.kind === 'task' && item.id !== entryId &&
    (value.dependencies?.includes(item.id) || (item.status !== 'archived' && (!entryId || !cyclicDependency(data.entries, entryId, item.id)))));
  const estimate = adaptiveEstimate(data, { ...value, id: entryId ?? '' } as Entry);
  const intention = value.intention;
  return <Disclosure label={<>Planejamento, pré-requisitos e plano SE–ENTÃO</>}>
    <div className="cognitive-form-grid">
      <label className="field-label">Dia planejado<input className="ds-input" type="date" value={value.plannedOn ?? ''}
        onChange={(event) => change({ ...value, plannedOn: event.target.value || undefined })} /></label>
      <label className="field-label">Tipo de atividade (opcional)<input className="ds-input" maxLength={100} value={value.activityType ?? ''}
        placeholder="Ex.: lista de exercícios" onChange={(event) => change({ ...value, activityType: event.target.value || undefined })} /></label>
    </div>
    <label className="step-check"><input type="checkbox" checked={!!value.optional}
      onChange={(event) => change({ ...value, optional: event.target.checked })} /> Atividade opcional</label>
    {estimate && <div className="nw-stack">
      <p className="nw-muted">Mediana de {estimate.samples} tarefas semelhantes: {estimate.minutes} min. Tempos observados: {estimate.range.join('–')} min.</p>
      <Button size="sm" onClick={() => change({ ...value, minutes: Math.max(5, Math.min(600, estimate.minutes)) })}>Usar estimativa sugerida</Button>
    </div>}
    <Disclosure label={<>Pré-requisitos{value.dependencies?.length ? ' (' + value.dependencies.length + ')' : ''}</>}>
      {dependencies.length ? dependencies.map((task) => <label className="step-check" key={task.id}>
        <input type="checkbox" checked={value.dependencies?.includes(task.id) ?? false} onChange={(event) => change({ ...value,
          dependencies: event.target.checked ? [...(value.dependencies ?? []), task.id] : value.dependencies?.filter((id) => id !== task.id),
        })} />{task.title}</label>) : <p className="nw-muted">Crie outra tarefa para vinculá-la como pré-requisito.</p>}
      {value.dependencies?.filter((id) => !dependencies.some((entry) => entry.id === id)).map((id) =>
        <Button size="sm" key={id} onClick={() => change({ ...value, dependencies: value.dependencies?.filter((key) => key !== id) })}>Remover pré-requisito indisponível</Button>)}
    </Disclosure>
    <SelectField<Intention['type'] | ''> label="Plano SE–ENTÃO" value={intention?.type ?? ''} onChange={(type) =>
      change({ ...value, intention: type ? { type, value: '', action: intention?.action ?? '' } : undefined })}
      options={[[ '', 'Sem plano condicional'], ['time', 'Horário local'], ['event', 'Após compromisso agendado'],
        ['routine', 'Rotina pessoal'], ['completion', 'Ao concluir outra tarefa']]} />
    {intention && <div className="cognitive-form-grid">
      {intention.type === 'event' || intention.type === 'completion'
        ? <SelectField label="Se… (registro obrigatório)" value={intention.value}
          onChange={(target) => change({ ...value, intention: { ...intention, value: target } })}
          options={[[ '', 'Selecione um registro'], ...data.entries.filter((item) => item.id !== entryId &&
            (intention.type === 'event' ? item.kind === 'event' && item.eventTime : item.kind === 'task'))
            .map((item) => [item.id, item.title] as const)]} />
        : <label className="field-label">Se…<input className="ds-input" type={intention.type === 'time' ? 'time' : 'text'} required
          maxLength={160} value={intention.value}
          onChange={(event) => change({ ...value, intention: { ...intention, value: event.target.value } })} /></label>}
      <label className="field-label">Então eu vou…<input className="ds-input" required maxLength={300} value={intention.action}
        onChange={(event) => change({ ...value, intention: { ...intention, action: event.target.value } })} /></label>
    </div>}
    {intention && <p className="nw-muted">Os planos aparecem no NowWork. Use rotinas como lembretes que você mesmo reconhece.</p>}
  </Disclosure>;
}
