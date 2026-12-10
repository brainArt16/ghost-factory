/**
 * FloatingAIChat - Animated floating ghost button with AI chat interface
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSound } from '@/lib/context/SoundContext';
import { RiSunLine } from '@/components/ui/icons';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
}

export function FloatingAIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { state } = useFactory();
  const { playGhostMessage, playSuccess } = useSound();

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Initial greeting when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting: Message = {
        id: Date.now().toString(),
        role: 'ai',
        content: "Hello! I'm your Energy Assistant. Ask about inverter status, plant output, faults, or optimization tips.",
        timestamp: Date.now(),
      };
      setMessages([greeting]);
      playGhostMessage();
    }
  }, [isOpen]);

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    const machines = Array.from(state.inverters.values());

    // Machine status queries
    if (lowerMessage.includes('status') || lowerMessage.includes('how are')) {
      const running = machines.filter(m => m.status === 'online').length;
      const failed = machines.filter(m => m.status === 'offline').length;
      const avgHealth = machines.length > 0
        ? Math.round(machines.reduce((sum, m) => sum + m.metrics.health, 0) / machines.length)
        : 0;

      return `Plant Status:\n• ${machines.length} inverters\n• ${running} online\n• ${failed} offline / need attention\n• Average health: ${avgHealth}%\n\n${
        avgHealth > 80 ? 'Everything looks great!' :
        avgHealth > 50 ? 'Some machines need monitoring.' :
        'Critical: Multiple machines need immediate attention!'
      }`;
    }

    // Health queries
    if (lowerMessage.includes('health') || lowerMessage.includes('condition')) {
      const lowHealth = machines.filter(m => m.metrics.health < 50);
      if (lowHealth.length === 0) {
        return 'All machines are in good health! Keep up the great work.';
      }
      return `${lowHealth.length} machine(s) have low health:\n${
        lowHealth.map(m => `• ${m.name}: ${Math.round(m.metrics.health)}%`).join('\n')
      }\n\nRecommendation: Reduce load or perform maintenance.`;
    }

    // Performance queries
    if (lowerMessage.includes('performance') || lowerMessage.includes('efficiency')) {
      const avgPower = machines.length > 0
        ? Math.round(machines.reduce((sum, m) => sum + m.metrics.power, 0) / machines.length)
        : 0;
      const avgTemp = machines.length > 0
        ? Math.round(machines.reduce((sum, m) => sum + m.metrics.temperature, 0) / machines.length)
        : 0;

      return `Performance Metrics:\n• Average power: ${avgPower} kW\n• Average temperature: ${avgTemp}°C\n\n${
        avgTemp > 80 ? 'Warning: High temperatures detected. Consider cooling.' :
        avgTemp > 60 ? 'Temperatures are elevated but manageable.' :
        'Temperatures are optimal.'
      }`;
    }

    // Suggestions
    if (lowerMessage.includes('suggest') || lowerMessage.includes('recommend') || lowerMessage.includes('advice')) {
      const failed = machines.filter(m => m.status === 'offline');
      const lowHealth = machines.filter(m => m.metrics.health < 30);
      const highTemp = machines.filter(m => m.metrics.temperature > 80);

      const suggestions = [];
      if (failed.length > 0) suggestions.push(`Repair ${failed.length} failed machine(s)`);
      if (lowHealth.length > 0) suggestions.push(`Perform maintenance on ${lowHealth.length} machine(s)`);
      if (highTemp.length > 0) suggestions.push(`Cool down ${highTemp.length} overheating machine(s)`);

      if (suggestions.length === 0) {
        return 'Your plant is running smoothly! No immediate actions needed. Keep monitoring for changes.';
      }

      return `Recommendations:\n${suggestions.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\nPriority: ${
        failed.length > 0 ? 'High' : lowHealth.length > 0 ? 'Medium' : 'Low'
      }`;
    }

    // Failed machines
    if (lowerMessage.includes('fail') || lowerMessage.includes('broken') || lowerMessage.includes('error')) {
      const failed = machines.filter(m => m.status === 'offline' || m.status === 'fault');
      if (failed.length === 0) {
        return 'No failed machines! Everything is operational.';
      }
      return `${failed.length} machine(s) need attention:\n${
        failed.map(m => `• ${m.name} (${m.status})`).join('\n')
      }\n\nAction: Open inverter details and run recovery steps.`;
    }

    // Help
    if (lowerMessage.includes('help') || lowerMessage.includes('what can')) {
      return `I can help with:\n\n• Inverter status and health\n• Output and power metrics\n• Fault detection\n• Optimization suggestions\n• Plant insights\n\nAsk anything about your site!`;
    }

    // Default response
    const responses = [
      "Interesting question! Let me analyze the factory data...\n\nBased on current metrics, everything seems to be running smoothly. Is there something specific you'd like to know?",
      "I'm monitoring your plant 24/7. No critical issues right now — what would you like to know?",
      "Hmm, I'm not sure I understood that. Try asking about:\n• Machine status\n• Health conditions\n• Performance metrics\n• Suggestions",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    playSuccess();

    // Simulate AI typing
    setIsTyping(true);
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: generateAIResponse(input),
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      playGhostMessage();
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Energy Assistant button */}
      <motion.button
        className="fixed bottom-6 right-6 z-40 w-16 h-16 rounded-full bg-gradient-to-br from-[#00FFB2] to-[#5CE1E6] 
                   flex items-center justify-center shadow-lg cursor-pointer text-black"
        onClick={() => setIsOpen(!isOpen)}
        animate={{
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0],
          boxShadow: [
            '0 0 20px rgba(0, 255, 178, 0.5)',
            '0 0 40px rgba(0, 255, 179, 0.64)',
            '0 0 20px rgba(0, 255, 178, 0.5)',
          ],
        }}
        transition={{
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          boxShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <RiSunLine size={32} className="shrink-0" aria-hidden />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] h-[500px] 
                       bg-[#1A1A1A] border-2 border-[#00FFB2]/30 rounded-2xl shadow-2xl 
                       flex flex-col overflow-hidden"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00FFB2]/20 to-[#5CE1E6]/20 border-b border-[#00FFB2]/30 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <motion.span
                  className="flex"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <RiSunLine size={24} className="shrink-0 text-[#00FFB2]" aria-hidden />
                </motion.span>
                <div>
                  <h3 className="text-sm font-bold text-[#00FFB2] font-[family-name:var(--font-outfit)]">
                    Energy Assistant
                  </h3>
                  <p className="text-xs text-gray-400">Monitoring your solar plant</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors text-xl"
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.role === 'user'
                        ? 'bg-[#00FFB2]/20 border border-[#00FFB2]/30 text-white'
                        : 'bg-[#0F0F0F] border border-gray-700 text-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-[#0F0F0F] border border-gray-700 rounded-lg p-3">
                    <div className="flex gap-1">
                      <motion.div
                        className="w-2 h-2 bg-[#00FFB2] rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-[#00FFB2] rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.div
                        className="w-2 h-2 bg-[#00FFB2] rounded-full"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-[#00FFB2]/30 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about your plant..."
                  className="flex-1 bg-[#0F0F0F] border border-gray-700 rounded-lg px-3 py-2 text-sm 
                           text-white placeholder-gray-500 focus:outline-none focus:border-[#00FFB2] transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="bg-[#00FFB2] hover:bg-[#00dd99] disabled:bg-gray-600 disabled:cursor-not-allowed
                           text-black font-semibold px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  Send
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Try: "What's the status?" or "Any suggestions?"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
