import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock3, LayoutGrid } from 'lucide-react';
import { Disclosure } from '../components/Disclosure';
import { Button, LinkButton, Surface } from '../components/ui';
import { SelectField } from '../components/Select';
import { asLocalDate, entryDueLabel, weekActivity } from '../lib/engine';
import { recommendations, intentionPrompt } from '../lib/decision';
import { dayCapacity, dueOnOrBefore } from '../lib/planning';
import { dayOffset } from '../lib/localDates';
import { dueReviews } from '../lib/learning';
import { sameRef } from '../lib/capture';
import { areas, routeHref, subjectViews, type SubjectView } from '../lib/navigation';
import { subjectShortcuts } from '../lib/subjectShortcuts';
import { useApp } from '../state/AppState';
import { describeRecord } from '../components/RecordLinks';
import { CapacitySummary } from './CapacityPlanner';
import { SubjectMark } from './Subjects';
import { QuickEntry } from './QuickEntry';
import { CompletionTrend } from './CompletionTrend';
import morningIllustration from '../assets/hero/morning.webp';
import afternoonIllustration from '../assets/hero/afternoon.webp';
import eveningIllustration from '../assets/hero/evening.webp';
import nightIllustration from '../assets/hero/night.webp';

const heroPeriods = [
  { start: 19, image: nightIllustration, greeting: 'Boa noite' },
  { start: 17, image: eveningIllustration, greeting: 'Bom fim de tarde' },
  { start: 12, image: afternoonIllustration, greeting: 'Boa tarde' },
  { start: 5, image: morningIllustration, greeting: 'Bom dia' },
] as const;
const agenda = routeHref({ area: 'planejar', view: 'agenda' });
const inbox = routeHref({ area: 'planejar', view: 'entrada' });

