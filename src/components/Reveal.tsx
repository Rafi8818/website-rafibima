import { motion } from 'framer-motion';
import type { ReactNode, ElementType } from 'react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
}

export default function Reveal({ children, delay = 0, as = 'div', className }: RevealProps) {
  const MotionTag = motion(as as any);
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </MotionTag>
  );
}
