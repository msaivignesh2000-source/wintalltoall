'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface FadeInBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  slow?: boolean;
}

export default function FadeInBlock({ children, delay = 0, className = '', slow = false }: FadeInBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: slow ? 1.4 : 0.7, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
