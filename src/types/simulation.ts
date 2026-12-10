/**
 * Plant simulation state and configuration for Ghoslar
 */

import type { Inverter, InverterType, MetricHistory } from './machine';
import type { EnergyAssistant, AssistantMessage } from './ghost';

export type SimulationStatus = 'stopped' | 'running' | 'paused';

export interface SimulationState {
  sessionId: string;
  status: SimulationStatus;
  inverters: Map<string, Inverter>;
  assistants: Map<string, EnergyAssistant>;
  messages: AssistantMessage[];
  metricsHistory: Map<string, MetricHistory[]>;
  startTime: number | null;
  elapsedTime: number;
}

export interface PlantConfig {
  initialInverters: number;
  inverterTypes: InverterType[];
  faultRate: number;       // 0-1
  recoveryRate: number;    // 0-1
  updateInterval: number;  // milliseconds
}

/** @deprecated Use PlantConfig */
export type FactoryConfig = PlantConfig;

/** Compatibility accessors for legacy field names */
export type SimulationStateLegacy = SimulationState & {
  machines: Map<string, Inverter>;
  ghostAgents: Map<string, EnergyAssistant>;
};
