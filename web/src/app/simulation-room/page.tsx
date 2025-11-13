/**
 * Simulation Room Page - Interactive Factory Map View
 * Requirements: Visual machine monitoring, interactive 3D-like grid, real-time status
 * 
 * A visual simulation room where users can see all machines in a grid layout
 * with animated orbs, ghostly effects, and detailed machine modals.
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { FactoryControlPanel, MachineOrb, MachineModal, AILinkIndicator } from '@/components/simulation-room';
import { FloatingAIChat } from '@/components/ai-chat';

export default function SimulationRoomPage() {
  const { state, selectedMachineId, selectMachine } = useFactory();
  const { isRunning } = useSimulation();
  const [hoveredMachineId, setHoveredMachineId] = useState<string | null>(null);

  // Convert machines to array
  const machines = useMemo(() => Array.from(state.machines.values()), [state.machines]);

  // Calculate factory stats
  const factoryStats = useMemo(() => {
    const active = machines.filter(m => m.status === 'running').length;
    const fault = machines.filter(m => m.status === 'failed' || m.status === 'error').length;
    const idle = machines.filter(m => m.status === 'idle').length;
    const totalPower = machines.reduce((sum, m) => sum + m.metrics.power, 0);
    const avgEfficiency = machines.length > 0
      ? machines.reduce((sum, m) => sum + m.metrics.health, 0) / machines.length
      : 0;

    return {
      total: machines.length,
      active,
      fault,
      idle,
      totalPower: Math.round(totalPower),
      efficiency: Math.round(avgEfficiency),
    };
  }, [machines]);

  const handleMachineClick = (machineId: string) => {
    selectMachine(selectedMachineId === machineId ? null : machineId);
  };

  const handleMachineHover = (id: string | null) => {
    setHoveredMachineId(id);
  };

  const selectedMachine = selectedMachineId
    ? state.machines.get(selectedMachineId)
    : null;

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row min-h-screen bg-gradient-to-br from-[#050608] via-[#0a0a0f] to-[#0d0d12] text-gray-200">
        {/* Left Sidebar - Factory Controls */}
        <div className="lg:w-80 xl:w-96 flex-shrink-0">
          <FactoryControlPanel
            stats={factoryStats}
            messages={state.messages.slice(-10)}
          />
        </div>

        {/* Right Panel - Factory Map */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 pb-4 border-b border-[#00FFB2]/10"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
              🏭 Factory Simulation Map
            </h1>
            <p className="text-sm text-gray-400">
              Interactive machine grid • Click to inspect • Hover for details
            </p>
          </motion.div>

          {/* Machine Grid Container */}
          <div className="flex-1 overflow-auto p-6">
            {machines.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-12"
                >
                  <div className="text-6xl mb-4">👻</div>
                  <h3 className="text-xl font-semibold text-white mb-2">No Machines Yet</h3>
                  <p className="text-gray-400 mb-4">Start the simulation to initialize your factory</p>
                  <p className="text-sm text-gray-500">Machines will appear in this grid view</p>
                </motion.div>
              </div>
            ) : (
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6 md:gap-8">
                  {machines.map((machine, index) => (
                    <MachineOrb
                      key={machine.id}
                      machine={machine}
                      index={index}
                      isSelected={selectedMachineId === machine.id}
                      isHovered={hoveredMachineId === machine.id}
                      onClick={() => handleMachineClick(machine.id)}
                      onHover={handleMachineHover}
                      onLeave={() => handleMachineHover(null)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* AI Link Indicator */}
          <div className="absolute bottom-6 right-6">
            <AILinkIndicator isRunning={isRunning} />
          </div>

          {/* Machine Detail Modal */}
          <AnimatePresence>
            {selectedMachine && (
              <MachineModal
                machine={selectedMachine}
                onClose={() => selectMachine(null)}
                metricsHistory={state.metricsHistory.get(selectedMachine.id) || []}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Floating AI Chat */}
        <FloatingAIChat />
      </div>
    </MainLayout>
  );
}
