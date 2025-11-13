/**
 * Dashboard Page - Main factory control dashboard
 * Requirements: 1.1, 1.2, 1.3, 4.2, 5.1, 7.1, 7.2, 7.3, 9.2
 */

'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import SpectralOverlay from '@/components/ui/SpectralOverlay';
import { SimulationErrorBoundary } from '@/components/ui/SimulationErrorBoundary';
import MachineList from '@/components/machine/MachineList';
import MachineDetailsPanel from '@/components/machine/MachineDetailsPanel';
import { GhostChatPanel } from '@/components/ghost/GhostChatPanel';
import SimulationControlButtons from '@/components/simulation/SimulationControlButtons';
import SimulationControls from '@/components/simulation/SimulationControls';
import { MetricsGraph } from '@/components/metrics/MetricsGraph';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';

export default function DashboardPage() {
  const { state, selectedMachineId, selectMachine } = useFactory();
  const { updateMachineParameters } = useSimulation();

  // Convert machines Map to array for rendering
  const machinesArray = Array.from(state.machines.values());
  
  // Get selected machine
  const selectedMachine = selectedMachineId 
    ? state.machines.get(selectedMachineId) || null 
    : null;

  // Handle machine selection
  const handleSelectMachine = (id: string) => {
    selectMachine(id);
  };

  return (
    <MainLayout>
      <SimulationErrorBoundary>
        {/* Spectral overlay for haunted atmosphere */}
        <div className="relative h-full bg-gradient-to-b from-[#111111] to-[#0B0B0C]">
          <SpectralOverlay />
          
          {/* Main dashboard content */}
          <div className="relative z-10 h-full p-6 overflow-auto">
          {/* Header with simulation controls - Responsive */}
          <div className="mb-4 md:mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white font-[family-name:var(--font-orbitron)]">
                  👻 Ghost Factory Dashboard
                </h1>
                <p className="text-sm md:text-base text-gray-400 mt-1">
                  Monitor your haunted factory operations
                </p>
              </div>
              <div className="w-full sm:w-auto">
                <SimulationControlButtons />
              </div>
            </div>
          </div>

          {/* Main grid layout - Responsive for mobile, tablet, and desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 min-h-[calc(100vh-200px)]">
            {/* Left column - Machine list and details */}
            <div className="lg:col-span-2 space-y-4 md:space-y-6 overflow-auto">
              {/* Machine List */}
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4 font-[family-name:var(--font-orbitron)]">
                  Factory Machines
                </h2>
                <MachineList
                  machines={machinesArray}
                  selectedMachineId={selectedMachineId}
                  onSelectMachine={handleSelectMachine}
                />
              </div>

              {/* Machine Details Panel */}
              {selectedMachine && (
                <div>
                  <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4 font-[family-name:var(--font-orbitron)]">
                    Machine Details
                  </h2>
                  <MachineDetailsPanel machine={selectedMachine}>
                    {/* Simulation Controls */}
                    <div>
                      <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 font-[family-name:var(--font-orbitron)]">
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
                      <h3 className="text-base md:text-lg font-semibold text-white mb-2 md:mb-3 font-[family-name:var(--font-orbitron)]">
                        Performance Metrics
                      </h3>
                      <MetricsGraph
                        metricsHistory={state.metricsHistory.get(selectedMachine.id) || []}
                      />
                    </div>
                  </MachineDetailsPanel>
                </div>
              )}
            </div>

            {/* Right column - Ghost Chat Panel */}
            <div className="lg:col-span-1 min-h-[400px] lg:min-h-0">
              <h2 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4 font-[family-name:var(--font-orbitron)]">
                Ghost Communications
              </h2>
              <div className="h-[400px] lg:h-[calc(100vh-200px)]">
                <GhostChatPanel
                  messages={state.messages}
                  ghostAgents={state.ghostAgents}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      </SimulationErrorBoundary>
    </MainLayout>
  );
}
