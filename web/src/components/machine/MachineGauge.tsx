/**
 * MachineGauge Component
 * Requirements: 1.1, 4.1, 4.5, 9.1, 9.5
 * 
 * Animated circular gauge visualization using Framer Motion
 * - Displays value, label, and unit
 * - Color-coded based on status (green/amber/red)
 * - Spring animation for value changes
 */

'use client';

import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';

interface MachineGaugeProps {
  value: number;
  max: number;
  label: string;
  unit: string;
  className?: string;
}

function getColorForValue(value: number, max: number): string {
  const percentage = (value / max) * 100;
  
  if (percentage >= 70) return '#00FFB2'; // Neon green - healthy
  if (percentage >= 30) return '#ffaa00'; // Amber - warning
  return '#ff3366'; // Red - critical
}

function MachineGauge({ value, max, label, unit, className = '' }: MachineGaugeProps) {
  // Memoize computed values to avoid recalculation on every render
  const { percentage, color, circumference, strokeDashoffset } = useMemo(() => {
    const pct = Math.min((value / max) * 100, 100);
    const clr = getColorForValue(value, max);
    const circ = 2 * Math.PI * 40; // radius = 40
    const offset = circ - (pct / 100) * circ;
    
    return {
      percentage: pct,
      color: clr,
      circumference: circ,
      strokeDashoffset: offset,
    };
  }, [value, max]);

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative w-24 h-24">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r="40"
            stroke="#2a2a2a"
            strokeWidth="8"
            fill="none"
          />
          {/* Animated progress circle */}
          <motion.circle
            cx="48"
            cy="48"
            r="40"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ 
              strokeDashoffset,
              stroke: color,
            }}
            transition={{
              strokeDashoffset: {
                type: 'spring',
                stiffness: 50,
                damping: 15,
                mass: 1,
              },
              stroke: {
                type: 'spring',
                stiffness: 100,
                damping: 20,
              },
            }}
            style={{
              filter: `drop-shadow(0 0 8px ${color}40)`,
            }}
          />
        </svg>
        
        {/* Center value display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-xl font-bold font-mono"
            animate={{ 
              color,
              scale: [1, 1.05, 1],
            }}
            transition={{
              color: {
                type: 'spring',
                stiffness: 100,
                damping: 20,
              },
              scale: {
                duration: 0.3,
                ease: 'easeInOut',
              },
            }}
          >
            {Math.round(value)}
          </motion.span>
          <span className="text-xs text-gray-400">{unit}</span>
        </div>
      </div>
      
      {/* Label */}
      <span className="mt-2 text-sm text-gray-300 font-medium">{label}</span>
    </div>
  );
}

// Memoize component to prevent unnecessary re-renders
export default memo(MachineGauge);
