/**
 * GhostBrainConsole — Energy Assistant chat terminal (legacy component name)
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { useFactory } from '@/lib/context/FactoryContext';
import { RiSunLine } from '@/components/ui/icons';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export function GhostBrainConsole() {
  const { state } = useFactory();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Energy Assistant online. Ask me about plant health, output, or fault recovery...',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateAssistantResponse = (userInput: string): string => {
    const inverters = Array.from(state.inverters.values());
    const avgHealth = inverters.length > 0
      ? inverters.reduce((sum, m) => sum + m.metrics.health, 0) / inverters.length
      : 0;
    const offline = inverters.filter(m => m.status === 'offline');
    const fault = inverters.filter(m => m.status === 'fault');
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('health') || lowerInput.includes('status')) {
      if (avgHealth > 80) {
        return `Plant health is strong at ${avgHealth.toFixed(1)}%. Output is stable across inverters.`;
      }
      if (avgHealth > 50) {
        return `Plant health is ${avgHealth.toFixed(1)}%. ${fault.length} inverter(s) reporting faults.`;
      }
      return `Critical plant health at ${avgHealth.toFixed(1)}%. ${offline.length} inverter(s) offline.`;
    }

    if (lowerInput.includes('optimize') || lowerInput.includes('improve')) {
      return 'Recommendations: 1) Derate inverters below 30% health, 2) Balance PV capacity across strings, 3) Review recovery settings. Estimated yield gain: 12–18%.';
    }

    if (lowerInput.includes('predict') || lowerInput.includes('future')) {
      const critical = inverters.filter(m => m.metrics.health < 40);
      if (critical.length > 0) {
        return `${critical.length} inverter(s) may go offline within the next hour without recovery action.`;
      }
      return 'Forecast is stable. No imminent faults detected on the plant map.';
    }

    if (lowerInput.includes('assistant') || lowerInput.includes('agent')) {
      return `${state.assistants.size} energy assistant(s) are monitoring your plant and coordinating recovery.`;
    }

    if (lowerInput.includes('help') || lowerInput.includes('what can')) {
      return 'I can help with:\n• Plant health & inverter status\n• Output optimization\n• Fault predictions\n• Assistant activity\n• Live diagnostics\n\nAsk anything about your site.';
    }

    const responses = [
      `Tracking ${inverters.length} inverters across your plant.`,
      `Average plant health is ${avgHealth.toFixed(0)}%.`,
      `Monitoring is ${state.status === 'running' ? 'active' : 'paused'}. ${state.messages.length} assistant messages logged.`,
      `${state.inverters.size} inverters on the map — ${offline.length === 0 ? 'all reachable' : 'some need attention'}.`,
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleAsk = async () => {
    if (!input.trim() || thinking) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const question = input;
    setInput('');
    setThinking(true);

    setTimeout(() => {
      const assistantResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: generateAssistantResponse(question),
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantResponse]);
      setThinking(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <motion.div
      className="bg-[#2A2A2C] bg-opacity-80 p-4 md:p-6 rounded-2xl shadow-lg border border-[#2dd4bf]/30 flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <h2 className="text-lg md:text-xl mb-4 text-[#00FFB2] font-semibold font-[family-name:var(--font-outfit)] flex items-center gap-2">
        <RiSunLine size={22} className="shrink-0" aria-hidden />
        Energy Assistant Console
      </h2>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-3 bg-black/50 p-3 rounded-lg mb-4 min-h-[300px] max-h-[400px]"
        style={{ scrollBehavior: 'smooth' }}
      >
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-3 rounded-lg ${
                msg.type === 'user'
                  ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 ml-8'
                  : 'bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 mr-8'
              }`}
            >
              <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              <span className="text-xs text-gray-600 mt-1 block">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {thinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 p-3 bg-[#2dd4bf]/10 border border-[#2dd4bf]/30 rounded-lg mr-8"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-3 h-3 rounded-full bg-[#2dd4bf]"
            />
            <span className="text-sm text-gray-400">Assistant is thinking...</span>
          </motion.div>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about plant health, output, faults..."
          className="flex-1 px-4 py-2 bg-[#141414] border border-[#00FFB2]/20 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] transition-colors"
          disabled={thinking}
        />
        <Button onClick={handleAsk} disabled={!input.trim() || thinking} className="px-6" variant="primary">
          {thinking ? (
            <RiSunLine size={18} className="shrink-0 animate-pulse" aria-hidden />
          ) : (
            'Ask'
          )}
        </Button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {['Check health', 'Optimize output', 'Predict faults'].map((action) => (
          <button
            key={action}
            onClick={() => setInput(action)}
            className="px-3 py-1 text-xs bg-[#141414] border border-[#00FFB2]/20 rounded-md text-gray-400 hover:text-[#00FFB2] hover:border-[#00FFB2]/50 transition-all"
          >
            {action}
          </button>
        ))}
      </div>
    </motion.div>
  );
}