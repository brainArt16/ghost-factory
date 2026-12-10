/**
 * MachineDetailsPanel Component
 * Requirements: 4.1, 7.3
 * 
 * Shows detailed metrics for selected machine
 * - Displays machine name, type, and status
 * - Shows all metric values with labels
 * - Includes SimulationControls and MetricsGraph as children
 */

'use client';

import { Machine } from '@/types/machine';
import MachineStatusBadge from './MachineStatusBadge';
import { motion } from 'framer-motion';
import { machineTypeIcons } from '@/components/ui/icons';

interface MachineDetailsPanelProps {
  machine: Machine | null;
  children?: React.ReactNode;
}

export default function MachineDetailsPanel({ machine, children }: MachineDetailsPanelProps) {
  if (!machine) {
    return (
      <div className="bg-[#2A2A2C] bg-opacity-80 border border-[#00FFB2]/20 rounded-2xl p-8 flex items-center justify-center h-full">
        <p className="text-gray-400 text-center">
          Select a machine from the list to view details
        </p>
      </div>
    );
  }

  const TypeIcon = machineTypeIcons[machine.type] ?? machineTypeIcons.string;

  return (
    <motion.div
      className="bg-[#2A2A2C] bg-opacity-80 border border-[#00FFB2]/20 rounded-2xl p-6 space-y-6"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#00FFB2]/20 pb-4">
        <div className="flex items-center gap-3">
          <TypeIcon size={36} className="shrink-0 text-[#00FFB2]" aria-hidden />
          <div>
            <h2 className="text-2xl font-bold text-white">{machine.name}</h2>
            <p className="text-sm text-gray-400 capitalize">{machine.type} Machine</p>
          </div>
        </div>
        <MachineStatusBadge status={machine.status} />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricDisplay
          label="Output"
          value={machine.metrics.output}
          unit="%"
          color="#00FFB2"
        />
        <MetricDisplay
          label="Power"
          value={machine.metrics.power}
          unit="kW"
          color="#00FFB2"
        />
        <MetricDisplay
          label="Temperature"
          value={machine.metrics.temperature}
          unit="°C"
          color={machine.metrics.temperature > 80 ? '#ff3366' : '#00FFB2'}
        />
        <MetricDisplay
          label="Health"
          value={machine.metrics.health}
          unit="%"
          color={machine.metrics.health < 30 ? '#ff3366' : machine.metrics.health < 70 ? '#ffaa00' : '#00FFB2'}
        />
      </div>

      {/* Additional Metrics */}
      <div className="bg-[#141414] rounded-lg p-4 space-y-2 border border-[#00FFB2]/10">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">
          Additional Information
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-gray-400">Faults:</span>
            <span className="ml-2 text-white font-mono">{machine.metrics.faultCount}</span>
          </div>
          <div>
            <span className="text-gray-400">Mode:</span>
            <span className="ml-2 text-white">{machine.parameters.mode}</span>
          </div>
          <div>
            <span className="text-gray-400">Target Output:</span>
            <span className="ml-2 text-white font-mono">{machine.parameters.targetOutput}%</span>
          </div>
          <div>
            <span className="text-gray-400">PV Capacity:</span>
            <span className="ml-2 text-white font-mono">{machine.parameters.pvCapacity} kWp</span>
          </div>
        </div>
      </div>

      {/* Children (SimulationControls, MetricsGraph, etc.) */}
      {children && (
        <div className="space-y-4">
          {children}
        </div>
      )}
    </motion.div>
  );
}

interface MetricDisplayProps {
  label: string;
  value: number;
  unit: string;
  color: string;
}

function MetricDisplay({ label, value, unit, color }: MetricDisplayProps) {
  return (
    <div className="bg-[#141414] rounded-lg p-4 border border-[#00FFB2]/10">
      <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <motion.span
          className="text-2xl font-bold font-mono"
          style={{ color }}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          {Math.round(value)}
        </motion.span>
        <span className="text-sm text-gray-400">{unit}</span>
      </div>
    </div>
  );
}
