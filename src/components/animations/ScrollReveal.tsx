'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface Props { children: React.ReactNode; delay?: number; y?: number; className?: string }

/** Fades and lifts content into view once. Renders static content when the user prefers reduced motion. */
export function ScrollReveal({ children, delay = 0, y = 20, className }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -60px 0px' }} transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
