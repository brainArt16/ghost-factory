/**
 * EnergyAssistantSimulator - Autonomous energy assistant behavior
 */

import type { Inverter } from '@/types/machine';
import type {
  EnergyAssistant,
  AssistantAction,
  AssistantMessage,
  AssistantPersonality,
  AssistantActionType,
  AssistantMessageType,
} from '@/types/ghost';

export class EnergyAssistantSimulator {
  private agent: EnergyAssistant;

  constructor(agent: EnergyAssistant) {
    this.agent = { ...agent };
  }

  evaluate(inverter: Inverter): AssistantAction | null {
    if (this.shouldRecover(inverter)) {
      return {
        type: 'optimize',
        inverterId: inverter.id,
        impact: 10 + Math.random() * 20,
        reason: 'Inverter health critical — initiating recovery',
      };
    }

    if (this.shouldAlert(inverter)) {
      return {
        type: 'alert',
        inverterId: inverter.id,
        impact: 0,
        reason: 'Fault or thermal condition detected',
      };
    }

    if (this.shouldAct(inverter)) {
      const actionType: AssistantActionType =
        this.agent.personality === 'conservative' ? 'derate' : 'optimize';
      return {
        type: actionType,
        inverterId: inverter.id,
        impact: 5 + Math.random() * 15,
        reason: this.getActionReason(actionType),
      };
    }

    if (Math.random() < 0.2) {
      return {
        type: 'monitor',
        inverterId: inverter.id,
        impact: 0,
        reason: 'Routine plant monitoring',
      };
    }

    return null;
  }

  generateMessage(action: AssistantAction, inverter: Inverter): AssistantMessage {
    return {
      id: this.generateId(),
      assistantId: this.agent.id,
      assistantName: this.agent.name,
      content: this.getPersonalityResponse(action, inverter),
      timestamp: Date.now(),
      type: this.getMessageType(action.type),
    };
  }

  getAgent(): EnergyAssistant {
    return { ...this.agent };
  }

  updateLastAction(): void {
    this.agent.lastAction = Date.now();
  }

  private shouldRecover(inverter: Inverter): boolean {
    return inverter.metrics.health < 30 && inverter.status !== 'offline';
  }

  private shouldAlert(inverter: Inverter): boolean {
    return (
      inverter.status === 'fault' ||
      inverter.metrics.temperature > 85 ||
      inverter.metrics.faultCount > 5
    );
  }

  private shouldAct(inverter: Inverter): boolean {
    const baseChance =
      this.agent.personality === 'proactive'
        ? 0.28
        : this.agent.personality === 'analytical'
          ? 0.18
          : 0.12;

    const healthFactor = inverter.metrics.health / 100;
    const timeSinceLastAction = Date.now() - this.agent.lastAction;
    const cooldownPassed = timeSinceLastAction > 10000;

    return cooldownPassed && Math.random() < baseChance * healthFactor;
  }

  private getPersonalityResponse(action: AssistantAction, inverter: Inverter): string {
    const { personality } = this.agent;
    const { type } = action;
    const health = inverter.metrics.health;
    const power = inverter.metrics.power.toFixed(1);

    if (type === 'optimize') {
      const messages: Record<AssistantPersonality, string[]> = {
        proactive: [
          `Boosting ${inverter.name} — restoring health from ${health.toFixed(1)}%.`,
          `Optimizing MPPT on ${inverter.name}. Output should climb shortly.`,
          `Recovery sequence on ${inverter.name} complete. Live power ${power} kW.`,
        ],
        conservative: [
          `Stabilizing ${inverter.name} within safe operating limits.`,
          `Applied gentle recovery to ${inverter.name} (health ${health.toFixed(1)}%).`,
        ],
        analytical: [
          `${inverter.name}: health ${health.toFixed(1)}% → recovery delta +${action.impact.toFixed(0)}%.`,
          `Efficiency pass on ${inverter.name}; power now ${power} kW.`,
        ],
      };
      return this.randomChoice(messages[personality]);
    }

    if (type === 'alert') {
      const messages: Record<AssistantPersonality, string[]> = {
        proactive: [
          `Alert: ${inverter.name} needs attention — check faults and temperature.`,
          `${inverter.name} is in a fault state. Recommend inspection.`,
        ],
        conservative: [
          `Caution on ${inverter.name}: holding output until conditions improve.`,
          `${inverter.name} thermal/fault threshold exceeded.`,
        ],
        analytical: [
          `${inverter.name}: status=${inverter.status}, temp=${inverter.metrics.temperature.toFixed(1)}°C, faults=${inverter.metrics.faultCount}.`,
        ],
      };
      return this.randomChoice(messages[personality]);
    }

    if (type === 'derate') {
      const messages: Record<AssistantPersonality, string[]> = {
        proactive: [
          `Temporarily derating ${inverter.name} to protect hardware.`,
        ],
        conservative: [
          `Derating ${inverter.name} to preserve lifetime and avoid trip.`,
          `Reduced target on ${inverter.name} until temps normalize.`,
        ],
        analytical: [
          `${inverter.name} derate applied (−${action.impact.toFixed(0)}% stress).`,
        ],
      };
      return this.randomChoice(messages[personality]);
    }

    const monitor: Record<AssistantPersonality, string[]> = {
      proactive: [
        `${inverter.name} online at ${power} kW — looking solid.`,
        `Plant check: ${inverter.name} health ${health.toFixed(1)}%.`,
      ],
      conservative: [
        `Monitoring ${inverter.name}. No aggressive changes.`,
        `${inverter.name} within envelope (${inverter.status}).`,
      ],
      analytical: [
        `${inverter.name}: output ${inverter.metrics.output.toFixed(1)}%, ${power} kW, health ${health.toFixed(1)}%.`,
      ],
    };
    return this.randomChoice(monitor[personality]);
  }

  private getActionReason(type: AssistantActionType): string {
    const reasons: Record<AssistantActionType, string> = {
      optimize: 'Improving generation efficiency',
      alert: 'Fault or thermal alert',
      derate: 'Protective derating',
      monitor: 'Routine check',
    };
    return reasons[type];
  }

  private getMessageType(actionType: AssistantActionType): AssistantMessageType {
    const typeMap: Record<AssistantActionType, AssistantMessageType> = {
      optimize: 'recovery',
      alert: 'alert',
      derate: 'warning',
      monitor: 'info',
    };
    return typeMap[actionType];
  }

  private randomChoice<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }
}

/** @deprecated Use EnergyAssistantSimulator */
export class GhostAgentSimulator extends EnergyAssistantSimulator {
  evaluate(machine: Inverter): AssistantAction | null {
    return super.evaluate(machine);
  }

  generateMessage(action: AssistantAction, machine: Inverter): AssistantMessage {
    return super.generateMessage(action, machine);
  }
}