export function Dashboard({ subject, focus, capture, openTask }: {
  subject: (id: string, view: SubjectView) => void; focus: () => void; capture: () => void; openTask: (id: string) => void;
}) {
  const app = useApp();
  const { data } = app;
  const [now, setNow] = useState(() => new Date());
  const [expanded, setExpanded] = useState(false);
  const [choose, setChoose] = useState(false);
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 20_000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, []);
  const today = asLocalDate(now.toISOString());
  const tomorrow = dayOffset(today, 1);
  const plan = data.days.find((day) => day.day === today);
  const hero = heroPeriods.find(({ start }) => now.getHours() >= start) ?? heroPeriods[0];
  const capacity = dayCapacity(data, today);
  const events = data.entries.filter((entry) => entry.kind === 'event' && entry.status === 'active' && entry.dueAt &&
    Date.parse(entry.dueAt) >= +now && asLocalDate(entry.dueAt) <= dayOffset(today, 7)).sort((a, b) => a.dueAt!.localeCompare(b.dueAt!));
  const due = dueReviews(data, today);
  const candidates = recommendations(data, now);
  const accepted = candidates.filter(({ ref }) => !plan?.skipped?.some((skipped) => sameRef(skipped, ref)));
  const recommendation = data.cognitive.recommendations && !plan?.closed && !plan?.rest
    ? accepted.find(({ ref }) => plan?.pinned && sameRef(plan.pinned, ref)) ?? accepted[0] : undefined;
  const priorities = accepted.flatMap((item) => item.type === 'task' && item.entry.id !== recommendation?.ref.id ? [item.entry] : []);
  const tasks = data.entries.filter((entry) => entry.kind === 'task' && entry.status === 'active');
  const relevant = tasks.filter((entry) => dueOnOrBefore(entry, today) || !!entry.intention);
  const pendingInbox = data.entries.filter((entry) => entry.status === 'active' && ['capture', 'idea', 'worry'].includes(entry.kind));
  const days = weekActivity(data, now);
  const progress = days.at(-1)!;
  const confirmedMinutes = Math.floor(data.activity.filter((item) => asLocalDate(item.at) === today).reduce((sum, item) => sum + (item.effectiveSeconds ?? 0), 0) / 60);
  const shortcuts = subjectShortcuts(data.subjects, data.subjectVisits, now);
  const status = plan?.rest ? 'Dia de descanso' : plan?.closed || (progress.completed > 0 && !tasks.length && !events.some((item) => asLocalDate(item.dueAt) === today) && !due.length)
    ? 'Dia concluído' : capacity.excess > 0 ? 'Dia com excesso de atividades' : data.focus || progress.completed > 0 ? 'Dia em andamento'
      : capacity.blocks.length || capacity.planned || due.length || events.some((item) => asLocalDate(item.dueAt) === today) ? 'Dia planejado' : 'Dia sem atividades planejadas';
  const date = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  const nextDisplay = recommendation && describeRecord(data, recommendation.ref);
  const completed = data.entries.filter((entry) => entry.kind === 'task' && asLocalDate(entry.completedAt) === today);
  const reviewSubjects = [...new Set(due.map(({ subjectId }) => subjectId))];
  return <div className="nw-stack nw-dashboard">
    <header className="surface nw-welcome">
      <img className="nw-welcome-image" src={hero.image} alt="" fetchPriority="high" decoding="async" />
      <div className="nw-welcome-copy"><time className="nw-date" dateTime={today}><CalendarDays size={15} aria-hidden="true" />{date}</time>
        <h1>{hero.greeting}{data.profile.name.trim() ? ', ' + data.profile.name.trim() : ''}!</h1><p>{status}</p>
        <QuickEntry />
      </div>
    </header>
    <Surface className="nw-focus-card today-next">
      <div className="nw-focus-content nw-stack">
        <span className="nw-focus-label"><Clock3 size={16} /> Próxima ação</span>
        {data.focus || data.break ? <><h2>{data.focus ? 'Retomar a sessão de foco' : 'Pausa em andamento'}</h2>
          <Button variant="primary" onClick={focus}>Abrir sessão</Button></> : nextDisplay && recommendation ?
          <><h2>{nextDisplay.title}</h2><p>{recommendation.reason} · {recommendation.minutes} min</p>
            <div className="nw-toolbar"><LinkButton variant="primary" href={nextDisplay.href}><ArrowRight size={16} aria-hidden="true" /> Abrir {nextDisplay.label.toLowerCase()}</LinkButton>
            <Button size="sm" onClick={() => app.updateDay(today, { pinned: undefined, skipped: [...(plan?.skipped ?? []), recommendation.ref] })}>Ignorar hoje</Button>
            <Button id="choose-daily-action" size="sm" onClick={() => setChoose(!choose)} aria-expanded={choose}>Escolher outra</Button></div></>
          : <><h2>{plan?.rest ? 'Tempo reservado para descansar' : plan?.closed ? 'Planejamento encerrado' : 'Escolha seu próximo passo'}</h2>
            {plan?.closed ? <p>As informações do dia estão guardadas e podem ser retomadas quando você quiser.</p> : <Button onClick={capture}>Capturar algo</Button>}</>}
        {choose && <SelectField label="Escolher próxima ação" value={plan?.pinned ? plan.pinned.type + ':' + plan.pinned.id : ''}
          returnFocus={false} onChange={(value) => {
            const choice = candidates.find(({ ref }) => ref.type + ':' + ref.id === value);
            app.updateDay(today, { pinned: choice?.ref, skipped: plan?.skipped?.filter((ref) => !choice || !sameRef(ref, choice.ref)) });
            setChoose(false);
            requestAnimationFrame(() => document.getElementById('choose-daily-action')?.focus({ preventScroll: true }));
          }} options={[[ '', 'Usar recomendação'], ...candidates.flatMap(({ ref }) => {
            const display = describeRecord(data, ref);
            return display ? [[ref.type + ':' + ref.id, display.title] as const] : [];
          })]} />}
        <Disclosure label="Opções do dia"><div className="nw-toolbar">
          <Button size="sm" onClick={() => app.updateCognitive({ recommendations: !data.cognitive.recommendations })}>{data.cognitive.recommendations ? 'Desativar' : 'Ativar'} recomendações</Button>
          <Button size="sm" onClick={() => app.updateDay(today, { rest: !plan?.rest })}>{plan?.rest ? 'Retomar planejamento' : 'Marcar dia de descanso'}</Button>
          {!!plan?.skipped?.length && <Button size="sm" onClick={() => app.updateDay(today, { skipped: [] })}>Reconsiderar ações</Button>}
        </div></Disclosure>
      </div>
    </Surface>
    <Surface className="today-checklist"><h2 className="nw-small-heading">Prioridades do dia</h2>
      {priorities.length ? <ul>{priorities.slice(0, expanded ? undefined : 3).map((task) => <li key={task.id}>
        <input type="checkbox" aria-label={'Concluir ' + task.title} checked={false} onChange={() => app.completeEntry(task.id)} />
        <button type="button" onClick={() => openTask(task.id)}>{task.title}<small>{intentionPrompt(task, data, now) ?? entryDueLabel(task, now)}</small></button>
      </li>)}</ul> : <p className="nw-muted">Nenhuma outra prioridade disponível.</p>}
      {priorities.length > 3 && <Button size="sm" variant="ghost" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Mostrar menos' : 'Mostrar todas'}</Button>}
    </Surface>
    <CompletionTrend days={days} confirmedMinutes={confirmedMinutes}
      pending={tasks.filter((entry) => entry.plannedOn === today || (!entry.plannedOn && dueOnOrBefore(entry, today))).length} />
    <Surface className="nw-padding nw-stack nw-day-plan">
      <h2 className="nw-small-heading">Planejamento</h2>
      <div className="nw-day-groups">
        <section>
          <h3>Compromissos próximos</h3>
          {events.length ? <ul className="nw-action-list">{events.slice(0, 4).map((entry) => <li key={entry.id}>
            <LinkButton variant="ghost" href={routeHref({ area: 'planejar', view: 'tarefas', entryId: entry.id })}>{entry.title}</LinkButton>
            <small>{entryDueLabel(entry, now)}</small></li>)}</ul>
            : <p className="nw-muted">Nenhum compromisso nos próximos sete dias.</p>}
          <h3>Capacidade diária</h3><CapacitySummary capacity={capacity} />
          <LinkButton href={agenda}>Abrir agenda</LinkButton>
        </section>
        <section>
          <h3>Revisões programadas</h3>
          <p className="nw-muted">{due.length ? due.length + (due.length === 1 ? ' cartão disponível para revisar hoje.' : ' cartões disponíveis para revisar hoje.') : 'Nenhuma revisão prevista para hoje.'}</p>
          {due.length > 0 && <ul className="nw-action-list">{reviewSubjects.slice(0, 4).map((id) => <li key={id}>
            <LinkButton variant="ghost" href={routeHref({ area: 'materias', subjectId: id, view: 'revisao' })}>{data.subjects.find((item) => item.id === id)?.title}</LinkButton>
          </li>)}</ul>}
          <h3>Pendências relevantes</h3>
          {relevant.length > 0 && <ul className="nw-action-list">{relevant.slice(0, 4).map((entry) => <li key={entry.id}>
            <LinkButton variant="ghost" href={routeHref({ area: 'planejar', view: 'tarefas', entryId: entry.id })}>{entry.title}</LinkButton>
          </li>)}</ul>}
          <LinkButton href={inbox}>Caixa de entrada · {pendingInbox.length} a processar</LinkButton>
        </section>
      </div>
    </Surface>
    <Surface className="nw-padding nw-day-close"><Disclosure label="Revisar e encerrar o dia" indicator>
      <p>Concluídas: {completed.length ? completed.map(({ title }) => title).join(', ') : 'nenhuma hoje'}.</p>
      <p>Amanhã: {data.entries.filter((entry) => entry.kind === 'event' && entry.status === 'active' && asLocalDate(entry.dueAt) === tomorrow)
        .map(({ title }) => title).join(', ') || 'sem compromissos registrados'}. {dueReviews(data, tomorrow).length} revisões disponíveis até amanhã.</p>
      <p><LinkButton href={inbox}>{pendingInbox.length} capturas a processar</LinkButton></p>
      <ul className="cognitive-list">{relevant.slice(0, 6).map((task) => <li key={task.id} className="cognitive-line">
        <LinkButton variant="ghost" href={routeHref({ area: 'planejar', view: 'tarefas', entryId: task.id })}>{task.title}</LinkButton>
        <Button size="sm" onClick={() => app.planEntry(task.id, tomorrow)}>Planejar para amanhã</Button></li>)}</ul>
      <label className="field-label">Próxima ação ou nota para amanhã<textarea className="ds-input" rows={2} value={plan?.reflection ?? ''}
        onChange={(event) => app.updateDay(today, { reflection: event.target.value })} /></label>
      <Button size="sm" onClick={() => app.updateDay(today, { closed: !plan?.closed })}>{plan?.closed ? 'Reabrir o dia' : 'Encerrar planejamento'}</Button>
    </Disclosure></Surface>
    {shortcuts.length > 0 && <Disclosure indicator label={<><LayoutGrid size={16} aria-hidden="true" /> Atalhos de matérias</>}>
      <div className="subject-grid today-shortcuts">{shortcuts.map((item) => <Surface key={item.id} className="today-subject">
        <div className="today-subject-heading"><SubjectMark subject={item} /><strong>{item.title}</strong></div>
        <div className="today-subject-actions">{subjectViews.map(({ id, label }) => <Button key={id} size="sm" variant="ghost"
          onClick={() => subject(item.id, id)}>{label}</Button>)}</div></Surface>)}</div>
      <div><LinkButton href={routeHref(areas.materias)}>Ver todas as matérias</LinkButton></div>
    </Disclosure>}
  </div>;
}
