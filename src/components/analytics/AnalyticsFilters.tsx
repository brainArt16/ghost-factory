/**
 * AnalyticsFilters - Left sidebar with filters and AI recommendations
 */

'use client';

import { motion } from 'framer-motion';
import type { Machine } from '@/types/machine';
import type { TimeRange, MetricType } from '@/app/analytics/page';
import {
  RiDashboardLine,
  RiCalendarLine,
  RiSunLine,
  RiPuzzleLine,
  RiLightbulbLine,
  RiFilePdfLine,
  RiCameraLine,
} from '@/components/ui/icons';

interface AnalyticsFiltersProps {
  timeRange: TimeRange;
  selectedMachine: string;
  metricType: MetricType;
  machines: Machine[];
  recommendations: string[];
  onTimeRangeChange: (range: TimeRange) => void;
  onMachineChange: (id: string) => void;
  onMetricTypeChange: (type: MetricType) => void;
}

export function AnalyticsFilters({
  timeRange,
  selectedMachine,
  metricType,
  machines,
  recommendations,
  onTimeRangeChange,
  onMachineChange,
  onMetricTypeChange,
}: AnalyticsFiltersProps) {
  return (
    <motion.div
      className="w-full md:w-80 lg:w-96 p-6 border-r border-[#00FFB2]/20 bg-black/30 backdrop-blur-md overflow-y-auto"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <h2 className="text-2xl font-bold text-[#00FFB2] mb-6 font-[family-name:var(--font-outfit)] flex items-center gap-2">
        <RiDashboardLine size={26} className="shrink-0" aria-hidden />
        Analytics Filters
      </h2>

      {/* Filters */}
      <div className="space-y-4 mb-6">
        {/* Date Range */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
            <RiCalendarLine size={16} className="shrink-0" aria-hidden />
            Date Range
          </label>
          <select
            value={timeRange}
            onChange={(e) => onTimeRangeChange(e.target.value as TimeRange)}
            className="w-full bg-black/50 border border-[#00FFB2]/20 p-2 rounded-md text-white focus:border-[#00FFB2] focus:outline-none transition-colors"
          >
            <option value="today">Today</option>
            <option value="24h">Last 24 Hours</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
          </select>
        </div>

        {/* Machine Selection */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
            <RiSunLine size={16} className="shrink-0" aria-hidden />
            Inverter
          </label>
          <select
            value={selectedMachine}
            onChange={(e) => onMachineChange(e.target.value)}
            className="w-full bg-black/50 border border-[#00FFB2]/20 p-2 rounded-md text-white focus:border-[#00FFB2] focus:outline-none transition-colors"
          >
            <option value="all">All Inverters</option>
            {machines.map((machine) => (
              <option key={machine.id} value={machine.id}>
                {machine.name}
              </option>
            ))}
          </select>
        </div>

        {/* Metric Type */}
        <div>
          <label className="block text-sm text-gray-400 mb-2 flex items-center gap-2">
            <RiPuzzleLine size={16} className="shrink-0" aria-hidden />
            Metric Type
          </label>
          <select
            value={metricType}
            onChange={(e) => onMetricTypeChange(e.target.value as MetricType)}
            className="w-full bg-black/50 border border-[#00FFB2]/20 p-2 rounded-md text-white focus:border-[#00FFB2] focus:outline-none transition-colors"
          >
            <option value="power">Power (kW)</option>
            <option value="speed">Output (%)</option>
            <option value="health">Health (%)</option>
            <option value="temperature">Temperature (°C)</option>
            <option value="faults">Fault Count</option>
          </select>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="mb-6 p-4 bg-gradient-to-br from-[#00FFB2]/10 to-[#5CE1E6]/10 rounded-lg border border-[#00FFB2]/20">
        <h3 className="text-sm font-semibold text-[#5CE1E6] mb-3 uppercase tracking-wide flex items-center gap-2">
          <RiLightbulbLine size={16} className="shrink-0" aria-hidden />
          AI Recommendations
        </h3>
        <ul className="space-y-2">
          {recommendations.map((rec, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-xs text-gray-300 flex items-start gap-2"
            >
              <span className="text-[#00FFB2] mt-0.5">•</span>
              <span>{rec}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Export Buttons */}
      <div className="space-y-2">
        <button
          className="w-full bg-[#00FFB2]/20 hover:bg-[#00FFB2]/30 text-[#00FFB2] py-2 px-4 rounded-lg text-sm font-medium transition-all border border-[#00FFB2]/30"
          onClick={() => alert('Export PDF feature coming soon!')}
        >
          <span className="flex items-center justify-center gap-2">
            <RiFilePdfLine size={16} className="shrink-0" aria-hidden />
            Export PDF
          </span>
        </button>
        <button
          className="w-full bg-[#5CE1E6]/20 hover:bg-[#5CE1E6]/30 text-[#5CE1E6] py-2 px-4 rounded-lg text-sm font-medium transition-all border border-[#5CE1E6]/30"
          onClick={() => alert('Share Snapshot feature coming soon!')}
        >
          <span className="flex items-center justify-center gap-2">
            <RiCameraLine size={16} className="shrink-0" aria-hidden />
            Share Snapshot
          </span>
        </button>
      </div>

      {/* Stats Summary */}
      <div className="mt-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <h3 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide">
          Quick Stats
        </h3>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-400">Total Inverters:</span>
            <span className="text-white font-semibold">{machines.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Active:</span>
            <span className="text-[#00FFB2] font-semibold">
              {machines.filter(m => m.status === 'online').length}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Alerts:</span>
            <span className="text-[#ff3366] font-semibold">
              {machines.filter(m => m.status === 'offline' || m.status === 'fault').length}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
