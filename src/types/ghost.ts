/**
 * Energy Assistant type definitions for Ghoslar
 */

export type AssistantPersonality = 'proactive' | 'conservative' | 'analytical';

export type AssistantMessageType = 'info' | 'warning' | 'recovery' | 'alert';

export type AssistantActionType = 'optimize' | 'alert' | 'derate' | 'monitor';

export interface EnergyAssistant {
  id: string;
  name: string;
  personality: AssistantPersonality;
  inverterId: string;
  active: boolean;
  lastAction: number;
}

export interface AssistantMessage {
  id: string;
  assistantId: string;
  assistantName: string;
  content: string;
  timestamp: number;
  type: AssistantMessageType;
}

export interface AssistantAction {
  type: AssistantActionType;
  inverterId: string;
  impact: number;
  reason: string;
}

/** @deprecated Use AssistantPersonality */
export type GhostPersonality = AssistantPersonality;
/** @deprecated Use AssistantMessageType */
export type GhostMessageType = AssistantMessageType;
/** @deprecated Use AssistantActionType */
export type GhostActionType = AssistantActionType;
/** @deprecated Use EnergyAssistant */
export type GhostAgent = EnergyAssistant;
/** @deprecated Use AssistantMessage */
export type GhostMessage = AssistantMessage;
/** @deprecated Use AssistantAction */
export type GhostAction = AssistantAction;
