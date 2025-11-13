/**
 * MachineList Component
 * Requirements: 1.1, 7.2
 * 
 * Renders all machines in a grid layout
 * - Maps over machines array and renders MachineCard for each
 * - Handles machine selection and passes to parent
 */

'use client';

import { memo, useMemo } from 'react';
import { Machine } from '@/types/machine';
import MachineCard from './MachineCard';
import { motion } from 'framer-motion';

interface MachineListProps {
  machines: Machine[];
  selectedMachineId: string | null;
  onSelectMachine: (id: string) => void;
}

function MachineList({ machines, selectedMachineId, onSelectMachine }: MachineListProps) {
  // Memoize animation variants
  const containerVariants = useMemo(() => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  }), []);
  if (machines.length === 0) {
    return (
      <motion.div
        className="flex items-center justify-center h-64 text-gray-400"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p>No machines available. Start the simulation to initialize machines.</p>
      </motion.div>
    );
  }

  // Reorder machines to put selected one first
  const orderedMachines = useMemo(() => {
    if (!selectedMachineId) return machines;
    
    const selectedIndex = machines.findIndex(m => m.id === selectedMachineId);
    if (selectedIndex === -1) return machines;
    
    // Move selected to first position
    const reordered = [...machines];
    const [selected] = reordered.splice(selectedIndex, 1);
    reordered.unshift(selected);
    
    return reordered;
  }, [machines, selectedMachineId]);

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{
        perspective: 1200,
        perspectiveOrigin: 'center center',
      }}
    >
      {orderedMachines.map((machine) => (
        <motion.div
          key={machine.id}
          layout
          transition={{
            layout: {
              type: 'spring',
              stiffness: 350,
              damping: 30,
            },
          }}
        >
          <MachineCard
            machine={machine}
            onClick={onSelectMachine}
            isSelected={selectedMachineId === machine.id}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}

// Memoize component to prevent unnecessary re-renders
export default memo(MachineList);
