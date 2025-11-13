/**
 * GhostBrainConsole - Center panel with AI chat terminal
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import Button from '@/components/ui/Button';
import { useFactory } from '@/lib/context/FactoryContext';

interface Message {
  id: string;
  type: 'user' | 'ghost';
  content: string;
  timestamp: number;
}

export function GhostBrainConsole() {
  const { state } = useFactory();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ghost',
      content: '👻 Ghost Brain initialized. Ask me anything about your factory...',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateGhostResponse = (userInput: string): string => {
    const machines = Array.from(state.machines.values());
    const avgHealth = machines.length > 0
      ? machines.reduce((sum, m) => sum + m.metrics.health, 0) / machines.length
      : 0;
    const failedMachines = machines.filter(m => m.status === 'failed');
    const errorMachines = machines.filter(m => m.status === 'error');

    const lowerInput = userInput.toLowerCase();

    // Context-aware responses
    if (lowerInput.includes('health') || lowerInput.includes('status')) {
      if (avgHealth > 80) {
        return `👻 All systems are running smoothly! Average health is ${avgHealth.toFixed(1)}%. The spirits are pleased.`;
      } else if (avgHealth > 50) {
        return `👻 Factory health is moderate at ${avgHealth.toFixed(1)}%. ${errorMachines.length} machine(s) need attention.`;
      } else {
        return `👻 Warning! Factory health is critical at ${avgHealth.toFixed(1)}%. ${failedMachines.length} machine(s) have failed!`;
      }
    }

    if (lowerInput.includes('optimize') || lowerInput.includes('improve')) {
      return `👻 Analyzing... I recommend: 1) Repair machines below 30% health, 2) Reduce load on overheating units, 3) Balance power distribution. The ethereal energies suggest efficiency gains of 15-20%.`;
    }

    if (lowerInput.includes('predict') || lowerInput.includes('future')) {
      const criticalMachines = machines.filter(m => m.metrics.health < 40);
      if (criticalMachines.length > 0) {
        return `👻 The spirits foresee ${criticalMachines.length} machine(s) will fail within the next 60 seconds unless repaired. Act swiftly!`;
      }
      return `👻 The future looks stable. No imminent failures detected. The ghost realm is calm.`;
    }

    if (lowerInput.includes('ghost') || lowerInput.includes('agent')) {
      const ghostCount = state.ghostAgents.size;
      return `👻 ${ghostCount} ghost agent(s) are currently haunting your factory. They're working autonomously to maintain balance between chaos and order.`;
    }

    if (lowerInput.includes('help') || lowerInput.includes('what can')) {
      return `👻 I can help you with:\n• Factory health analysis\n• Performance optimization\n• Failure predictions\n• Ghost agent insights\n• Real-time diagnostics\n\nJust ask me anything!`;
    }

    // Default responses
    const responses = [
      `👻 Interesting question... The spectral data suggests ${machines.length} machines are under my watch.`,
      `👻 From the ghost realm, I see your factory operates at ${avgHealth.toFixed(0)}% efficiency. Not bad for mortals!`,
      `👻 The ethereal energies are ${state.status === 'running' ? 'flowing' : 'dormant'}. ${state.messages.length} messages have been whispered today.`,
      `👻 My ghostly sensors detect ${state.machines.size} active machines. All is ${failedMachines.length === 0 ? 'well' : 'concerning'} in the spirit world.`,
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

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setThinking(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const ghostResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ghost',
        content: generateGhostResponse(input),
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, ghostResponse]);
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
      className="bg-[#2A2A2C] bg-opacity-80 p-4 md:p-6 rounded-2xl shadow-lg border border-[#9b5de5]/30 flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <h2 className="text-lg md:text-xl mb-4 text-[#00FFB2] font-semibold font-[family-name:var(--font-orbitron)]">
        👻 Ask the Ghost Brain
      </h2>

      {/* Message Console */}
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
                  : 'bg-[#9b5de5]/10 border border-[#9b5de5]/30 mr-8'
              }`}
            >
              <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                {msg.content}
              </p>
              <span className="text-xs text-gray-600 mt-1 block">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Thinking Indicator */}
        {thinking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 p-3 bg-[#9b5de5]/10 border border-[#9b5de5]/30 rounded-lg mr-8"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-3 h-3 rounded-full bg-[#9b5de5]"
            />
            <span className="text-sm text-gray-400">Ghost is thinking...</span>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask about factory health, predictions, optimization..."
          className="flex-1 px-4 py-2 bg-[#141414] border border-[#00FFB2]/20 rounded-lg text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] transition-colors"
          disabled={thinking}
        />
        <Button
          onClick={handleAsk}
          disabled={!input.trim() || thinking}
          className="px-6"
          variant="primary"
        >
          {thinking ? '👻' : 'Ask'}
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="mt-3 flex flex-wrap gap-2">
        {['Check health', 'Optimize', 'Predict failures'].map((action) => (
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
