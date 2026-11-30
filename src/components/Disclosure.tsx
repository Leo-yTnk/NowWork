import { motion, useReducedMotion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { springs } from '../lib/motion';
import { useApp } from '../state/AppState';

const panel = {
  open: { height: 'auto' },
  closed: { height: 0 },
};

export function Disclosure({ label, children }: { label: ReactNode; children: ReactNode }) {
  const panelId = useId();
  const prefersReducedMotion = useReducedMotion();
  const { data } = useApp();
  const reduceMotion = prefersReducedMotion || data.profile.reducedMotion;
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(true);
  const target = open ? 'open' : 'closed';

  return <div className="cognitive-details">
    <button type="button" className="disclosure-trigger" aria-expanded={open} aria-controls={panelId}
      onClick={() => {
        setSettled(false);
        setOpen((previous) => !previous);
      }}>{label}</button>
    <motion.div id={panelId} inert={!open} initial={false} animate={target} variants={panel}
      transition={reduceMotion ? { duration: 0 } : springs.panel}
      style={{ overflow: settled ? 'visible' : 'hidden', visibility: open || !settled ? 'visible' : 'hidden' }}
      onAnimationComplete={(completed) => {
        if (completed === target) setSettled(true);
      }}>
      <div className="disclosure-content">{children}</div>
    </motion.div>
  </div>;
}
