import { LinkButton, Stat, Surface } from '../components/ui';
import type { weekActivity } from '../lib/engine';
import { routeHref } from '../lib/navigation';

export function CompletionTrend({ days, pending, confirmedMinutes }: {
  days: ReturnType<typeof weekActivity>; pending: number; confirmedMinutes: number;
}) {
  const max = Math.max(1, ...days.map(({ completed }) => completed));
  const weekTotal = days.reduce((total, { completed }) => total + completed, 0);
  const points = days.map(({ completed }, index) => [index * 100 + 50, 92 - 84 * completed / max]);
  return <Surface className="nw-padding nw-stack nw-trends">
    <h2 className="nw-small-heading">Progresso</h2>
    <div className="nw-trend-stats">
      <Stat value={days.at(-1)?.completed ?? 0} label="Concluídas hoje" />
      <Stat value={weekTotal} label="Concluídas em 7 dias" />
      <Stat value={pending} label="Pendentes para hoje" />
      <Stat value={confirmedMinutes + ' min'} label="Estudo confirmado hoje" />
    </div>
    <figure className="nw-trend">
      <figcaption>Tarefas concluídas por dia · últimos 7 dias</figcaption>
      <svg className="nw-trend-line" viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true">
        {[8, 50, 92].map((y) => <path key={y} className="nw-trend-grid" d={`M 50 ${y} H 650`} />)}
        <polyline points={points.map((point) => point.join(',')).join(' ')} vectorEffect="non-scaling-stroke" />
        {points.map(([x, y]) => <path key={x} className="nw-trend-dot" d={`M ${x} ${y} h .01`} vectorEffect="non-scaling-stroke" />)}
      </svg>
      <ol className="nw-trend-days">
        {days.map(({ key, label, completed }) => <li key={key}><strong>{completed}</strong><span>{label}</span>
          <span className="visually-hidden">{completed === 1 ? 'tarefa concluída' : 'tarefas concluídas'}</span></li>)}
      </ol>
    </figure>
    <div><LinkButton href={routeHref({ area: 'estudar', view: 'progresso' })}>Ver progresso e revisão semanal</LinkButton></div>
  </Surface>;
}
