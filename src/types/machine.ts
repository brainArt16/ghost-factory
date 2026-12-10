/**
 * Inverter type definitions for Ghoslar
 */

export type InverterType = 'string' | 'hybrid' | 'storage';

export type InverterStatus = 'online' | 'idle' | 'fault' | 'offline';

export type InverterMode = 'Auto' | 'Manual' | 'Assist';

export interface InverterMetrics {
  output: number;       // 0-100% AC output
  power: number;        // kW live power
  temperature: number;  // Celsius
  health: number;       // 0-100%
  faultCount: number;
}

export interface InverterParameters {
  targetOutput: number; // 0-100%
  targetPower: number;  // kW
  pvCapacity: number;   // kWp
  mode: InverterMode;
}

export interface MetricHistory {
  timestamp: number;
  output: number;
  temperature: number;
  faultCount: number;
}

export interface Inverter {
  id: string;
  name: string;
  type: InverterType;
  status: InverterStatus;
  metrics: InverterMetrics;
  parameters: InverterParameters;
  assistantId: string;
  createdAt: number;
  updatedAt: number;
}

/** @deprecated Use InverterType */
export type MachineType = InverterType;
/** @deprecated Use InverterStatus */
export type MachineStatus = InverterStatus;
/** @deprecated Use InverterMode */
export type MachineMode = InverterMode;
/** @deprecated Use InverterMetrics */
export type MachineMetrics = InverterMetrics;
/** @deprecated Use InverterParameters */
export type MachineParameters = InverterParameters;
/** @deprecated Use Inverter */
export type Machine = Inverter;
