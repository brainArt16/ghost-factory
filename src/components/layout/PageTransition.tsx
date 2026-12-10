/**
 * PageTransition Component
 * Requirements: 9.1
 * 
 * Wraps page content with AnimatePresence for smooth transitions
 * - Fade + slide transitions between routes
 * - Uses Framer Motion for animations
 */

'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: 'tween',
        ease: 'easeOut',
        duration: 0.2,
      }}
    >
      {children}
    </motion.div>
  );
}
