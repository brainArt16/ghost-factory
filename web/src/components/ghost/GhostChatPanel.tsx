/**
 * GhostChatPanel component - Scrollable chat panel for ghost messages
 * Requirements: 5.1, 5.2, 5.5
 */

'use client';

import React, { useEffect, useRef } from 'react';
import type { GhostMessage as GhostMessageType } from '@/types/ghost';
import type { GhostAgent } from '@/types/ghost';
import { GhostMessage } from './GhostMessage';

interface GhostChatPanelProps {
  messages: GhostMessageType[];
  ghostAgents: Map<string, GhostAgent>;
}

/**
 * GhostChatPanel component displays a scrollable list of ghost messages
 * with auto-scroll to bottom when new messages arrive
 */
export function GhostChatPanel({ messages, ghostAgents }: GhostChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevMessageCountRef = useRef(messages.length);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messages.length > prevMessageCountRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    prevMessageCountRef.current = messages.length;
  }, [messages.length]);

  // Limit to 50 most recent messages
  const recentMessages = messages.slice(-50);

  // Get ghost personality for a message
  const getGhostPersonality = (ghostId: string) => {
    const ghost = ghostAgents.get(ghostId);
    return ghost?.personality || 'mysterious';
  };

  return (
    <div className="flex flex-col h-full bg-[#2A2A2C] bg-opacity-80 border border-[#00FFB2]/20 rounded-2xl">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#00FFB2]/20">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <span>👻</span>
          <span>Ghost Communications</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          {recentMessages.length} message{recentMessages.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Messages container */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
        style={{
          scrollBehavior: 'smooth',
        }}
      >
        {recentMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-4xl mb-3 opacity-30">👻</div>
            <p className="text-gray-500 text-sm">
              No ghost messages yet...
            </p>
            <p className="text-gray-600 text-xs mt-1">
              Start the simulation to hear from your ghost agents
            </p>
          </div>
        ) : (
          recentMessages.map((message) => (
            <GhostMessage
              key={message.id}
              message={message}
              personality={getGhostPersonality(message.ghostId)}
            />
          ))
        )}
      </div>
    </div>
  );
}
