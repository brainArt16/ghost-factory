/**
 * GhostAgentSimulator - Implements autonomous ghost agent behavior
 * Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 5.3, 6.4
 */

import type { Machine } from '@/types/machine';
import type { 
  GhostAgent, 
  GhostAction, 
  GhostMessage, 
  GhostPersonality,
  GhostActionType,
  GhostMessageType
} from '@/types/ghost';

export class GhostAgentSimulator {
  private agent: GhostAgent;

  constructor(agent: GhostAgent) {
    this.agent = { ...agent };
  }

  /**
   * Evaluate machine state and decide on action
   * Requirements: 2.1, 2.2, 2.4 - Monitor health and trigger repairs
   * @param machine The machine to evaluate
   * @returns Ghost action or null if no action needed
   */
  evaluate(machine: Machine): GhostAction | null {
    const { metrics } = machine;

    // Check if repair is needed (health < 30%)
    if (this.shouldRepair(machine)) {
      return {
        type: 'repair',
        machineId: machine.id,
        impact: 10 + Math.random() * 20, // 10-30% repair
        reason: 'Machine health critical',
      };
    }

    // Check if ghost should interfere (personality-driven)
    if (this.shouldInterfere(machine)) {
      const interferenceType = this.agent.personality === 'mischievous' ? 'sabotage' : 'optimize';
      return {
        type: interferenceType,
        machineId: machine.id,
        impact: 5 + Math.random() * 15, // 5-20% impact
        reason: this.getInterferenceReason(interferenceType),
      };
    }

    // Monitor mode - no action
    if (Math.random() < 0.2) {
      return {
        type: 'monitor',
        machineId: machine.id,
        impact: 0,
        reason: 'Routine monitoring',
      };
    }

    return null;
  }

  /**
   * Generate a message based on action and machine state
   * Requirements: 2.3, 5.3 - Personality-driven message generation
   * @param action The action being taken
   * @param machine The machine being acted upon
   * @returns Ghost message
   */
  generateMessage(action: GhostAction, machine: Machine): GhostMessage {
    const content = this.getPersonalityResponse(action, machine);
    const messageType = this.getMessageType(action.type);

    return {
      id: this.generateId(),
      ghostId: this.agent.id,
      ghostName: this.agent.name,
      content,
      timestamp: Date.now(),
      type: messageType,
    };
  }

  /**
   * Get current agent state
   */
  getAgent(): GhostAgent {
    return { ...this.agent };
  }

  /**
   * Update agent's last action timestamp
   */
  updateLastAction(): void {
    this.agent.lastAction = Date.now();
  }

  /**
   * Check if machine needs repair
   * Requirements: 2.2 - Health below 30% threshold
   */
  private shouldRepair(machine: Machine): boolean {
    return machine.metrics.health < 30 && machine.status !== 'failed';
  }

  /**
   * Check if ghost should interfere with machine
   * Requirements: 6.4 - Ghost interference events
   */
  private shouldInterfere(machine: Machine): boolean {
    // Mischievous ghosts interfere more often
    const baseChance = this.agent.personality === 'mischievous' ? 0.3 : 0.15;
    
    // Higher chance if machine is healthy (more fun to mess with)
    const healthFactor = machine.metrics.health / 100;
    
    // Cooldown - don't interfere too frequently
    const timeSinceLastAction = Date.now() - this.agent.lastAction;
    const cooldownPassed = timeSinceLastAction > 10000; // 10 seconds
    
    return cooldownPassed && Math.random() < baseChance * healthFactor;
  }

  /**
   * Get personality-driven response message
   * Requirements: 2.3 - Personality-driven language
   */
  private getPersonalityResponse(action: GhostAction, machine: Machine): string {
    const { personality } = this.agent;
    const { type } = action;
    const health = machine.metrics.health;

    // Repair messages
    if (type === 'repair') {
      const repairMessages = {
        helpful: [
          `Don't worry! I'm fixing ${machine.name}. Health was at ${health.toFixed(1)}%.`,
          `Repairing ${machine.name} now. This should help!`,
          `I've got this! Restoring ${machine.name}'s health.`,
        ],
        mischievous: [
          `Fine, fine... I'll fix ${machine.name}. But only because I broke it first! 😈`,
          `Oops, maybe I went too far. Repairing ${machine.name}...`,
          `I suppose I should fix this mess at ${machine.name}...`,
        ],
        mysterious: [
          `The spirits guide my hand... ${machine.name} shall be restored.`,
          `Ancient energies flow through ${machine.name}... healing begins.`,
          `I sense ${machine.name}'s pain... repair commencing.`,
        ],
      };
      return this.randomChoice(repairMessages[personality]);
    }

    // Sabotage messages
    if (type === 'sabotage') {
      const sabotageMessages = {
        helpful: [
          `Testing ${machine.name}'s resilience... for science!`,
          `Running a stress test on ${machine.name}.`,
        ],
        mischievous: [
          `Hehe... let's see what happens if I tweak ${machine.name} a bit! 👻`,
          `Time for some fun with ${machine.name}!`,
          `Ooh, what does this button do on ${machine.name}?`,
        ],
        mysterious: [
          `The darkness calls... ${machine.name} feels my presence.`,
          `Chaos stirs within ${machine.name}...`,
        ],
      };
      return this.randomChoice(sabotageMessages[personality]);
    }

    // Optimize messages
    if (type === 'optimize') {
      const optimizeMessages = {
        helpful: [
          `Optimizing ${machine.name} for better performance!`,
          `I've made some improvements to ${machine.name}.`,
          `${machine.name} should run more efficiently now.`,
        ],
        mischievous: [
          `Made ${machine.name} a bit more... interesting!`,
          `Tweaked ${machine.name}. You're welcome! 😏`,
        ],
        mysterious: [
          `The ethereal energies align... ${machine.name} is enhanced.`,
          `I have bestowed my blessing upon ${machine.name}.`,
        ],
      };
      return this.randomChoice(optimizeMessages[personality]);
    }

    // Monitor messages
    const monitorMessages = {
      helpful: [
        `${machine.name} is running at ${health.toFixed(1)}% health. Looking good!`,
        `Checking on ${machine.name}... all systems nominal.`,
        `${machine.name} status: ${machine.status}. I'm keeping watch.`,
      ],
      mischievous: [
        `Just floating by ${machine.name}... nothing suspicious here! 👀`,
        `Hmm, ${machine.name} looks interesting today...`,
        `Watching ${machine.name}... planning my next move!`,
      ],
      mysterious: [
        `I observe ${machine.name} from the shadows...`,
        `The spirits whisper of ${machine.name}'s fate...`,
        `${machine.name}'s aura reveals much...`,
      ],
    };
    return this.randomChoice(monitorMessages[personality]);
  }

  /**
   * Get interference reason based on action type
   */
  private getInterferenceReason(type: GhostActionType): string {
    const reasons = {
      sabotage: 'Feeling mischievous',
      optimize: 'Improving efficiency',
      repair: 'Emergency repair',
      monitor: 'Routine check',
    };
    return reasons[type] || 'Unknown reason';
  }

  /**
   * Get message type based on action type
   */
  private getMessageType(actionType: GhostActionType): GhostMessageType {
    const typeMap: Record<GhostActionType, GhostMessageType> = {
      repair: 'repair',
      sabotage: 'interference',
      optimize: 'info',
      monitor: 'info',
    };
    return typeMap[actionType] || 'info';
  }

  /**
   * Get random choice from array
   */
  private randomChoice<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
