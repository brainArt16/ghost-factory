/**
 * Dashboard Page - Main factory control dashboard
 * Requirements: 1.1, 1.2, 1.3, 4.2, 5.1, 7.1, 7.2, 7.3, 9.2
 */

'use client';

import { motion } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';
import { SimulationErrorBoundary } from '@/components/ui/SimulationErrorBoundary';
import MachineList from '@/components/machine/MachineList';
import MachineDetailsPanel from '@/components/machine/MachineDetailsPanel';
import { GhostChatPanel } from '@/components/ghost/GhostChatPanel';
import SimulationControlButtons from '@/components/simulation/SimulationControlButtons';
import SimulationControls from '@/components/simulation/SimulationControls';
import { MetricsGraph } from '@/components/metrics/MetricsGraph';
import { GhostlyWelcome } from '@/components/dashboard/GhostlyWelcome';
import { SitesMap } from '@/components/workspace';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { useWorkspace } from '@/lib/context/WorkspaceContext';
import {
  RiSunLine,
  RiFlashlightLine,
  RiAlarmWarningLine,
  RiHeartPulseLine,
} from '@/components/ui/icons';

export default function DashboardPage() {
  const { state, selectedMachineId, selectMachine } = useFactory();
  const { updateMachineParameters } = useSimulation();
  const { activeWorkspace, activeSite, sites, workspaces, setActiveSite } = useWorkspace();

  // Convert machines Map to array for rendering
  const machinesArray = Array.from(state.inverters.values());
  
  // Get selected machine
  const selectedMachine = selectedMachineId 
    ? state.inverters.get(selectedMachineId) || null 
    : null;

  // Handle machine selection
  const handleSelectMachine = (id: string) => {
    selectMachine(id);
  };

  return (
    <MainLayout>
      <SimulationErrorBoundary>
        <div className="relative h-full bg-gradient-to-b from-[#111111] to-[#0B0B0C]">
          <div className="relative z-10 h-full p-6 overflow-auto">
          {/* Header with simulation controls - Responsive */}
          <div className="mb-4 md:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-outfit)] flex items-center gap-2">
                  <RiSunLine size={28} className="shrink-0 text-[#00FFB2]" aria-hidden />
                  {activeSite?.name ?? 'Site Overview'}
                </h1>
                <p className="text-sm md:text-base text-gray-400 mt-1">
                  {activeWorkspace
                    ? `${activeWorkspace.name}${activeSite ? ` · ${activeSite.location}` : ''}`
                    : 'Select a workspace and site to monitor'}
                </p>
              </div>
              <div className="w-full sm:w-auto">
                <SimulationControlButtons />
              </div>
            </div>

            {/* Stats Overview Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {/* Total Machines */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-3 md:p-4 hover:border-[#00FFB2]/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <RiSunLine size={18} className="shrink-0 text-[#00FFB2]" aria-hidden />
                  <span className="text-xs text-gray-400">Total Inverters</span>
                </div>
                <p className="text-xl md:text-2xl font-bold text-white">{machinesArray.length}</p>
              </motion.div>

              {/* Running Machines */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-3 md:p-4 hover:border-[#00FFB2]/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <RiFlashlightLine size={18} className="shrink-0 text-[#00FFB2]" aria-hidden />
                  <span className="text-xs text-gray-400">Online</span>
                </div>
                <p className="text-xl md:text-2xl font-bold text-[#00FFB2]">
                  {machinesArray.filter(m => m.status === 'online').length}
                </p>
              </motion.div>

              {/* Failed Machines */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-3 md:p-4 hover:border-[#00FFB2]/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <RiAlarmWarningLine size={18} className="shrink-0 text-[#ff3366]" aria-hidden />
                  <span className="text-xs text-gray-400">Offline</span>
                </div>
                <p className="text-xl md:text-2xl font-bold text-[#ff3366]">
                  {machinesArray.filter(m => m.status === 'offline').length}
                </p>
              </motion.div>

              {/* Average Health */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-3 md:p-4 hover:border-[#00FFB2]/40 transition-colors"
              >
                <div className="flex items-center gap-2 mb-1">
                  <RiHeartPulseLine size={18} className="shrink-0 text-[#00FFB2]" aria-hidden />
                  <span className="text-xs text-gray-400">Avg Health</span>
                </div>
                <p className="text-xl md:text-2xl font-bold text-white">
                  {machinesArray.length > 0 
                    ? Math.round(machinesArray.reduce((sum, m) => sum + m.metrics.health, 0) / machinesArray.length)
                    : 0}%
                </p>
              </motion.div>
            </div>
          </div>

          <div className="mb-4 md:mb-6">
            <SitesMap
              sites={sites}
              workspaces={workspaces}
              activeSiteId={activeSite?.id}
              onSelectSite={setActiveSite}
            />
          </div>

          {/* Main grid layout - Responsive for mobile, tablet, and desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 min-h-[calc(100vh-200px)]">
            {/* Left column - Machine list and details */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6 overflow-auto">
              {/* Machine List */}
              <div className="md:mb-10">
                <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-8 font-[family-name:var(--font-outfit)]">
                  Plant Inverters
                </h2>
                {machinesArray.length > 0 ? (
                  <MachineList
                    machines={machinesArray}
                    selectedMachineId={selectedMachineId}
                    onSelectMachine={handleSelectMachine}
                  />
                ) : (
                  <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-8 text-center">
                    <RiSunLine size={64} className="mx-auto mb-4 text-[#00FFB2] opacity-80" aria-hidden />
                    <h3 className="text-xl font-semibold text-white mb-2">No Inverters Yet</h3>
                    <p className="text-gray-400 mb-4">
                      Start monitoring to initialize your plant inverters
                    </p>
                    <div className="inline-block">
                      <SimulationControlButtons />
                    </div>
                  </div>
                )}
              </div>

              {/* Machine Details Panel or Ghostly Welcome */}
              {selectedMachine ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="sticky top-0 z-10"
                >
                  <div className="bg-[#111111]/95 backdrop-blur-sm pb-3 md:pb-4">
                    <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4 font-[family-name:var(--font-outfit)]">
                      Inverter Details
                    </h2>
                  </div>
                  <div className="max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    <MachineDetailsPanel machine={selectedMachine}>
                      {/* Simulation Controls */}
                      <div>
                        <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 font-[family-name:var(--font-outfit)]">
                          Control Parameters
                        </h3>
                        <SimulationControls
                          machineId={selectedMachine.id}
                          initialParameters={selectedMachine.parameters}
                          onUpdate={(params) => updateMachineParameters(selectedMachine.id, params)}
                        />
                      </div>

                      {/* Metrics Graph */}
                      <div>
                        <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 font-[family-name:var(--font-outfit)]">
                          Performance Metrics
                        </h3>
                        <MetricsGraph
                          metricsHistory={state.metricsHistory.get(selectedMachine.id) || []}
                        />
                      </div>
                    </MachineDetailsPanel>
                  </div>
                </motion.div>
              ) : (
                <GhostlyWelcome />
              )}
            </div>

            {/* Right column - Ghost Chat Panel */}
            <div className="lg:col-span-1 min-h-[400px] lg:min-h-0">
              <div className="lg:sticky lg:top-0">
                <div className="bg-[#111111]/95 backdrop-blur-sm pb-3 md:pb-4">
                  <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4 font-[family-name:var(--font-outfit)]">
                    Energy Assistant Feed
                  </h2>
                </div>
                <div className="h-[400px] lg:h-[calc(100vh-200px)]">
                  <GhostChatPanel
                    messages={state.messages}
                    assistants={state.assistants}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </SimulationErrorBoundary>
    </MainLayout>
  );
}
