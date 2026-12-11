'use client';

import { motion, useReducedMotion } from 'framer-motion';

/** Subtle fade-and-slide on every route change (mounted from app/template.tsx, which remounts per navigation). */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
