/**
 * MetricsGraph component - Line chart showing machine performance over time
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5
 */

'use client';

import React, { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { MetricHistory } from '@/types/machine';

interface MetricsGraphProps {
  metricsHistory: MetricHistory[];
}

/**
 * MetricsGraph component displays a line chart with speed, temperature, and error count
 * Shows last 60 seconds of data (12 data points at 5s intervals)
 */
export function MetricsGraph({ metricsHistory }: MetricsGraphProps) {
  // Format data for Recharts - show last 12 data points (60 seconds at 5s intervals)
  const chartData = useMemo(() => {
    const last12Points = metricsHistory.slice(-12);
    
    return last12Points.map((point) => ({
      time: new Date(point.timestamp).toLocaleTimeString('en-US', {
        hour12: false,
        minute: '2-digit',
        second: '2-digit',
      }),
      output: point.output,
      temperature: point.temperature,
      errors: point.faultCount,
    }));
  }, [metricsHistory]);

  // If no data, show empty state
  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <p className="text-[#666666]">No metrics data available</p>
      </div>
    );
  }

  return (
    <div className="bg-[#141414] rounded-lg border border-[#00FFB2]/10 p-4">
      <h3 className="text-lg font-semibold text-white mb-4">Performance Metrics</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
          <XAxis
            dataKey="time"
            stroke="#666666"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="#666666"
            style={{ fontSize: '12px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a1a',
              border: '1px solid #2a2a2a',
              borderRadius: '8px',
              color: '#ffffff',
            }}
            labelStyle={{ color: '#a0a0a0' }}
          />
          <Legend
            wrapperStyle={{
              paddingTop: '20px',
              fontSize: '14px',
            }}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="output"
            stroke="#00FFB2"
            strokeWidth={2}
            dot={false}
            name="Output (%)"
            animationDuration={500}
            isAnimationActive={true}
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#ffaa00"
            strokeWidth={2}
            dot={false}
            name="Temperature (°C)"
            animationDuration={500}
            isAnimationActive={true}
          />
          <Line
            type="monotone"
            dataKey="errors"
            stroke="#ff3366"
            strokeWidth={2}
            dot={false}
            name="Error Count"
            animationDuration={500}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
