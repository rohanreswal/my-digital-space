import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SPRING = { damping: 20, stiffness: 100, mass: 0.8 };

/**
 * Trailing dot that swells into a labelled bubble over anything with `data-cursor="Label"`.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const lastLabel = useRef('');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, SPRING);
  const smoothY = useSpring(y, SPRING);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => {
      const next = e.target.closest?.('[data-cursor]')?.dataset.cursor || '';
      if (next) lastLabel.current = next;
      setLabel(next);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-0 h-0 pointer-events-none z-[9999]"
      style={{ x: smoothX, y: smoothY }}
    >
      <span
        className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-gray-400/50 transition-[transform,opacity] duration-300 ease-out"
        style={{ transform: label ? 'scale(3.6)' : 'scale(1)', opacity: label ? 0 : 1 }}
      />
      <span
        className="absolute -left-11 -top-11 w-[88px] h-[88px] rounded-full bg-white text-black flex items-center justify-center font-sans font-black text-xs uppercase tracking-[0.16em] transition-[transform,opacity] duration-300 ease-out"
        style={{ transform: label ? 'scale(1)' : 'scale(0.27)', opacity: label ? 1 : 0 }}
      >
        {label || lastLabel.current}
      </span>
    </motion.div>
  );
}
