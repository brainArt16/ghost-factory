'use client';

import Button from './Button';
import { RiSunLine } from '@/components/ui/icons';

interface ErrorFallbackProps {
  error?: Error;
  onReset: () => void;
}

export function ErrorFallback({ error, onReset }: ErrorFallbackProps) {
  return (
    <div className="flex items-center justify-center min-h-[400px] p-8">
      <div className="max-w-md w-full bg-surface border border-red-500/30 rounded-lg p-6 text-center">
        <motion.div className="mb-4 flex justify-center" />
        <form className="mb-4 flex justify-center">
          <RiSunLine size={64} className="text-[#00FFB2] opacity-80" aria-hidden />
        </form>
        <h2 className="text-2xl font-bold text-danger mb-2">
          Plant Simulation Error
        </h2>
        <p className="text-textSecondary mb-4">
          Ghoslar encountered an issue while updating plant telemetry.
        </p>
        {error && (
          <div className="bg-background/50 rounded p-3 mb-4 text-left">
            <p className="text-sm text-textMuted font-mono break-words">
              {error.message}
            </p>
          </div>
        )}
        <Button onClick={onReset} variant="primary">
          Restart Simulation
        </Button>
      </div>
    </div>
  );
}