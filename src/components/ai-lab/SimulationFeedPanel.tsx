/**
 * SimulationFeedPanel - Live plant metrics feed
 */

'use client';

import { motion } from 'framer-motion';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import Button from '@/components/ui/Button';
import { RiFlashlightLine, RiPlayFill, RiPauseFill, RiStopFill } from '@/components/ui/icons';
import { useMemo } from 'react';

export function SimulationFeedPanel() {
  const { state } = useFactory();
  const { isRunning, isPaused, start, stop, pause, resume } = useSimulation();

  const aggregateMetrics = useMemo(() => {
    const machines = Array.from(state.inverters.values());
    if (machines.length === 0) {
      return { avgOutput: 0, avgPower: 0, avgTemp: 0, avgHealth: 0, totalFaults: 0 };
    }

    const sum = machines.reduce(
      (acc, m) => ({
        output: acc.output + m.metrics.output,
        power: acc.power + m.metrics.power,
        temp: acc.temp + m.metrics.temperature,
        health: acc.health + m.metrics.health,
        faults: acc.faults + m.metrics.faultCount,
      }),
      { output: 0, power: 0, temp: 0, health: 0, faults: 0 }
    );

    return {
      avgOutput: Math.round(sum.output / machines.length),
      avgPower: Math.round(sum.power / machines.length),
      avgTemp: Math.round(sum.temp / machines.length),
      avgHealth: Math.round(sum.health / machines.length),
      totalFaults: sum.faults,
    };
  }, [state.inverters]);

  const mode = isRunning ? (isPaused ? 'Paused' : 'Auto') : 'Manual';

  return (
    <motion.div
      className="bg-[#2A2A2C] bg-opacity-80 p-4 md:p-6 rounded-2xl shadow-lg border border-[#00FFB2]/30"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-lg md:text-xl mb-4 text-[#00FFB2] font-semibold font-[family-name:var(--font-outfit)] flex items-center gap-2">
        <RiFlashlightLine size={22} className="shrink-0" aria-hidden />
        Plant Telemetry
      </h2>

      <div className="space-y-3 mb-6">
        <MetricRow label="Avg Output" value={aggregateMetrics.avgOutput} unit="%" color="#00FFB2" />
        <MetricRow label="Avg Power" value={aggregateMetrics.avgPower} unit="kW" color="#00FFB2" />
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
          label="Total Faults"
          value={aggregateMetrics.totalFaults}
          unit=""
          color={aggregateMetrics.totalFaults > 5 ? '#ff3366' : '#666666'}
        />
      </div>

      <div className="mb-4 p-3 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Mode:</span>
          <motion.span
            className="text-sm font-semibold"
            animate={{ color: isRunning ? '#00FFB2' : '#666666' }}
          >
            {mode}
          </motion.span>
        </div>
      </div>

      <div className="space-y-2">
        {!isRunning ? (
          <Button variant="primary" onClick={start} className="w-full">
            <span className="flex items-center justify-center gap-2">
              <RiPlayFill size={18} className="shrink-0" aria-hidden />
              Start Monitoring
            </span>
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={isPaused ? resume : pause} className="w-full">
              <span className="flex items-center justify-center gap-2">
                {isPaused ? (
                  <>
                    <RiPlayFill size={18} className="shrink-0" aria-hidden />
                    Resume
                  </>
                ) : (
                  <>
                    <RiPauseFill size={18} className="shrink-0" aria-hidden />
                    Pause
                  </>
                )}
              </span>
            </Button>
            <Button variant="danger" onClick={stop} className="w-full">
              <span className="flex items-center justify-center gap-2">
                <RiStopFill size={18} className="shrink-0" aria-hidden />
                Stop Monitoring
              </span>
            </Button>
          </>
        )}
      </div>

      <div className="mt-4 text-center text-xs text-gray-500">
        {state.inverters.size} inverter{state.inverters.size !== 1 ? 's' : ''} online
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