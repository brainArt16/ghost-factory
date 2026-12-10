/**
 * AI Lab Page - Ghost Brain Control Room
 * Requirements: AI interaction, real-time visualization, ghost-themed UI
 * 
 * A fusion of data visualization, eerie atmosphere, and human-AI collaboration
 * where users interact with the simulation's intelligence.
 */

'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { GhostBrainConsole } from '@/components/ai-lab/GhostBrainConsole';
import { SimulationFeedPanel } from '@/components/ai-lab/SimulationFeedPanel';
import { VisualIntelligencePanel } from '@/components/ai-lab/VisualIntelligencePanel';
import { FactoryMoodBar } from '@/components/ai-lab/FactoryMoodBar';

export default function AILabPage() {
  const { state } = useFactory();
  const { isRunning } = useSimulation();
  
  // Calculate factory mood based on machine states
  const calculateFactoryMood = (): 'dormant' | 'critical' | 'chaotic' | 'optimal' | 'stable' | 'unstable' => {
    const machines = Array.from(state.machines.values());
    if (machines.length === 0) return 'dormant';
    
    const avgHealth = machines.reduce((sum, m) => sum + m.metrics.health, 0) / machines.length;
    const failedCount = machines.filter(m => m.status === 'failed').length;
    const errorCount = machines.filter(m => m.status === 'error').length;
    
    if (failedCount > machines.length / 2) return 'critical';
    if (errorCount > machines.length / 3) return 'chaotic';
    if (avgHealth > 80) return 'optimal';
    if (avgHealth > 50) return 'stable';
    return 'unstable';
  };

  const [factoryMood, setFactoryMood] = useState(calculateFactoryMood());

  // Update factory mood when state changes
  useEffect(() => {
    setFactoryMood(calculateFactoryMood());
  }, [state.machines]);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-[#111111] to-[#0B0B0C] text-gray-200 flex flex-col p-4 md:p-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 text-center font-[family-name:var(--font-orbitron)]">
            👻 Ghost Brain Control Room
          </h1>
          <p className="text-center text-gray-400 text-sm">
            AI-powered simulation intelligence and real-time analytics
          </p>
        </motion.div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 flex-1">
          {/* Left Panel - Simulation Feed */}
          <SimulationFeedPanel />

          {/* Center Panel - Ghost Brain Console */}
          <GhostBrainConsole />

          {/* Right Panel - Visual Intelligence */}
          <VisualIntelligencePanel />
        </div>

        {/* Bottom Status Bar */}
        <FactoryMoodBar mood={factoryMood} isRunning={isRunning} />
      </div>
    </MainLayout>
  );
}
