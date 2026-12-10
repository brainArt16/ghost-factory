/**
 * MachineOrb - Animated machine orb with glow effects
 */

'use client';

import { motion } from 'framer-motion';
import type { Machine } from '@/types/machine';

interface MachineOrbProps {
  machine: Machine;
  index: number;
  isSelected: boolean;
  isHovered: boolean;
  onClick: () => void;
  onHover: (id: string) => void;
  onLeave: () => void;
}

const machineIcons: Record<string, string> = {
  motor: '⚙️',
  conveyor: '📦',
  lamp: '💡',
};

export function MachineOrb({
  machine,
  index,
  isSelected,
  isHovered,
  onClick,
  onHover,
  onLeave,
}: MachineOrbProps) {
  // Determine color based on status and health
  const getOrbColor = () => {
    if (machine.status === 'offline') return '#ff3366';
    if (machine.status === 'fault') return '#ff6b35';
    if (machine.metrics.health < 30) return '#ffaa00';
    return '#00FFB2';
  };

  const orbColor = getOrbColor();
  const loadIntensity = machine.metrics.power / 100;

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.03 }}
    >
      {/* Machine Orb */}
      <motion.div
        className={`
          w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full 
          flex items-center justify-center cursor-pointer
          border-2 relative overflow-hidden
        `}
        style={{
          borderColor: orbColor,
          background: `radial-gradient(circle, ${orbColor}20, transparent)`,
        }}
        animate={{
          boxShadow: [
            `0 0 20px ${orbColor}60`,
            `0 0 ${30 + loadIntensity * 20}px ${orbColor}80`,
            `0 0 20px ${orbColor}60`,
          ],
          scale: isHovered ? 1.1 : isSelected ? 1.05 : 1,
        }}
        transition={{
          boxShadow: {
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut',
          },
          scale: {
            duration: 0.2,
          },
        }}
        onClick={onClick}
        onMouseEnter={() => onHover(machine.id)}
        onMouseLeave={onLeave}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Inner glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${orbColor}40, transparent 70%)`,
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: 'easeInOut',
          }}
        />

        {/* Machine icon */}
        <div className="relative z-10 text-center">
          <div className="text-3xl mb-1">{machineIcons[machine.type]}</div>
          <div className="text-xs text-white font-semibold">
            #{machine.id.slice(-4)}
          </div>
        </div>

        {/* Ghostly smoke trail for high load */}
        {machine.metrics.power > 70 && (
          <motion.div
            className="absolute top-0 left-1/2 w-1 h-full"
            style={{
              background: `linear-gradient(to top, ${orbColor}00, ${orbColor}40)`,
              filter: 'blur(8px)',
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scaleY: [0.8, 1.2, 0.8],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* Alert indicator */}
        {(machine.status === 'offline' || machine.status === 'fault') && (
          <motion.div
            className="absolute top-1 right-1 w-3 h-3 bg-[#ff3366] rounded-full"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
            }}
          />
        )}
      </motion.div>

      {/* Machine name */}
      <motion.div
        className="mt-3 text-center w-full px-2"
        animate={{
          opacity: isHovered || isSelected ? 1 : 0.7,
        }}
      >
        <p className="text-xs text-gray-300 truncate font-medium">
          {machine.name}
        </p>
        <p className="text-[10px] text-gray-500 capitalize mt-0.5">{machine.type}</p>
      </motion.div>

      {/* Health bar */}
      <div className="mt-2 w-full max-w-[100px] h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background:
              machine.metrics.health > 70
                ? '#00FFB2'
                : machine.metrics.health > 30
                ? '#ffaa00'
                : '#ff3366',
          }}
          initial={{ width: 0 }}
          animate={{ width: `${machine.metrics.health}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Health percentage */}
      <motion.p
        className="text-[10px] text-gray-600 mt-1"
        animate={{
          opacity: isHovered || isSelected ? 1 : 0,
        }}
      >
        {Math.round(machine.metrics.health)}%
      </motion.p>

      {/* Hover tooltip */}
      {isHovered && (
        <motion.div
          className="absolute -top-16 left-1/2 transform -translate-x-1/2 
                     bg-black/90 border border-[#00FFB2]/30 rounded-lg p-2 
                     text-xs whitespace-nowrap z-50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[#00FFB2]">Health: {Math.round(machine.metrics.health)}%</p>
          <p className="text-gray-400">Power: {Math.round(machine.metrics.power)} kW</p>
          <p className="text-gray-400">Status: {machine.status}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
