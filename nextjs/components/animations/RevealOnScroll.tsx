'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function RevealOnScroll({ children, delay = 0, className, y = 24 }: RevealOnScrollProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: reduce ? 0 : 0.55, delay: Math.min(delay, 0.24), ease: [0.32, 0.72, 0, 1] }}
      className={`reveal-on-scroll ${className || ''}`}
    >
      {children}
    </motion.div>
  );
}
