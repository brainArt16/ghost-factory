/**
 * MachineCard Component
 * Requirements: 1.1, 1.2, 1.4, 1.5, 4.1, 4.2, 9.3
 * 
 * Displays machine type and metrics with animated gauges
 * - Renders 4 MachineGauge components for speed, power, temperature, health
 * - Implements flickering effect when health < 50%
 * - Handles machine selection
 * - Visual transitions for status changes
 */

'use client';

import { motion } from 'framer-motion';
import { memo, useMemo, useEffect, useRef } from 'react';
import { Machine } from '@/types/machine';
import MachineGauge from './MachineGauge';
import MachineStatusBadge from './MachineStatusBadge';
import { useSound } from '@/lib/context/SoundContext';

interface MachineCardProps {
  machine: Machine;
  onClick: (id: string) => void;
  isSelected?: boolean;
}

const machineIcons: Record<string, string> = {
  motor: '⚙️',
  conveyor: '📦',
  lamp: '💡',
};

// Status-based colors for glow effects
const statusColors: Record<string, string> = {
  running: '#00FFB2',   // Neon green
  idle: '#ffaa00',      // Amber
  error: '#ff6b35',     // Orange
  failed: '#ff3366',    // Red
};

function MachineCard({ machine, onClick, isSelected = false }: MachineCardProps) {
  const { playMachineFailure, playWarning, playSuccess } = useSound();
  const prevStatusRef = useRef(machine.status);
  const prevSelectedRef = useRef(isSelected);
  
  // Play sound when machine fails
  useEffect(() => {
    if (prevStatusRef.current !== 'failed' && machine.status === 'failed') {
      playMachineFailure();
    } else if (prevStatusRef.current !== 'error' && machine.status === 'error') {
      playWarning();
    }
    prevStatusRef.current = machine.status;
  }, [machine.status, playMachineFailure, playWarning]);

  // Play sound when card is selected
  useEffect(() => {
    if (!prevSelectedRef.current && isSelected) {
      playSuccess();
    }
    prevSelectedRef.current = isSelected;
  }, [isSelected, playSuccess]);
  
  // Memoize computed values
  const isLowHealth = useMemo(() => machine.metrics.health < 50, [machine.metrics.health]);
  const statusColor = useMemo(() => statusColors[machine.status] || '#00FFB2', [machine.status]);
  
  // Memoize animation variants to prevent recreation on every render
  const cardVariants = useMemo(() => ({
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
    },
    exit: { 
      opacity: 0, 
      y: -20,
      scale: 0.95,
    },
  }), []);
  
  const cardTransition = useMemo(() => ({
    type: 'spring' as const,
    stiffness: 100,
    damping: 15,
  }), []);
  
  return (
    <motion.div
      data-testid="machine-card"
      className="relative bg-[#2A2A2C] bg-opacity-80 rounded-2xl p-4 cursor-pointer"
      onClick={() => onClick(machine.id)}
      variants={cardVariants}
      initial="hidden"
      animate={isSelected ? {
        opacity: 1,
        y: 0,
        scale: 1.05,
        boxShadow: `0 0 30px ${statusColor}80, 0 10px 40px ${statusColor}40`,
      } : "visible"}
      exit="exit"
      transition={cardTransition}
      whileHover={{ 
        scale: isSelected ? 1.08 : 1.08,
        rotateY: 5,
        rotateX: -5,
        z: 50,
        transition: { 
          type: 'spring',
          stiffness: 300,
          damping: 20,
        },
      }}
      style={{
        border: '2px solid',
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
    >
      {/* Animated border color with glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          borderColor: isSelected ? '#00FFB2' : statusColor,
        }}
        whileHover={{
          boxShadow: [
            `0 0 20px ${statusColor}60`,
            `0 0 40px ${statusColor}80, 0 20px 60px ${statusColor}40`,
            `0 0 20px ${statusColor}60`,
          ],
        }}
        transition={{
          borderColor: {
            type: 'spring',
            stiffness: 100,
            damping: 20,
          },
          boxShadow: {
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        style={{
          border: '1px solid',
          borderColor: isSelected ? '#00FFB2' : `${statusColor}20`,
          boxShadow: `0 0 10px ${statusColor}30`,
        }}
      />
      {/* Selected Badge */}
      {isSelected && (
        <motion.div
          className="absolute -top-2 -right-2 bg-[#00FFB2] text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
        >
          🎃 SELECTED
        </motion.div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{machineIcons[machine.type]}</span>
          <div>
            <h3 className="text-lg font-bold text-white">{machine.name}</h3>
            <p className="text-xs text-gray-400 capitalize">{machine.type}</p>
          </div>
        </div>
        <MachineStatusBadge status={machine.status} />
      </div>

      {/* Metrics Gauges */}
      <div className="grid grid-cols-2 gap-4">
        <MachineGauge
          value={machine.metrics.speed}
          max={100}
          label="Speed"
          unit="%"
        />
        <MachineGauge
          value={machine.metrics.power}
          max={100}
          label="Power"
          unit="kW"
        />
        <MachineGauge
          value={machine.metrics.temperature}
          max={100}
          label="Temp"
          unit="°C"
        />
        <MachineGauge
          value={machine.metrics.health}
          max={100}
          label="Health"
          unit="%"
        />
      </div>

      {/* Shine effect on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent"
          initial={{ x: '-100%', y: '-100%' }}
          whileHover={{ x: '100%', y: '100%' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Low health warning indicator */}
      {isLowHealth && (
        <div className="absolute top-2 right-2">
          <motion.div
            className="w-3 h-3 bg-red-500 rounded-full"
            animate={{
              opacity: [1, 0.4, 1],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.div
            className="absolute inset-0 w-3 h-3 bg-red-500 rounded-full"
            animate={{
              scale: [1, 2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        </div>
      )}
    </motion.div>
  );
}

// Memoize component to prevent unnecessary re-renders
// Only re-render when machine data, selection state, or onClick handler changes
export default memo(MachineCard, (prevProps, nextProps) => {
  return (
    prevProps.machine.id === nextProps.machine.id &&
    prevProps.machine.status === nextProps.machine.status &&
    prevProps.machine.metrics.speed === nextProps.machine.metrics.speed &&
    prevProps.machine.metrics.power === nextProps.machine.metrics.power &&
    prevProps.machine.metrics.temperature === nextProps.machine.metrics.temperature &&
    prevProps.machine.metrics.health === nextProps.machine.metrics.health &&
    prevProps.isSelected === nextProps.isSelected
  );
});
