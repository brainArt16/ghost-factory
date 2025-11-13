/**
 * SimulationControls - Component for adjusting machine parameters
 * Requirements: 11.1, 11.2, 11.3, 11.4, 11.5
 */

'use client';

import { useState, useEffect } from 'react';
import Slider from '@/components/ui/Slider';
import Dial from '@/components/ui/Dial';
import type { MachineParameters, MachineMode } from '@/types/machine';

interface SimulationControlsProps {
  machineId: string;
  initialParameters: MachineParameters;
  onUpdate: (params: Partial<MachineParameters>) => void;
  className?: string;
}

const SimulationControls: React.FC<SimulationControlsProps> = ({
  machineId,
  initialParameters,
  onUpdate,
  className = '',
}) => {
  const [speed, setSpeed] = useState(initialParameters.targetSpeed);
  const [power, setPower] = useState(initialParameters.targetPower);
  const [load, setLoad] = useState(initialParameters.load);
  const [mode, setMode] = useState<MachineMode>(initialParameters.mode);
  
  // Validation error states
  const [speedError, setSpeedError] = useState<string>('');
  const [powerError, setPowerError] = useState<string>('');
  const [loadError, setLoadError] = useState<string>('');

  // Update local state when initialParameters change
  useEffect(() => {
    setSpeed(initialParameters.targetSpeed);
    setPower(initialParameters.targetPower);
    setLoad(initialParameters.load);
    setMode(initialParameters.mode);
    // Clear errors when parameters reset
    setSpeedError('');
    setPowerError('');
    setLoadError('');
  }, [initialParameters, machineId]);

  // Validation functions
  const validateSpeed = (value: number): boolean => {
    if (isNaN(value)) {
      setSpeedError('Speed must be a valid number');
      return false;
    }
    if (value < 0 || value > 100) {
      setSpeedError('Speed must be between 0 and 100');
      return false;
    }
    setSpeedError('');
    return true;
  };

  const validatePower = (value: number): boolean => {
    if (isNaN(value)) {
      setPowerError('Power must be a valid number');
      return false;
    }
    if (value < 0) {
      setPowerError('Power must be a positive number');
      return false;
    }
    setPowerError('');
    return true;
  };

  const validateLoad = (value: number): boolean => {
    if (isNaN(value)) {
      setLoadError('Load must be a valid number');
      return false;
    }
    if (value < 0) {
      setLoadError('Load must be a positive number');
      return false;
    }
    if (value > 1000) {
      setLoadError('Load cannot exceed 1000 kg');
      return false;
    }
    setLoadError('');
    return true;
  };

  const handleSpeedChange = (value: number) => {
    setSpeed(value);
    if (validateSpeed(value)) {
      onUpdate({ targetSpeed: value });
    }
  };

  const handlePowerChange = (value: number) => {
    setPower(value);
    if (validatePower(value)) {
      onUpdate({ targetPower: value });
    }
  };

  const handleLoadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    
    // Allow empty input for user convenience
    if (e.target.value === '') {
      setLoad(0);
      setLoadError('');
      return;
    }
    
    setLoad(value);
    if (validateLoad(value)) {
      onUpdate({ load: value });
    }
  };

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMode = e.target.value as MachineMode;
    setMode(newMode);
    onUpdate({ mode: newMode });
  };

  return (
    <div className={`bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-white mb-6">Simulation Controls</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left column: Slider and inputs */}
        <div className="space-y-6">
          {/* Speed Slider */}
          <div>
            <Slider
              label="Speed"
              value={speed}
              onChange={handleSpeedChange}
              min={0}
              max={100}
              step={1}
              unit="%"
            />
            {speedError && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <span>⚠️</span>
                {speedError}
              </p>
            )}
          </div>

          {/* Load Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Load</label>
            <div className="relative">
              <input
                type="number"
                value={load}
                onChange={handleLoadChange}
                min={0}
                max={1000}
                step={10}
                className={`w-full px-4 py-2 bg-[#2a2a2a] border rounded-lg text-white font-mono focus:outline-none transition-colors ${
                  loadError 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-[#3a3a3a] focus:border-[#00ff88]'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#666666]">
                kg
              </span>
            </div>
            {loadError && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <span>⚠️</span>
                {loadError}
              </p>
            )}
          </div>

          {/* Mode Dropdown */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Mode</label>
            <select
              value={mode}
              onChange={handleModeChange}
              className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg text-white focus:outline-none focus:border-[#00ff88] transition-colors cursor-pointer"
            >
              <option value="Auto">Auto</option>
              <option value="Manual">Manual</option>
              <option value="AI Assist">AI Assist</option>
            </select>
          </div>
        </div>

        {/* Right column: Power Dial */}
        <div className="flex flex-col items-center justify-center gap-2">
          <Dial
            label="Power"
            value={power}
            onChange={handlePowerChange}
            min={0}
            max={100}
            step={0.5}
            unit="kW"
            size={140}
          />
          {powerError && (
            <p className="text-xs text-red-500 flex items-center gap-1">
              <span>⚠️</span>
              {powerError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimulationControls;
