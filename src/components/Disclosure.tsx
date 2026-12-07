import { motion, useReducedMotion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { springs } from '../lib/motion';
import { useApp } from '../state/AppState';

const panel = {
  open: { gridTemplateRows: '1fr' },
  closed: { gridTemplateRows: '0fr' },
};

export function Disclosure({ label, children, className = '', defaultOpen = false, indicator = false }: {
  label: ReactNode; children: ReactNode; className?: string; defaultOpen?: boolean; indicator?: boolean;
}) {
  const panelId = useId();
  const [open, setOpen] = useState(defaultOpen);
  return <div className={'cognitive-details ' + className}>
    <button type="button" className="disclosure-trigger" aria-expanded={open} aria-controls={panelId}
      data-indicator={indicator || undefined} onClick={() => setOpen((previous) => !previous)}>{label}</button>
    <Collapse id={panelId} open={open}>{children}</Collapse>
  </div>;
}

export function Collapse({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const { data } = useApp();
  const reduceMotion = prefersReducedMotion || data.profile.reducedMotion;
  const target = open ? 'open' : 'closed';
  const [settled, setSettled] = useState<typeof target | null>(target);

  return <motion.div className="disclosure-panel" id={id} inert={!open} initial={false} animate={target} variants={panel}
    transition={reduceMotion ? { duration: 0 } : springs.panel}
    onAnimationStart={() => setSettled(null)}
    onAnimationComplete={(completed) => {
      if (completed === target) setSettled(target);
    }}>
    <div className="disclosure-clip" style={{ overflow: open && (settled === 'open' || reduceMotion) ? 'visible' : 'hidden' }}>
      <div className="disclosure-content">{children}</div>
    </div>
  </motion.div>;
}
