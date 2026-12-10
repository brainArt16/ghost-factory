/**
 * GhostChatPanel — energy assistant message feed (legacy component name)
 */

'use client';

import React, { useEffect, useRef } from 'react';
import type { AssistantMessage, EnergyAssistant } from '@/types/ghost';
import { GhostMessage } from './GhostMessage';
import { RiFlashlightLine, RiSunLine } from '@/components/ui/icons';

interface GhostChatPanelProps {
  messages: AssistantMessage[];
  assistants: Map<string, EnergyAssistant>;
}

export function GhostChatPanel({ messages, assistants }: GhostChatPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const prevMessageCountRef = useRef(messages.length);

  useEffect(() => {
    if (messages.length > prevMessageCountRef.current && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
    prevMessageCountRef.current = messages.length;
  }, [messages.length]);

  const recentMessages = messages.slice(-50);

  const getAssistantPersonality = (assistantId: string) => {
    const assistant = assistants.get(assistantId);
    return assistant?.personality ?? 'analytical';
  };

  return (
    <div className="flex flex-col h-full bg-[#2A2A2C] bg-opacity-80 border border-[#00FFB2]/20 rounded-2xl">
      <div className="px-4 py-3 border-b border-[#00FFB2]/20">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <RiFlashlightLine size={20} className="shrink-0 text-[#00FFB2]" aria-hidden />
          <span>Energy Assistant Feed</span>
        </h2>
        <p className="text-xs text-gray-500 mt-1">
          {recentMessages.length} message{recentMessages.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-2"
        style={{ scrollBehavior: 'smooth' }}
      >
        {recentMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <RiSunLine size={48} className="mb-3 opacity-30 text-[#00FFB2]" aria-hidden />
            <p className="text-gray-500 text-sm">No assistant messages yet...</p>
            <p className="text-gray-600 text-xs mt-1">
              Start monitoring to hear from your energy assistants
            </p>
          </div>
        ) : (
          recentMessages.map((message) => (
            <GhostMessage
              key={message.id}
              message={message}
              personality={getAssistantPersonality(message.assistantId)}
            />
          ))
        )}
      </div>
    </div>
  );
}