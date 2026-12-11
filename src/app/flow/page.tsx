/**
 * Energy Flow — dedicated electricity diagram view
 */

'use client';

import { MainLayout } from '@/components/layout/MainLayout';
import { EnergyFlowDiagram } from '@/components/energy';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import { RiFlowChart } from '@/components/ui/icons';
import SimulationControlButtons from '@/components/simulation/SimulationControlButtons';

export default function EnergyFlowPage() {
  const { state } = useFactory();
  const { isRunning } = useSimulation();
  const inverters = Array.from(state.inverters.values());

  return (
    <MainLayout>
      <div className="h-full overflow-auto bg-gradient-to-b from-[#111111] to-[#0B0B0C] p-4 md:p-6">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-white md:text-3xl font-[family-name:var(--font-outfit)]">
              <RiFlowChart size={28} className="shrink-0 text-[#00FFB2]" aria-hidden />
              Energy Flow
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Animated electricity paths across your plant
            </p>
          </div>
          <SimulationControlButtons />
        </div>

        <EnergyFlowDiagram inverters={inverters} isRunning={isRunning || state.status === 'paused'} />

        <p className="mt-4 text-center text-xs text-gray-500">
          Flows update from live inverter telemetry. Start monitoring to animate generation and
          battery / grid exchange.
        </p>
      </div>
    </MainLayout>
  );
}
