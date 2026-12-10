/**
 * SimulationFeedPanel - Left panel showing live simulation metrics
 */

'use client';

import { motion } from 'framer-motion';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import Button from '@/components/ui/Button';
import { useMemo } from 'react';

export function SimulationFeedPanel() {
  const { state } = useFactory();
  const { isRunning, isPaused, start, stop, pause, resume } = useSimulation();

  // Calculate aggregate metrics
  const aggregateMetrics = useMemo(() => {
    const machines = Array.from(state.machines.values());
    if (machines.length === 0) {
      return { avgSpeed: 0, avgPower: 0, avgTemp: 0, avgHealth: 0, totalErrors: 0 };
    }

    const sum = machines.reduce(
      (acc, m) => ({
        speed: acc.speed + m.metrics.speed,
        power: acc.power + m.metrics.power,
        temp: acc.temp + m.metrics.temperature,
        health: acc.health + m.metrics.health,
        errors: acc.errors + m.metrics.errorCount,
      }),
      { speed: 0, power: 0, temp: 0, health: 0, errors: 0 }
    );

    return {
      avgSpeed: Math.round(sum.speed / machines.length),
      avgPower: Math.round(sum.power / machines.length),
      avgTemp: Math.round(sum.temp / machines.length),
      avgHealth: Math.round(sum.health / machines.length),
      totalErrors: sum.errors,
    };
  }, [state.machines]);

  const mode = isRunning ? (isPaused ? 'Paused' : 'Auto') : 'Manual';

  return (
    <motion.div
      className="bg-[#2A2A2C] bg-opacity-80 p-4 md:p-6 rounded-2xl shadow-lg border border-[#00FFB2]/30"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-lg md:text-xl mb-4 text-[#00FFB2] font-semibold font-[family-name:var(--font-orbitron)]">
        ⚙️ Simulation Feed
      </h2>

      {/* Metrics Display */}
      <div className="space-y-3 mb-6">
        <MetricRow
          label="Avg Speed"
          value={aggregateMetrics.avgSpeed}
          unit="RPM"
          color="#00FFB2"
        />
        <MetricRow
          label="Avg Power"
          value={aggregateMetrics.avgPower}
          unit="kW"
          color="#00FFB2"
        />
        <MetricRow
          label="Avg Temp"
          value={aggregateMetrics.avgTemp}
          unit="°C"
          color={aggregateMetrics.avgTemp > 80 ? '#ff3366' : '#00FFB2'}
        />
        <MetricRow
          label="Avg Health"
          value={aggregateMetrics.avgHealth}
          unit="%"
          color={
            aggregateMetrics.avgHealth < 30
              ? '#ff3366'
              : aggregateMetrics.avgHealth < 70
              ? '#ffaa00'
              : '#00FFB2'
          }
        />
        <MetricRow
          label="Total Errors"
          value={aggregateMetrics.totalErrors}
          unit=""
          color={aggregateMetrics.totalErrors > 5 ? '#ff3366' : '#666666'}
        />
      </div>

      {/* Mode Indicator */}
      <div className="mb-4 p-3 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Mode:</span>
          <motion.span
            className="text-sm font-semibold"
            animate={{
              color: isRunning ? '#00FFB2' : '#666666',
            }}
          >
            {mode}
          </motion.span>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="space-y-2">
        {!isRunning ? (
          <Button
            variant="primary"
            onClick={start}
            className="w-full"
          >
            ▶️ Start Simulation
          </Button>
        ) : (
          <>
            <Button
              variant="secondary"
              onClick={isPaused ? resume : pause}
              className="w-full"
            >
              {isPaused ? '▶️ Resume' : '⏸️ Pause'}
            </Button>
            <Button
              variant="danger"
              onClick={stop}
              className="w-full"
            >
              ⏹️ Stop Simulation
            </Button>
          </>
        )}
      </div>

      {/* Machine Count */}
      <div className="mt-4 text-center text-xs text-gray-500">
        {state.machines.size} machine{state.machines.size !== 1 ? 's' : ''} active
      </div>
    </motion.div>
  );
}

interface MetricRowProps {
  label: string;
  value: number;
  unit: string;
  color: string;
}

function MetricRow({ label, value, unit, color }: MetricRowProps) {
  return (
    <div className="flex items-center justify-between p-2 bg-[#141414] rounded-lg">
      <span className="text-sm text-gray-400">{label}:</span>
      <motion.span
        className="text-lg font-bold font-mono"
        style={{ color }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 0.3 }}
      >
        {value}
        <span className="text-xs ml-1 text-gray-500">{unit}</span>
      </motion.span>
    </div>
  );
}
