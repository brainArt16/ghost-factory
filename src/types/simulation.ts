/**
 * Simulation state and configuration type definitions for Ghost Factory Simulator
 * Requirements: 3.2, 6.1
 */

import type { Machine, MachineType, MetricHistory } from './machine';
import type { GhostAgent, GhostMessage } from './ghost';

export type SimulationStatus = 'stopped' | 'running' | 'paused';

export interface SimulationState {
  sessionId: string;
  status: SimulationStatus;
  machines: Map<string, Machine>;
  ghostAgents: Map<string, GhostAgent>;
  messages: GhostMessage[];
  metricsHistory: Map<string, MetricHistory[]>;
  startTime: number | null;
  elapsedTime: number;
}

export interface FactoryConfig {
  initialMachines: number;
  machineTypes: MachineType[];
  failureRate: number;      // 0-1
  repairRate: number;        // 0-1
  updateInterval: number;    // milliseconds
}
