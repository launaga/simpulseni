'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

/** Parallax §10: maks. 15% offset, hanya lapisan gambar — tidak pernah pada teks. */
export function Parallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const kurangGerak = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7.5%', '7.5%']);

  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full w-full" style={kurangGerak ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}
