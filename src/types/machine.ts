/**
 * Machine type definitions for Ghost Factory Simulator
 * Requirements: 1.1, 4.1, 6.1
 */

export type MachineType = 'motor' | 'conveyor' | 'lamp';

export type MachineStatus = 'running' | 'idle' | 'error' | 'failed';

export type MachineMode = 'Auto' | 'Manual' | 'AI Assist';

export interface MachineMetrics {
  speed: number;        // 0-100 (RPM or %)
  power: number;        // kW
  temperature: number;  // Celsius
  health: number;       // 0-100%
  errorCount: number;
}

export interface MachineParameters {
  targetSpeed: number;  // 0-100%
  targetPower: number;  // kW
  load: number;         // kg
  mode: MachineMode;
}

export interface MetricHistory {
  timestamp: number;
  speed: number;
  temperature: number;
  errorCount: number;
}

export interface Machine {
  id: string;
  name: string;
  type: MachineType;
  status: MachineStatus;
  metrics: MachineMetrics;
  parameters: MachineParameters;
  ghostAgentId: string;
  createdAt: number;
  updatedAt: number;
}
