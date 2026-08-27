'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Reveal §10: opacity 0→1, y 24px→0, 600ms ease-out, sekali. */
export function Reveal({
  children, delay = 0, className,
}: { children: ReactNode; delay?: number; className?: string }) {
  const kurangGerak = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: kurangGerak ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger 60ms untuk daftar. */
export function RevealList({
  children, className,
}: { children: ReactNode[]; className?: string }) {
  return (
    <div className={className}>
      {children.map((anak, i) => (
        <Reveal key={i} delay={i * 0.06}>
          {anak}
        </Reveal>
      ))}
    </div>
  );
}
