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
      <div className="flex min-h-screen bg-gradient-to-b from-[#050608] to-[#0a0a0f] text-gray-200">
        {/* Left Sidebar - Factory Controls */}
        <FactoryControlPanel
          stats={factoryStats}
          messages={state.messages.slice(-10)}
        />

        {/* Right Panel - Factory Map */}
        <div className="flex-1 flex flex-col items-center justify-center relative p-6 overflow-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
              🏭 Factory Simulation Map
            </h1>
            <p className="text-sm text-gray-400">
              Interactive machine grid • Click to inspect • Hover for details
            </p>
          </motion.div>

          {/* Machine Grid */}
          {machines.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-500"
            >
              <div className="text-6xl mb-4">👻</div>
              <p>No machines in the factory</p>
              <p className="text-sm mt-2">Start the simulation to initialize machines</p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-20">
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
          )}

          {/* AI Link Indicator */}
          <AILinkIndicator isRunning={isRunning} />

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
      </div>
    </MainLayout>
  );
}
