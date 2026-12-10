/**
 * GhostAvatar — energy assistant avatar (legacy component name)
 */

'use client';

import React from 'react';
import type { AssistantPersonality } from '@/types/ghost';

interface GhostAvatarProps {
  personality: AssistantPersonality;
  size?: 'sm' | 'md' | 'lg';
}

export function GhostAvatar({ personality, size = 'md' }: GhostAvatarProps) {
  const colorClasses: Record<AssistantPersonality, string> = {
    proactive: 'bg-green-500/20 text-green-400 border-green-500/40',
    conservative: 'bg-teal-500/20 text-teal-400 border-teal-500/40',
    analytical: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40',
  };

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
      ☀️
    </div>
  );
}