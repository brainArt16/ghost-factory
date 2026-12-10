/**
 * GhostAvatar component - Displays ghost icon with personality-based styling
 * Requirements: 5.4
 */

'use client';

import React from 'react';
import type { GhostPersonality } from '@/types/ghost';

interface GhostAvatarProps {
  personality: GhostPersonality;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * GhostAvatar component displays a ghost emoji with personality-based colors
 */
export function GhostAvatar({ personality, size = 'md' }: GhostAvatarProps) {
  // Personality-based color mapping
  const colorClasses = {
    helpful: 'bg-green-500/20 text-green-400 border-green-500/40',
    mischievous: 'bg-orange-500/20 text-orange-400 border-orange-500/40',
    mysterious: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
  };

  // Size mapping
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-10 h-10 text-xl',
    lg: 'w-12 h-12 text-2xl',
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        ${colorClasses[personality]}
        rounded-full
        border-2
        flex
        items-center
        justify-center
        flex-shrink-0
      `}
    >
      👻
    </div>
  );
}
