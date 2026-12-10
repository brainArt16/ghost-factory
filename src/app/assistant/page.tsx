/**
 * Energy Assistant — plant intelligence control room for Ghoslar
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
import { RiSunLine } from '@/components/ui/icons';

export default function EnergyAssistantPage() {
  const { state } = useFactory();
  const { isRunning } = useSimulation();

  const calculatePlantMood = (): 'dormant' | 'critical' | 'chaotic' | 'optimal' | 'stable' | 'unstable' => {
    const machines = Array.from(state.inverters.values());
    if (machines.length === 0) return 'dormant';

    const avgHealth = machines.reduce((sum, m) => sum + m.metrics.health, 0) / machines.length;
    const offlineCount = machines.filter(m => m.status === 'offline').length;
    const faultCount = machines.filter(m => m.status === 'fault').length;

    if (offlineCount > machines.length / 2) return 'critical';
    if (faultCount > machines.length / 3) return 'chaotic';
    if (avgHealth > 80) return 'optimal';
    if (avgHealth > 50) return 'stable';
    return 'unstable';
  };

  const [plantMood, setPlantMood] = useState(calculatePlantMood());

  useEffect(() => {
    setPlantMood(calculatePlantMood());
  }, [state.inverters]);

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-[#111111] to-[#0B0B0C] text-gray-200 flex flex-col p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 text-center font-[family-name:var(--font-outfit)] flex items-center justify-center gap-2">
            <RiSunLine size={28} className="shrink-0" aria-hidden />
            Energy Assistant
          </h1>
          <p className="text-center text-gray-400 text-sm">
            AI-powered plant intelligence and real-time energy analytics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 flex-1">
          <SimulationFeedPanel />
          <GhostBrainConsole />
          <VisualIntelligencePanel />
        </div>

        <FactoryMoodBar mood={plantMood} isRunning={isRunning} />
      </div>
    </MainLayout>
  );
}