import { useId, useState, type FormEvent } from 'react';
import { BookOpen, CalendarDays, Clock3, Flag, Plus, Tags } from 'lucide-react';
import { durations, freshInput } from '../components/EntryFields';
import { Select } from '../components/Select';
import { Button, IconButton, Toolbar } from '../components/ui';
import { asLocalDate, dateToDeadline } from '../lib/engine';
import { useApp } from '../state/AppState';
import { KINDS, type EntryInput } from '../types';

const kinds = Object.entries(KINDS).filter(([kind]) => kind !== 'capture') as [EntryInput['kind'], string][];
const importanceOptions = [[1, 'Baixa'], [2, 'Média'], [3, 'Alta']] as const;

export function QuickEntry() {
  const { data, ready, addEntry } = useApp();
  const [draft, setDraft] = useState(freshInput);
  const [dateOpen, setDateOpen] = useState(false);
  const dateId = useId();
  const day = asLocalDate(draft.dueAt);
  const subject = data.subjects.find(({ id }) => draft.subjectId === id);
  const change = <K extends keyof EntryInput>(field: K, value: EntryInput[K]) => setDraft((current) => ({ ...current, [field]: value }));
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = draft.title.trim();
    if (!ready || !title) return;
    const { importance, minutes } = draft.kind === 'task' ? draft : freshInput();
    addEntry({ ...draft, title, subjectId: subject?.id, importance, minutes }, { confirmSaved: true });
    setDraft(freshInput());
    setDateOpen(false);
    event.currentTarget.querySelector('input')?.focus();
  };

  const dateLabel = draft.kind === 'event' ? 'Data' : 'Prazo';
  const details = [
    KINDS[draft.kind], subject?.title,
    day ? day.split('-').reverse().join('/') : undefined,
    draft.kind === 'task' && draft.importance !== 2 ? 'Importância: ' + importanceOptions.find(([key]) => key === draft.importance)?.[1] : undefined,
    draft.kind === 'task' && draft.minutes !== 25 ? draft.minutes + ' min' : undefined,
  ].filter(Boolean).join(' · ');
  return <form className="nw-quick-entry" aria-label="Captura rápida de tarefas" onSubmit={submit}>
    <div className="nw-quick-input">
      <input className="ds-input" name="title" aria-label="Título do registro" placeholder="Escreva uma tarefa…" maxLength={200}
        value={draft.title} onChange={(event) => change('title', event.target.value)} />
      <Button className="nw-quick-submit" type="submit" variant="primary" disabled={!ready || !draft.title.trim()}
        aria-label="Adicionar" icon={<Plus size={17} aria-hidden="true" />}><span>Adicionar</span></Button>
    </div>
    <Toolbar label="Detalhes do registro" className="nw-quick-tools">
      <IconButton label={'Definir ' + dateLabel.toLowerCase() + (day ? ' · ' + day.split('-').reverse().join('/') : '')}
        aria-expanded={dateOpen} aria-controls={dateId} variant="secondary" onClick={() => setDateOpen(!dateOpen)}>
        <CalendarDays size={18} aria-hidden="true" />
      </IconButton>
      <Select label="Matéria" className="ds-select-icon-only" icon={<BookOpen size={18} />} value={subject?.id ?? ''}
        displayValue={subject?.title ?? 'Sem matéria'} onChange={(id) => change('subjectId', id || undefined)}
        options={[[ '', 'Sem matéria'], ...data.subjects.map(({ id, title }) => [id, title] as const)]} />
      <Select label="Classificação" className="ds-select-icon-only" icon={<Tags size={18} />} value={draft.kind}
        displayValue={KINDS[draft.kind]} onChange={(kind) => change('kind', kind)} options={kinds} />
      {draft.kind === 'task' && <>
        <Select label="Importância" className="ds-select-icon-only" icon={<Flag size={18} />} value={draft.importance}
          displayValue={importanceOptions.find(([value]) => value === draft.importance)?.[1]}
          onChange={(importance) => change('importance', importance)} options={importanceOptions} />
        <Select label="Duração estimada" className="ds-select-icon-only" icon={<Clock3 size={18} />} value={draft.minutes}
          displayValue={draft.minutes + ' min'} onChange={(minutes) => change('minutes', minutes)}
          options={durations.map((minutes) => [minutes, minutes + ' min'])} />
      </>}
    </Toolbar>
    <div className="nw-quick-details">{details}</div>
    <div id={dateId} hidden={!dateOpen}>
      <label className="field-label">{dateLabel}<input className="ds-input" type="date" value={day}
        onChange={(event) => change('dueAt', dateToDeadline(event.target.value))} /></label>
    </div>
  </form>;
}
