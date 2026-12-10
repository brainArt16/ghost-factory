/**
 * DataSyncIndicator - Shows connection status to Ghost Brain
 */

'use client';

import { motion } from 'framer-motion';
import { RiBrainLine } from '@/components/ui/icons';

interface DataSyncIndicatorProps {
  isRunning: boolean;
}

export function DataSyncIndicator({ isRunning }: DataSyncIndicatorProps) {
  return (
    <motion.div
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 
                 flex items-center gap-3 px-6 py-3 
                 bg-black/70 backdrop-blur-md border border-[#00FFB2]/30 rounded-full
                 shadow-lg z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      {/* Brain Icon */}
      <motion.div
        animate={{
          scale: isRunning ? [1, 1.1, 1] : 1,
        }}
        transition={{
          repeat: isRunning ? Infinity : 0,
          duration: 2,
          ease: 'easeInOut',
        }}
        className="flex"
      >
        <RiBrainLine size={20} className="shrink-0 text-[#5CE1E6]" aria-hidden />
      </motion.div>

      {/* Status Text */}
      <div className="text-sm">
        <motion.span
          className="text-gray-400"
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Synced with
        </motion.span>{' '}
        <motion.span
          className="font-semibold"
          style={{
            color: isRunning ? '#5CE1E6' : '#666666',
          }}
          animate={{
            opacity: isRunning ? [0.7, 1, 0.7] : 1,
          }}
          transition={{
            repeat: isRunning ? Infinity : 0,
            duration: 2,
          }}
        >
          Ghost Brain v3.1
        </motion.span>
      </div>

      {/* Separator */}
      <div className="w-px h-4 bg-gray-600" />

      {/* Data Stream Status */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-400">Data Stream:</span>
        <motion.span
          className="font-semibold flex items-center gap-1.5"
          style={{
            color: isRunning ? '#00FFB2' : '#666666',
          }}
        >
          {isRunning ? 'LIVE' : 'PAUSED'}
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: isRunning ? '#00FFB2' : '#666666',
            }}
            animate={{
              scale: isRunning ? [1, 1.3, 1] : 1,
              opacity: isRunning ? [0.5, 1, 0.5] : 0.5,
            }}
            transition={{
              repeat: isRunning ? Infinity : 0,
              duration: 1.5,
            }}
          />
        </motion.span>
      </div>
    </motion.div>
  );
}
