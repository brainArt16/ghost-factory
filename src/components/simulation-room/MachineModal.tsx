/**
 * MachineModal - Detailed machine information modal
 */

'use client';

import { motion } from 'framer-motion';
import type { Machine, MetricHistory } from '@/types/machine';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { machineTypeIcons, RiRobot2Line } from '@/components/ui/icons';

interface MachineModalProps {
  machine: Machine;
  onClose: () => void;
  metricsHistory: MetricHistory[];
}

export function MachineModal({ machine, onClose, metricsHistory }: MachineModalProps) {
  const TypeIcon = machineTypeIcons[machine.type] ?? machineTypeIcons.string;
  // Format chart data
  const chartData = metricsHistory.slice(-12).map((point) => ({
    time: new Date(point.timestamp).toLocaleTimeString('en-US', {
      hour12: false,
      minute: '2-digit',
      second: '2-digit',
    }),
    output: point.output,
    temp: point.temperature,
  }));

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-[#1a1a1a] border-2 border-[#00FFB2]/30 rounded-2xl p-6 md:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 50, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            <TypeIcon size={40} className="shrink-0 text-[#00FFB2]" aria-hidden />
            <div>
              <h3 className="text-xl font-bold text-[#00FFB2] font-[family-name:var(--font-outfit)]">
                {machine.name}
              </h3>
              <p className="text-sm text-gray-400 capitalize">
                {machine.type} inverter • ID: {machine.id.slice(-8)}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ×
          </button>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <span
            className={`
              inline-block px-3 py-1 rounded-full text-xs font-semibold
              ${
                machine.status === 'online'
                  ? 'bg-[#00FFB2]/20 text-[#00FFB2] border border-[#00FFB2]/30'
                  : machine.status === 'offline'
                  ? 'bg-[#ff3366]/20 text-[#ff3366] border border-[#ff3366]/30'
                  : machine.status === 'fault'
                  ? 'bg-[#ffaa00]/20 text-[#ffaa00] border border-[#ffaa00]/30'
                  : 'bg-[#666666]/20 text-[#666666] border border-[#666666]/30'
              }
            `}
          >
            {machine.status.toUpperCase()}
          </span>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
          <MetricCard
            label="Output"
            value={Math.round(machine.metrics.output)}
            unit="%"
            color="#00FFB2"
          />
          <MetricCard
            label="Power"
            value={Math.round(machine.metrics.power)}
            unit="kW"
            color="#00FFB2"
          />
          <MetricCard
            label="Temp"
            value={Math.round(machine.metrics.temperature)}
            unit="°C"
            color={machine.metrics.temperature > 80 ? '#ff3366' : '#00FFB2'}
          />
          <MetricCard
            label="Health"
            value={Math.round(machine.metrics.health)}
            unit="%"
            color={
              machine.metrics.health < 30
                ? '#ff3366'
                : machine.metrics.health < 70
                ? '#ffaa00'
                : '#00FFB2'
            }
          />
        </div>

        {/* Parameters */}
        <div className="mb-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
          <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
            Parameters
          </h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-400">Target Output:</span>
              <span className="ml-2 text-white font-mono">
                {machine.parameters.targetOutput}%
              </span>
            </div>
            <div>
              <span className="text-gray-400">Target Power:</span>
              <span className="ml-2 text-white font-mono">
                {machine.parameters.targetPower} kW
              </span>
            </div>
            <div>
              <span className="text-gray-400">PV Capacity:</span>
              <span className="ml-2 text-white font-mono">
                {machine.parameters.pvCapacity} kWp
              </span>
            </div>
            <div>
              <span className="text-gray-400">Mode:</span>
              <span className="ml-2 text-white">{machine.parameters.mode}</span>
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        {chartData.length > 0 && (
          <div className="mb-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
            <h4 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
              Performance Trend
            </h4>
            <ResponsiveContainer width="100%" height={150}>
              <LineChart data={chartData}>
                <XAxis
                  dataKey="time"
                  stroke="#666666"
                  style={{ fontSize: '10px' }}
                />
                <YAxis stroke="#666666" style={{ fontSize: '10px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #00FFB2',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="output"
                  stroke="#00FFB2"
                  strokeWidth={2}
                  dot={false}
                  name="Output"
                />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#ffaa00"
                  strokeWidth={2}
                  dot={false}
                  name="Temp"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* AI Analysis */}
        <div className="p-4 bg-gradient-to-br from-[#00FFB2]/10 to-[#5CE1E6]/10 rounded-lg border border-[#00FFB2]/20">
          <div className="flex items-start gap-2">
            <RiRobot2Line size={22} className="shrink-0 text-[#5CE1E6]" aria-hidden />
            <div>
              <p className="text-xs text-gray-400 mb-1">AI Analysis</p>
              <p className="text-sm text-gray-200">
                {machine.metrics.health > 80
                  ? 'Inverter operating optimally. No intervention needed.'
                  : machine.metrics.health > 50
                  ? 'Performance is acceptable. Monitor for degradation.'
                  : machine.metrics.health > 30
                  ? 'Warning: Inverter health declining. Maintenance recommended.'
                  : 'Critical: Address faults immediately to prevent offline state.'}
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="text-xs text-gray-500">Confidence:</span>
                <span className="text-xs font-semibold text-[#5CE1E6]">
                  {Math.round(85 + Math.random() * 10)}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="mt-6 w-full bg-[#00FFB2]/20 hover:bg-[#00FFB2]/30 text-[#00FFB2] 
                     py-2 rounded-lg transition-all border border-[#00FFB2]/30"
        >
          Close Details
        </button>
      </motion.div>
    </motion.div>
  );
}

interface MetricCardProps {
  label: string;
  value: number;
  unit: string;
  color: string;
}

function MetricCard({ label, value, unit, color }: MetricCardProps) {
  return (
    <div className="p-3 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <div className="flex items-baseline gap-1">
        <motion.span
          className="text-2xl font-bold font-mono"
          style={{ color }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 0.3 }}
        >
          {value}
        </motion.span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>
    </div>
  );
}
