/**
 * FactoryMoodBar - Bottom status bar showing factory mood and system stats
 */

'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FactoryMoodBarProps {
  mood: 'optimal' | 'stable' | 'unstable' | 'chaotic' | 'critical' | 'dormant';
  isRunning: boolean;
}

const moodConfig = {
  optimal: {
    label: 'Optimal',
    color: '#00FFB2',
    icon: '✨',
    description: 'All systems performing excellently',
  },
  stable: {
    label: 'Stable',
    color: '#5CE1E6',
    icon: '🟢',
    description: 'Normal operations',
  },
  unstable: {
    label: 'Unstable',
    color: '#ffaa00',
    icon: '⚠️',
    description: 'Some machines need attention',
  },
  chaotic: {
    label: 'Chaotic',
    color: '#ff6b35',
    icon: '🔥',
    description: 'Multiple issues detected',
  },
  critical: {
    label: 'Critical',
    color: '#ff3366',
    icon: '🚨',
    description: 'Immediate action required',
  },
  dormant: {
    label: 'Dormant',
    color: '#666666',
    icon: '💤',
    description: 'Simulation not running',
  },
};

export function FactoryMoodBar({ mood, isRunning }: FactoryMoodBarProps) {
  const [latency, setLatency] = useState(45);
  const [dataPoints, setDataPoints] = useState(0);

  // Simulate latency fluctuation
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 30) + 30); // 30-60ms
      setDataPoints((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const currentMood = moodConfig[mood];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-6 p-4 bg-[#141414] rounded-lg border-t-2 border-[#00FFB2]/30"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Factory Mood */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">Factory Mood:</span>
          <motion.div
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border"
            style={{
              borderColor: `${currentMood.color}40`,
              backgroundColor: `${currentMood.color}10`,
            }}
            animate={{
              boxShadow: [
                `0 0 0px ${currentMood.color}00`,
                `0 0 15px ${currentMood.color}40`,
                `0 0 0px ${currentMood.color}00`,
              ],
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-lg">{currentMood.icon}</span>
            <span
              className="font-semibold text-sm"
              style={{ color: currentMood.color }}
            >
              {currentMood.label}
            </span>
          </motion.div>
          <span className="text-xs text-gray-600 hidden md:block">
            {currentMood.description}
          </span>
        </div>

        {/* System Stats */}
        <div className="flex items-center gap-6 text-xs text-gray-500">
          {/* Sync Latency */}
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: latency < 50 ? '#00FFB2' : '#ffaa00',
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            <span>Sync: {latency}ms</span>
          </div>

          {/* Data Points */}
          {isRunning && (
            <div className="flex items-center gap-2">
              <span>📊</span>
              <span>Data Points: {dataPoints}</span>
            </div>
          )}

          {/* AI Status */}
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ rotate: isRunning ? 360 : 0 }}
              transition={{
                repeat: isRunning ? Infinity : 0,
                duration: 2,
                ease: 'linear',
              }}
            >
              🧠
            </motion.span>
            <span>AI: {isRunning ? 'Active' : 'Standby'}</span>
          </div>

          {/* Ghost Agents */}
          <div className="flex items-center gap-2">
            <span>👻</span>
            <span>Agents: Online</span>
          </div>
        </div>
      </div>

      {/* Progress Bar for Critical States */}
      {(mood === 'critical' || mood === 'chaotic') && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-3 pt-3 border-t border-[#00FFB2]/10"
        >
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>⚡ System Recovery:</span>
            <div className="flex-1 h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ff3366] to-[#00FFB2]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 10, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
