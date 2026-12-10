/**
 * SimulationControlButtons - Start/Stop buttons for simulation control
 * Requirements: 12.1, 12.2, 12.3, 12.4, 12.5
 */

'use client';

import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { useSimulation } from '@/lib/context/SimulationContext';
import { useSound } from '@/lib/context/SoundContext';

interface SimulationControlButtonsProps {
  className?: string;
}

const SimulationControlButtons: React.FC<SimulationControlButtonsProps> = ({
  className = '',
}) => {
  const { isRunning, isPaused, start, stop, pause, resume } = useSimulation();
  const { playMachineStart, playMachineStop, playAmbient, stopAmbient } = useSound();

  const handleStart = () => {
    playMachineStart();
    playAmbient();
    start();
  };

  const handleStop = () => {
    playMachineStop();
    stopAmbient();
    stop();
  };

  const handlePause = () => {
    stopAmbient();
    pause();
  };

  const handleResume = () => {
    playAmbient();
    resume();
  };

  return (
    <div className={`flex flex-wrap gap-2 md:gap-4 items-center ${className}`}>
      {/* Start Button */}
      <motion.div
        animate={
          isRunning
            ? {
                boxShadow: [
                  '0 0 20px rgba(0, 255, 178, 0.4)',
                  '0 0 30px rgba(0, 255, 178, 0.6)',
                  '0 0 20px rgba(0, 255, 178, 0.4)',
                ],
              }
            : {}
        }
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="rounded-lg"
      >
        <Button
          variant="primary"
          onClick={handleStart}
          disabled={isRunning}
          disableSound
          className="min-w-[100px] md:min-w-[120px] text-sm md:text-base"
        >
          {isRunning ? 'Running' : 'Start'}
        </Button>
      </motion.div>

      {/* Pause/Resume Button */}
      {isRunning && (
        <Button
          variant="secondary"
          onClick={isPaused ? handleResume : handlePause}
          className="min-w-[100px] md:min-w-[120px] text-sm md:text-base"
        >
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
      )}

      {/* Stop Button */}
      <Button
        variant="danger"
        onClick={handleStop}
        disabled={!isRunning && !isPaused}
        disableSound
        className="min-w-[100px] md:min-w-[120px] text-sm md:text-base"
      >
        Stop
      </Button>

      {/* Status Indicator */}
      <div className="flex items-center gap-2 ml-0 md:ml-4">
        <div
          className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${
            isRunning
              ? 'bg-[#00FFB2] shadow-[0_0_10px_rgba(0,255,178,0.5)]'
              : isPaused
              ? 'bg-[#ffaa00] shadow-[0_0_10px_rgba(255,170,0,0.5)]'
              : 'bg-[#666666]'
          }`}
        />
        <span className="text-xs md:text-sm text-[#a0a0a0]">
          {isRunning ? 'Running' : isPaused ? 'Paused' : 'Stopped'}
        </span>
      </div>
    </div>
  );
};

export default SimulationControlButtons;
