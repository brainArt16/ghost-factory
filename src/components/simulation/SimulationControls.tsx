/**
 * SimulationControls - Component for adjusting inverter parameters
 */

'use client';

import { useState, useEffect } from 'react';
import Slider from '@/components/ui/Slider';
import { RiAlertLine } from '@/components/ui/icons';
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
  const [output, setOutput] = useState(initialParameters.targetOutput);
  const [power, setPower] = useState(initialParameters.targetPower);
  const [pvCapacity, setPvCapacity] = useState(initialParameters.pvCapacity);
  const [mode, setMode] = useState<MachineMode>(initialParameters.mode);

  const [outputError, setOutputError] = useState<string>('');
  const [powerError, setPowerError] = useState<string>('');
  const [pvCapacityError, setPvCapacityError] = useState<string>('');

  useEffect(() => {
    setOutput(initialParameters.targetOutput);
    setPower(initialParameters.targetPower);
    setPvCapacity(initialParameters.pvCapacity);
    setMode(initialParameters.mode);
    setOutputError('');
    setPowerError('');
    setPvCapacityError('');
  }, [initialParameters, machineId]);

  const validateOutput = (value: number): boolean => {
    if (isNaN(value)) {
      setOutputError('Output must be a valid number');
      return false;
    }
    if (value < 0 || value > 100) {
      setOutputError('Output must be between 0 and 100');
      return false;
    }
    setOutputError('');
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

  const validatePvCapacity = (value: number): boolean => {
    if (isNaN(value)) {
      setPvCapacityError('PV capacity must be a valid number');
      return false;
    }
    if (value < 0) {
      setPvCapacityError('PV capacity must be a positive number');
      return false;
    }
    if (value > 1000) {
      setPvCapacityError('PV capacity cannot exceed 1000 kWp');
      return false;
    }
    setPvCapacityError('');
    return true;
  };

  const handleOutputChange = (value: number) => {
    setOutput(value);
    if (validateOutput(value)) {
      onUpdate({ targetOutput: value });
    }
  };

  const handlePowerChange = (value: number) => {
    setPower(value);
    if (validatePower(value)) {
      onUpdate({ targetPower: value });
    }
  };

  const handlePvCapacityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);

    if (e.target.value === '') {
      setPvCapacity(0);
      setPvCapacityError('');
      return;
    }

    setPvCapacity(value);
    if (validatePvCapacity(value)) {
      onUpdate({ pvCapacity: value });
    }
  };

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMode = e.target.value as MachineMode;
    setMode(newMode);
    onUpdate({ mode: newMode });
  };

  return (
    <div className={`bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 ${className}`}>
      <h3 className="text-lg font-semibold text-white mb-6">Plant Controls</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <Slider
              label="Output"
              value={output}
              onChange={handleOutputChange}
              min={0}
              max={100}
              step={1}
              unit="%"
            />
            {outputError && (
              <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                <RiAlertLine size={14} className="shrink-0" aria-hidden />
                {outputError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">PV Capacity</label>
            <div className="relative">
              <input
                type="number"
                value={pvCapacity}
                onChange={handlePvCapacityChange}
                min={0}
                max={1000}
                step={1}
                className={`w-full px-4 py-2 bg-[#2a2a2a] border rounded-lg text-white font-mono focus:outline-none transition-colors ${
                  pvCapacityError
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#3a3a3a] focus:border-[#00ff88]'
                }`}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#666666]">
                kWp
              </span>
            </div>
            {pvCapacityError && (
              <p className="text-xs text-red-500 flex items-center gap-1">
                <RiAlertLine size={14} className="shrink-0" aria-hidden />
                {pvCapacityError}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-white">Mode</label>
            <select
              value={mode}
              onChange={handleModeChange}
              className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg text-white focus:outline-none focus:border-[#00ff88] transition-colors cursor-pointer"
            >
              <option value="Auto">Auto</option>
              <option value="Manual">Manual</option>
              <option value="Assist">Assist</option>
            </select>
          </div>
        </div>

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
              <RiAlertLine size={14} className="shrink-0" aria-hidden />
              {powerError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SimulationControls;