/**
 * Logout Page - Handles user logout
 */

'use client';

import { useEffect } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { motion } from 'framer-motion';

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    // Perform logout after a brief delay
    const timer = setTimeout(() => {
      logout();
    }, 1000);

    return () => clearTimeout(timer);
  }, [logout]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#111111] to-[#0B0B0C] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center"
      >
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="text-6xl mb-4"
        >
          👻
        </motion.div>
        <h1 className="text-2xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
          Logging Out...
        </h1>
        <p className="text-gray-400 text-sm">
          The ghosts are saying goodbye
        </p>
      </motion.div>
    </div>
  );
}
