/**
 * VisualIntelligencePanel - Right panel with ghost brain visualizer
 */

'use client';

import { motion } from 'framer-motion';
import { useFactory } from '@/lib/context/FactoryContext';
import { useMemo, useState } from 'react';
import { RiDashboardLine, RiBubbleChartLine, RiBrainLine } from '@/components/ui/icons';

export function VisualIntelligencePanel() {
  const { state } = useFactory();
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  // Calculate energy balance
  const energyBalance = useMemo(() => {
    const machines = Array.from(state.inverters.values());
    if (machines.length === 0) return 0;

    const totalPower = machines.reduce((sum, m) => sum + m.metrics.power, 0);
    const maxPower = machines.length * 100;
    return Math.round((totalPower / maxPower) * 100);
  }, [state.inverters]);

  // Calculate prediction insights
  const prediction = useMemo(() => {
    const machines = Array.from(state.inverters.values());
    const criticalMachines = machines.filter(m => m.metrics.health < 30);
    const overheatingMachines = machines.filter(m => m.metrics.temperature > 80);

    if (criticalMachines.length > 0) {
      return {
        type: 'critical',
        message: `${criticalMachines.length} inverter(s) may fault within 60 seconds`,
        probability: 87,
      };
    }

    if (overheatingMachines.length > 0) {
      return {
        type: 'warning',
        message: `${overheatingMachines.length} inverter(s) overheating`,
        probability: 65,
      };
    }

    return {
      type: 'optimal',
      message: 'All systems operating within normal parameters',
      probability: 95,
    };
  }, [state.inverters]);

  // Neural nodes for visualization
  const neuralNodes = [
    { id: 0, x: 50, y: 50, label: 'Core', size: 'large' },
    { id: 1, x: 20, y: 30, label: 'Output', size: 'medium' },
    { id: 2, x: 80, y: 30, label: 'Power', size: 'medium' },
    { id: 3, x: 20, y: 70, label: 'Temp', size: 'medium' },
    { id: 4, x: 80, y: 70, label: 'Health', size: 'medium' },
    { id: 5, x: 50, y: 15, label: 'Predict', size: 'small' },
    { id: 6, x: 50, y: 85, label: 'Optimize', size: 'small' },
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [1, 5], [2, 5], [3, 6], [4, 6],
  ];

  return (
    <motion.div
      className="bg-[#2A2A2C] bg-opacity-80 p-4 md:p-6 rounded-2xl shadow-lg border border-[#00FFB2]/30 flex flex-col"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-lg md:text-xl mb-4 text-[#00FFB2] font-semibold font-[family-name:var(--font-outfit)] flex items-center gap-2">
        <RiDashboardLine size={22} className="shrink-0" aria-hidden />
        Visual Intelligence
      </h2>

      {/* Plant intelligence visualizer */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="relative w-full max-w-[300px] aspect-square">
          {/* Pulsing Background Aura */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{
              boxShadow: [
                '0 0 30px rgba(0, 255, 178, 0.3)',
                '0 0 60px rgba(92, 225, 230, 0.4)',
                '0 0 30px rgba(0, 255, 178, 0.3)',
              ],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          />

          {/* Neural Network SVG */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            {/* Connection Lines */}
            {connections.map(([from, to], idx) => {
              const fromNode = neuralNodes[from];
              const toNode = neuralNodes[to];
              return (
                <motion.line
                  key={`connection-${idx}`}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#00FFB2"
                  strokeWidth="0.5"
                  opacity="0.3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              );
            })}

            {/* Neural Nodes */}
            {neuralNodes.map((node) => {
              const size = node.size === 'large' ? 8 : node.size === 'medium' ? 5 : 3;
              const isHovered = hoveredNode === node.id;

              return (
                <g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={size}
                    fill={node.size === 'large' ? '#00FFB2' : '#5CE1E6'}
                    initial={{ scale: 0 }}
                    animate={{
                      scale: isHovered ? 1.3 : 1,
                      opacity: isHovered ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.3 }}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="cursor-pointer"
                  />
                  {node.size === 'large' && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r={size + 2}
                      fill="none"
                      stroke="#00FFB2"
                      strokeWidth="0.5"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                  )}
                  {isHovered && (
                    <text
                      x={node.x}
                      y={node.y - size - 2}
                      textAnchor="middle"
                      fill="#00FFB2"
                      fontSize="4"
                      className="font-mono"
                    >
                      {node.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Central Core Label */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="text-center"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <div className="text-xs text-[#00FFB2] font-semibold font-[family-name:var(--font-outfit)]">
                PLANT CORE
              </div>
              <div className="text-[10px] text-gray-500">Ghoslar Grid v3.1</div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Energy Balance Widget */}
      <div className="mb-4 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Energy Balance</span>
          <motion.span
            className="text-lg font-bold font-mono"
            style={{
              color: energyBalance > 80 ? '#ff3366' : energyBalance > 50 ? '#ffaa00' : '#00FFB2',
            }}
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 0.5 }}
          >
            {energyBalance}%
          </motion.span>
        </div>
        <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, #00FFB2, ${
                energyBalance > 80 ? '#ff3366' : '#5CE1E6'
              })`,
            }}
            initial={{ width: 0 }}
            animate={{ width: `${energyBalance}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* AI Insights Console */}
      <div className="p-4 bg-gradient-to-br from-[#00FFB2]/10 to-[#5CE1E6]/10 rounded-lg border border-[#00FFB2]/20">
        <div className="flex items-start gap-2 mb-2">
          <RiBubbleChartLine size={24} className="shrink-0 text-[#5CE1E6]" aria-hidden />
          <div className="flex-1">
            <p className="text-xs text-gray-400 mb-1">Energy Assistant Prediction</p>
            <motion.p
              className="text-sm text-gray-200 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={prediction.message}
            >
              {prediction.message}
            </motion.p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#00FFB2]/10">
          <span className="text-xs text-gray-500">Confidence:</span>
          <motion.span
            className="text-sm font-semibold"
            style={{
              color:
                prediction.type === 'critical'
                  ? '#ff3366'
                  : prediction.type === 'warning'
                  ? '#ffaa00'
                  : '#00FFB2',
            }}
          >
            {prediction.probability}%
          </motion.span>
        </div>
      </div>

      {/* Learning Status */}
      <div className="mt-4 text-center text-xs text-gray-600">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <span className="inline-flex items-center justify-center gap-2">
            <RiBrainLine size={14} className="shrink-0" aria-hidden />
            Neural network active • Learning rate: 0.0025
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
}
