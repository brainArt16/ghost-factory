/**
 * GhostVisionOverlay - Neural network background overlay
 */

'use client';

import { motion } from 'framer-motion';

interface GhostVisionOverlayProps {
  isActive: boolean;
}

export function GhostVisionOverlay({ isActive }: GhostVisionOverlayProps) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Animated neural network pattern */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: isActive ? [0.03, 0.08, 0.03] : 0.02,
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: 'easeInOut',
        }}
      >
        {/* Grid pattern */}
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="ghost-grid"
              x="0"
              y="0"
              width="100"
              height="100"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="50" cy="50" r="2" fill="#00FFB2" opacity="0.3" />
              <line x1="50" y1="50" x2="100" y2="50" stroke="#00FFB2" strokeWidth="0.5" opacity="0.2" />
              <line x1="50" y1="50" x2="50" y2="100" stroke="#00FFB2" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ghost-grid)" />
        </svg>
      </motion.div>

      {/* Floating particles */}
      {isActive && (
        <>
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#00FFB2]"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 0.5, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5 + Math.random() * 5,
                delay: Math.random() * 5,
                ease: 'easeInOut',
              }}
            />
          ))}
        </>
      )}

      {/* Pulsing glow orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 255, 178, 0.1), transparent)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 8,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(92, 225, 230, 0.1), transparent)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          repeat: Infinity,
          duration: 10,
          ease: 'easeInOut',
          delay: 2,
        }}
      />
    </div>
  );
}
