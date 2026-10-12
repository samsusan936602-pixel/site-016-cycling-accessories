'use client';

import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  strength?: number;
}

export function MagneticButton({ children, className, onClick, strength = 0.3 }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduce = useReducedMotion();
  const move = (mx: number, my: number) => {
    animate(x, mx, { duration: 0.25, ease: [0.32, 0.72, 0, 1] });
    animate(y, my, { duration: 0.25, ease: [0.32, 0.72, 0, 1] });
  };

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || reduce || !window.matchMedia('(pointer: fine)').matches) return;
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    move(mx * strength, my * strength);
  };

  const handleLeave = () => move(0, 0);

  return (
    <motion.button
      type="button"
      ref={ref}
      style={{ x: reduce ? 0 : x, y: reduce ? 0 : y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}
