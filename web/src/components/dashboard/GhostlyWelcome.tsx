/**
 * GhostlyWelcome - Magical welcome panel with hints and directives
 */

'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';

const ghostlyTips = [
  {
    icon: '👻',
    title: 'Welcome, Factory Manager',
    message: 'The spirits are watching over your machines. Click any machine card to reveal its secrets...',
    color: '#00FFB2',
  },
  {
    icon: '🔮',
    title: 'Mystical Guidance',
    message: 'Hover over machine cards to see them come alive with ethereal energy. The 3D tilt reveals their true nature.',
    color: '#8b5cf6',
  },
  {
    icon: '⚡',
    title: 'Spectral Powers',
    message: 'Start the simulation to awaken the ghost agents. They will autonomously repair and monitor your machines.',
    color: '#5CE1E6',
  },
  {
    icon: '🌟',
    title: 'Ancient Wisdom',
    message: 'Selected machines swap positions magically. The chosen one rises to the top, marked by celestial light.',
    color: '#ffaa00',
  },
  {
    icon: '💫',
    title: 'Supernatural Insights',
    message: 'Ask the floating ghost assistant anything about your factory. It knows all, sees all.',
    color: '#ff6b35',
  },
];

const quickActions = [
  { icon: '▶️', label: 'Start Simulation', action: 'start' },
  { icon: '👻', label: 'Ask AI Assistant', action: 'chat' },
  { icon: '🎯', label: 'View Analytics', action: 'analytics' },
  { icon: '⚙️', label: 'Settings', action: 'settings' },
];

export function GhostlyWelcome() {
  const [currentTip, setCurrentTip] = useState(0);
  const { state } = useFactory();
  const { isRunning, start } = useSimulation();

  // Rotate tips every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % ghostlyTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const tip = ghostlyTips[currentTip];
  const machineCount = state.machines.size;
  const runningCount = Array.from(state.machines.values()).filter(m => m.status === 'running').length;

  const handleAction = (action: string) => {
    switch (action) {
      case 'start':
        if (!isRunning) start();
        break;
      case 'chat':
        // The floating chat button will handle this
        break;
      case 'analytics':
        window.location.href = '/analytics';
        break;
      case 'settings':
        window.location.href = '/settings';
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Main Welcome Card */}
      <div className="bg-gradient-to-br from-[#1A1A1A] via-[#1A1A1A] to-[#0F0F0F] border-2 border-[#00FFB2]/30 rounded-2xl p-8 relative overflow-hidden">
        {/* Animated Background Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#00FFB2] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Ghostly Glow Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#00FFB2]/10 via-[#8b5cf6]/10 to-[#5CE1E6]/10"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              className="text-6xl mb-4"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {tip.icon}
            </motion.div>
            <motion.h2
              key={currentTip}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-2xl font-bold mb-2 font-[family-name:var(--font-orbitron)]"
              style={{ color: tip.color }}
            >
              {tip.title}
            </motion.h2>
            <motion.p
              key={`msg-${currentTip}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-gray-300 text-lg max-w-2xl mx-auto"
            >
              {tip.message}
            </motion.p>
          </div>

          {/* Feature Explanations */}
          <div className="space-y-4 mb-8">
            <motion.div
              className="bg-[#0F0F0F]/50 border border-[#00FFB2]/20 rounded-lg p-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              whileHover={{ borderColor: 'rgba(0, 255, 178, 0.5)', x: 5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">🎴</div>
                <div>
                  <h3 className="text-lg font-semibold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
                    Interactive Machine Cards
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    <span className="text-[#00FFB2]">Hover</span> over any machine card to see it transform with 3D tilt effects. 
                    <span className="text-[#00FFB2]"> Click</span> to select and watch it magically swap to the first position. 
                    Selected cards reveal detailed controls and performance metrics below.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-[#0F0F0F]/50 border border-[#8b5cf6]/20 rounded-lg p-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ borderColor: 'rgba(139, 92, 246, 0.5)', x: 5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">👻</div>
                <div>
                  <h3 className="text-lg font-semibold text-[#8b5cf6] mb-2 font-[family-name:var(--font-orbitron)]">
                    Ghost Agent Assistance
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Autonomous ghost agents monitor your factory 24/7. They automatically repair failing machines, 
                    send warnings, and provide insights. Check the <span className="text-[#8b5cf6]">Ghost Communications</span> panel 
                    on the right to see their mystical messages.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-[#0F0F0F]/50 border border-[#5CE1E6]/20 rounded-lg p-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{ borderColor: 'rgba(92, 225, 230, 0.5)', x: 5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">🤖</div>
                <div>
                  <h3 className="text-lg font-semibold text-[#5CE1E6] mb-2 font-[family-name:var(--font-orbitron)]">
                    AI-Powered Chat Assistant
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Click the <span className="text-[#5CE1E6]">floating ghost button</span> in the bottom-right corner to chat with your AI assistant. 
                    Ask about machine status, get suggestions, or request factory insights. It knows everything about your operations!
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-[#0F0F0F]/50 border border-[#ffaa00]/20 rounded-lg p-5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ borderColor: 'rgba(255, 170, 0, 0.5)', x: 5 }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">🗺️</div>
                <div>
                  <h3 className="text-lg font-semibold text-[#ffaa00] mb-2 font-[family-name:var(--font-orbitron)]">
                    Navigation & Pages
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Use the <span className="text-[#ffaa00]">sidebar</span> to explore: 
                    <span className="text-white"> AI Lab</span> for intelligence monitoring, 
                    <span className="text-white"> Simulation Room</span> for 3D machine visualization, 
                    <span className="text-white"> Analytics</span> for performance insights, and 
                    <span className="text-white"> Settings</span> for customization.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Getting Started */}
          <div className="border-t border-[#00FFB2]/20 pt-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 text-center uppercase tracking-wider">
              ⚡ Getting Started
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.div
                className="bg-gradient-to-br from-[#00FFB2]/10 to-transparent border border-[#00FFB2]/30 rounded-lg p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-2">1️⃣</div>
                <div className="text-sm font-semibold text-white mb-1">Start Simulation</div>
                <div className="text-xs text-gray-400">Click the Start button above to activate your factory</div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-[#8b5cf6]/10 to-transparent border border-[#8b5cf6]/30 rounded-lg p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-2">2️⃣</div>
                <div className="text-sm font-semibold text-white mb-1">Select a Machine</div>
                <div className="text-xs text-gray-400">Click any machine card to view and control it</div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-br from-[#5CE1E6]/10 to-transparent border border-[#5CE1E6]/30 rounded-lg p-4 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-3xl mb-2">3️⃣</div>
                <div className="text-sm font-semibold text-white mb-1">Monitor & Adjust</div>
                <div className="text-xs text-gray-400">Watch ghost agents work and adjust parameters</div>
              </motion.div>
            </div>
          </div>

          {/* Tip Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {ghostlyTips.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentTip(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTip ? 'bg-[#00FFB2] w-6' : 'bg-gray-600'
                }`}
                whileHover={{ scale: 1.5 }}
              />
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            className="mt-6 text-center"
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <p className="text-sm text-gray-500">
              👆 Click any machine card above to reveal its mystical details
            </p>
          </motion.div>
        </div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute -top-4 -right-4 pointer-events-none">
        <motion.div
          className="w-20 h-20 rounded-full bg-[#00FFB2]/20 blur-xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="absolute -bottom-4 -left-4 pointer-events-none">
        <motion.div
          className="w-16 h-16 rounded-full bg-[#8b5cf6]/20 blur-xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
      </div>
    </motion.div>
  );
}
