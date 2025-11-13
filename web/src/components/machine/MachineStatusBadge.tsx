/**
 * MachineStatusBadge Component
 * Requirements: 4.4, 7.4, 9.3
 * 
 * Displays color-coded status indicators for machines
 * - Green for healthy (running)
 * - Red for critical (failed)
 * - Amber for warning (error)
 * - Gray for idle
 * - Animated glow pulse on status changes
 */

'use client';

import { motion } from 'framer-motion';
import { MachineStatus } from '@/types/machine';

interface MachineStatusBadgeProps {
  status: MachineStatus;
  className?: string;
}

const statusConfig: Record<MachineStatus, { color: string; glowColor: string; label: string }> = {
  running: { color: 'bg-green-500', glowColor: '#00ff88', label: 'Running' },
  idle: { color: 'bg-gray-500', glowColor: '#6b7280', label: 'Idle' },
  error: { color: 'bg-amber-500', glowColor: '#ffaa00', label: 'Error' },
  failed: { color: 'bg-red-500', glowColor: '#ff3366', label: 'Failed' },
};

export default function MachineStatusBadge({ status, className = '' }: MachineStatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <motion.span
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${className}`}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{
        duration: 0.4,
        ease: 'easeInOut',
      }}
      key={status}
    >
      <motion.span
        className={`w-2 h-2 rounded-full ${config.color}`}
        animate={{
          boxShadow: [
            `0 0 0px ${config.glowColor}00`,
            `0 0 8px ${config.glowColor}80`,
            `0 0 0px ${config.glowColor}00`,
          ],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <span className="text-white">{config.label}</span>
    </motion.span>
  );
}
