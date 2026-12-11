/**
 * Plant Map — interactive inverter layout for Ghoslar
 */

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { FactoryControlPanel, MachineOrb, MachineModal, AILinkIndicator } from '@/components/simulation-room';
import { EnergyFlowDiagram } from '@/components/energy';
import { RiSunLine } from '@/components/ui/icons';

export default function PlantMapPage() {
  const { state, selectedMachineId, selectMachine } = useFactory();
  const { isRunning } = useSimulation();
  const [hoveredMachineId, setHoveredMachineId] = useState<string | null>(null);

  const machines = useMemo(() => Array.from(state.inverters.values()), [state.inverters]);

  const plantStats = useMemo(() => {
    const active = machines.filter(m => m.status === 'online').length;
    const fault = machines.filter(m => m.status === 'offline' || m.status === 'fault').length;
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
    ? state.inverters.get(selectedMachineId)
    : null;

  return (
    <MainLayout>
      <div className="flex flex-col lg:flex-row min-h-screen bg-gradient-to-br from-[#050608] via-[#0a0a0f] to-[#0d0d12] text-gray-200">
        <div className="lg:w-80 xl:w-96 flex-shrink-0">
          <FactoryControlPanel
            stats={plantStats}
            messages={state.messages.slice(-10)}
          />
        </div>

        <div className="flex-1 flex flex-col relative overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 pb-4 border-b border-[#00FFB2]/10"
          >
            <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-outfit)] flex items-center gap-2">
              <RiSunLine size={28} className="shrink-0" aria-hidden />
              Plant Map
            </h1>
            <p className="text-sm text-gray-400">
              Live inverter grid • Click to inspect • Hover for details
            </p>
          </motion.div>

          <div className="flex-1 overflow-auto p-6 space-y-6">
            <EnergyFlowDiagram
              inverters={machines}
              isRunning={isRunning || state.status === 'paused'}
              compact
            />
            {machines.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-12"
                >
                  <RiSunLine size={64} className="mx-auto mb-4 text-[#00FFB2] opacity-80" aria-hidden />
                  <h3 className="text-xl font-semibold text-white mb-2">No Inverters Yet</h3>
                  <p className="text-gray-400 mb-4">Start monitoring to initialize your plant</p>
                  <p className="text-sm text-gray-500">Inverters will appear in this map view</p>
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

          <div className="absolute bottom-6 right-6">
            <AILinkIndicator isRunning={isRunning} />
          </div>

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