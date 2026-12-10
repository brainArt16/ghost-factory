/**
 * FactoryControlPanel - Left sidebar with factory controls and stats
 */

'use client';

import { motion } from 'framer-motion';
import { useSimulation } from '@/lib/context/SimulationContext';
import Button from '@/components/ui/Button';
import type { GhostMessage } from '@/types/ghost';
import {
  RiSunLine,
  RiPuzzleLine,
  RiCheckboxBlankCircleFill,
  RiMoonLine,
  RiToolsLine,
  RiPlayFill,
  RiPauseFill,
  RiStopFill,
  RiFlashlightLine,
  RiDashboardLine,
  RiRobot2Line,
} from '@/components/ui/icons';

interface FactoryControlPanelProps {
  stats: {
    total: number;
    active: number;
    fault: number;
    idle: number;
    totalPower: number;
    efficiency: number;
  };
  messages: GhostMessage[];
}

export function FactoryControlPanel({ stats, messages }: FactoryControlPanelProps) {
  const { isRunning, isPaused, start, stop, pause, resume } = useSimulation();

  return (
    <motion.div
      className="w-full h-full p-6 border-r border-[#00FFB2]/20 bg-black/30 backdrop-blur-md overflow-y-auto"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <h2 className="text-2xl font-bold text-[#00FFB2] mb-4 font-[family-name:var(--font-outfit)] flex items-center gap-2">
        <RiSunLine size={26} className="shrink-0" aria-hidden />
        Plant Control
      </h2>

      {/* Factory Overview */}
      <div className="mb-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
          <RiPuzzleLine size={16} className="shrink-0" aria-hidden />
          Plant Overview
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Total Inverters:</span>
            <span className="font-bold text-white">{stats.total}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <RiCheckboxBlankCircleFill size={10} className="shrink-0 text-[#00FFB2]" aria-hidden />
              Active:
            </span>
            <span className="font-bold text-[#00FFB2]">{stats.active}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <RiCheckboxBlankCircleFill size={10} className="shrink-0 text-[#ff3366]" aria-hidden />
              Fault:
            </span>
            <span className="font-bold text-[#ff3366]">{stats.fault}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 flex items-center gap-1.5">
              <RiMoonLine size={14} className="shrink-0" aria-hidden />
              Idle:
            </span>
            <span className="font-bold text-[#666666]">{stats.idle}</span>
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="mb-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
          <RiToolsLine size={16} className="shrink-0" aria-hidden />
          Control Panel
        </h3>
        <div className="space-y-3">
          {!isRunning ? (
            <Button variant="primary" onClick={start} className="w-full">
              <span className="flex items-center justify-center gap-2">
                <RiPlayFill size={18} className="shrink-0" aria-hidden />
                Start Simulation
              </span>
            </Button>
          ) : (
            <>
              <Button
                variant="secondary"
                onClick={isPaused ? resume : pause}
                className="w-full"
              >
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
                  Stop Simulation
                </span>
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Activity Feed */}
      <div className="mb-6 p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <h3 className="text-sm font-semibold text-[#5CE1E6] mb-3 uppercase tracking-wide flex items-center gap-2">
          <RiFlashlightLine size={16} className="shrink-0" aria-hidden />
          Activity Feed
        </h3>
        <div className="h-48 overflow-y-auto bg-black/40 rounded p-2 space-y-2">
          {messages.length === 0 ? (
            <p className="text-xs text-gray-600 text-center py-4">
              No activity yet...
            </p>
          ) : (
            messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs text-gray-300 p-2 bg-[#1a1a1a] rounded"
              >
                <span className="text-gray-600">
                  [{new Date(msg.timestamp).toLocaleTimeString()}]
                </span>{' '}
                <span className="text-gray-400">{msg.content}</span>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Metrics */}
      <div className="p-4 bg-[#141414] rounded-lg border border-[#00FFB2]/10">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
          <RiDashboardLine size={16} className="shrink-0" aria-hidden />
          Metrics
        </h3>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400">Total Power</span>
              <span className="text-sm font-bold text-[#00FFB2]">
                {stats.totalPower} kW
              </span>
            </div>
            <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00FFB2] to-[#5CE1E6]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((stats.totalPower / 500) * 100, 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400">Energy Efficiency</span>
              <span className="text-sm font-bold text-[#00FFB2]">
                <span className="inline-flex items-center gap-1">
                  {stats.efficiency}%
                  <RiFlashlightLine size={14} className="shrink-0" aria-hidden />
                </span>
              </span>
            </div>
            <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
              <motion.div
                className="h-full"
                style={{
                  background:
                    stats.efficiency > 80
                      ? '#00FFB2'
                      : stats.efficiency > 50
                      ? '#ffaa00'
                      : '#ff3366',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${stats.efficiency}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#00FFB2]/10">
            <span className="text-xs text-gray-400">AI Confidence</span>
            <motion.span
              className="text-sm font-bold text-[#5CE1E6]"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <span className="inline-flex items-center gap-1">
                {Math.round(85 + Math.random() * 10)}%
                <RiRobot2Line size={14} className="shrink-0" aria-hidden />
              </span>
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
