/**
 * GhostMessage component - Displays individual ghost message with animation
 * Requirements: 5.2, 5.4
 */

'use client';

import React, { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { GhostMessage as GhostMessageType } from '@/types/ghost';
import { GhostAvatar } from './GhostAvatar';
import { useSound } from '@/lib/context/SoundContext';

interface GhostMessageProps {
  message: GhostMessageType;
  personality: 'proactive' | 'conservative' | 'analytical';
}

// Message type color mapping (constant, moved outside component)
const typeColors: Record<GhostMessageType['type'], string> = {
  info: 'border-blue-500/30 bg-blue-500/5',
  warning: 'border-amber-500/30 bg-amber-500/5',
  recovery: 'border-green-500/30 bg-green-500/5',
  alert: 'border-purple-500/30 bg-purple-500/5',
};

// Format timestamp helper
const formatTime = (timestamp: number) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/**
 * GhostMessage component displays a single message from a ghost agent
 * with floating text bubble styling and slide-in animation
 */
function GhostMessageComponent({ message, personality }: GhostMessageProps) {
  const { playGhostMessage, playMachineRepair, playWarning } = useSound();
  
  // Memoize formatted time
  const formattedTime = useMemo(() => formatTime(message.timestamp), [message.timestamp]);

  // Play sound when message appears
  React.useEffect(() => {
    if (message.type === 'recovery') {
      playMachineRepair();
    } else if (message.type === 'warning') {
      playWarning();
    } else {
      playGhostMessage();
    }
  }, [message.id, message.type, playMachineRepair, playWarning, playGhostMessage]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: -10 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
      }}
      className="flex gap-3 mb-4"
    >
      <GhostAvatar personality={personality} size="sm" />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm font-medium text-white">
            {message.assistantName}
          </span>
          <span className="text-xs text-gray-500">
            {formattedTime}
          </span>
        </div>
        
        <div
          className={`
            ${typeColors[message.type]}
            border
            rounded-lg
            px-3
            py-2
            text-sm
            text-gray-200
            leading-relaxed
          `}
        >
          {message.content}
        </div>
      </div>
    </motion.div>
  );
}

// Memoize component to prevent unnecessary re-renders
export const GhostMessage = memo(GhostMessageComponent);
