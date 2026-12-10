/**
 * SpectralGraphs - Main visualization area with animated charts
 */

'use client';

import { motion } from 'framer-motion';
import { RiRobot2Line, RiFlashlightLine } from '@/components/ui/icons';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import type { MetricType } from '@/app/analytics/page';

interface SpectralGraphsProps {
  data: Array<{
    time: string;
    value: number;
    confidence: number;
    efficiency: number;
  }>;
  metricType: MetricType;
  isRunning: boolean;
}

const metricConfig = {
  power: { label: 'Power', unit: 'kW', color: '#00FFB2' },
  speed: { label: 'Output', unit: '%', color: '#5CE1E6' },
  health: { label: 'Health', unit: '%', color: '#00FFB2' },
  temperature: { label: 'Temperature', unit: '°C', color: '#ff6b35' },
  faults: { label: 'Faults', unit: '', color: '#ff3366' },
};

export function SpectralGraphs({ data, metricType, isRunning }: SpectralGraphsProps) {
  const config = metricConfig[metricType];

  return (
    <div className="w-full max-w-6xl space-y-6 z-10">
      {/* Main Metric Chart */}
      <motion.div
        className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-[#00FFB2]/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#00FFB2] font-[family-name:var(--font-outfit)]">
            {config.label} Over Time
          </h3>
          <motion.div
            className="flex items-center gap-2 text-xs text-gray-400"
            animate={{ opacity: isRunning ? [0.5, 1, 0.5] : 1 }}
            transition={{ repeat: isRunning ? Infinity : 0, duration: 2 }}
          >
            <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-[#00FFB2]' : 'bg-gray-600'}`} />
            {isRunning ? 'Live' : 'Paused'}
          </motion.div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={config.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={config.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1F2833" strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              stroke="#5CE1E6"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#5CE1E6"
              style={{ fontSize: '12px' }}
              label={{ value: config.unit, angle: -90, position: 'insideLeft', fill: '#5CE1E6' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0B0C10',
                border: `1px solid ${config.color}`,
                borderRadius: '8px',
                color: '#ffffff',
              }}
              labelStyle={{ color: '#a0a0a0' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke={config.color}
              strokeWidth={3}
              fill="url(#colorValue)"
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Secondary Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AI Confidence Chart */}
        <motion.div
          className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-[#9b5de5]/20"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-sm font-semibold text-[#9b5de5] mb-4 font-[family-name:var(--font-outfit)] flex items-center gap-2">
            <RiRobot2Line size={18} className="shrink-0" aria-hidden />
            AI Confidence Timeline
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <CartesianGrid stroke="#1F2833" strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                stroke="#666666"
                style={{ fontSize: '10px' }}
              />
              <YAxis
                stroke="#666666"
                style={{ fontSize: '10px' }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0B0C10',
                  border: '1px solid #9b5de5',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="confidence"
                stroke="#9b5de5"
                strokeWidth={2}
                dot={false}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Efficiency Chart */}
        <motion.div
          className="bg-black/30 backdrop-blur-sm rounded-2xl p-6 border border-[#5CE1E6]/20"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-sm font-semibold text-[#5CE1E6] mb-4 font-[family-name:var(--font-outfit)] flex items-center gap-2">
            <RiFlashlightLine size={18} className="shrink-0" aria-hidden />
            Efficiency Curve
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <CartesianGrid stroke="#1F2833" strokeDasharray="3 3" />
              <XAxis
                dataKey="time"
                stroke="#666666"
                style={{ fontSize: '10px' }}
              />
              <YAxis
                stroke="#666666"
                style={{ fontSize: '10px' }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0B0C10',
                  border: '1px solid #5CE1E6',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#5CE1E6"
                strokeWidth={2}
                dot={false}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
