/**
 * Ghost Agent type definitions for Ghost Factory Simulator
 * Requirements: 2.1, 5.1
 */

export type GhostPersonality = 'helpful' | 'mischievous' | 'mysterious';

export type GhostMessageType = 'info' | 'warning' | 'repair' | 'interference';

export type GhostActionType = 'repair' | 'sabotage' | 'monitor' | 'optimize';

export interface GhostAgent {
  id: string;
  name: string;
  personality: GhostPersonality;
  machineId: string;
  active: boolean;
  lastAction: number;
}

export interface GhostMessage {
  id: string;
  ghostId: string;
  ghostName: string;
  content: string;
  timestamp: number;
  type: GhostMessageType;
}

export interface GhostAction {
  type: GhostActionType;
  machineId: string;
  impact: number;
  reason: string;
}
