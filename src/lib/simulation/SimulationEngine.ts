/**
 * SimulationEngine - Plant / inverter simulation for Ghoslar
 */

import type { SimulationState, PlantConfig } from '@/types/simulation';
import type {
  Inverter,
  InverterType,
  InverterMetrics,
  InverterParameters,
} from '@/types/machine';
import type { EnergyAssistant, AssistantPersonality, AssistantAction } from '@/types/ghost';
import { InverterSimulator } from './MachineSimulator';
import { EnergyAssistantSimulator } from './GhostAgentSimulator';

export class SimulationEngine {
  private config: PlantConfig;
  private state: SimulationState;
  private intervalId: ReturnType<typeof setTimeout> | null = null;
  private updateCallback: (state: SimulationState) => void;

  constructor(config: PlantConfig, updateCallback: (state: SimulationState) => void) {
    this.config = config;
    this.updateCallback = updateCallback;

    this.state = {
      sessionId: this.generateId(),
      status: 'stopped',
      inverters: new Map(),
      assistants: new Map(),
      messages: [],
      metricsHistory: new Map(),
      startTime: null,
      elapsedTime: 0,
    };

    this.initializeInverters();
  }

  start(): void {
    if (this.state.status === 'running') return;

    this.state.status = 'running';
    this.state.startTime = Date.now();

    setTimeout(() => {
      this.tick();
      this.scheduleTick();
    }, 100);

    this.notifyStateUpdate();
  }

  stop(): void {
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }
    this.state.status = 'stopped';
    this.state.startTime = null;
    this.state.elapsedTime = 0;
    this.notifyStateUpdate();
  }

  pause(): void {
    if (this.state.status !== 'running') return;
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }
    this.state.status = 'paused';
    this.notifyStateUpdate();
  }

  resume(): void {
    if (this.state.status !== 'paused') return;
    this.state.status = 'running';
    this.scheduleTick();
    this.notifyStateUpdate();
  }

  addMachine(type: InverterType): Inverter {
    return this.addInverter(type);
  }

  addInverter(type: InverterType): Inverter {
    const inverter = this.createInverter(type);
    const assistant = this.createAssistant(inverter.id);

    inverter.assistantId = assistant.id;
    this.state.inverters.set(inverter.id, inverter);
    this.state.assistants.set(assistant.id, assistant);
    this.state.metricsHistory.set(inverter.id, []);

    this.notifyStateUpdate();
    return inverter;
  }

  removeMachine(id: string): void {
    this.removeInverter(id);
  }

  removeInverter(id: string): void {
    const inverter = this.state.inverters.get(id);
    if (!inverter) return;

    const assistant = Array.from(this.state.assistants.values()).find(
      (a) => a.inverterId === id
    );
    if (assistant) {
      this.state.assistants.delete(assistant.id);
    }

    this.state.inverters.delete(id);
    this.state.metricsHistory.delete(id);
    this.notifyStateUpdate();
  }

  updateMachineParameters(id: string, params: Partial<InverterParameters>): void {
    this.updateInverterParameters(id, params);
  }

  updateInverterParameters(id: string, params: Partial<InverterParameters>): void {
    const inverter = this.state.inverters.get(id);
    if (!inverter) return;

    inverter.parameters = { ...inverter.parameters, ...params };
    inverter.updatedAt = Date.now();
    this.state.inverters.set(id, inverter);
    this.notifyStateUpdate();
  }

  getState(): SimulationState {
    return this.state;
  }

  restoreState(savedState: SimulationState): void {
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }

    // Migrate legacy persisted shapes if needed
    const inverters =
      savedState.inverters ??
      (savedState as unknown as { machines?: Map<string, Inverter> }).machines ??
      new Map();
    const legacy = savedState as unknown as {
      machines?: Map<string, Inverter>;
      ghostAgents?: Map<string, EnergyAssistant>;
    };
    const assistants =
      savedState.assistants ?? legacy.ghostAgents ?? new Map();

    this.state = {
      ...savedState,
      inverters,
      assistants,
      status: 'stopped',
      startTime: null,
    };

    this.notifyStateUpdate();
  }

  private initializeInverters(): void {
    const { initialInverters, inverterTypes } = this.config;
    for (let i = 0; i < initialInverters; i++) {
      const type = inverterTypes[i % inverterTypes.length];
      this.addInverter(type);
    }
  }

  private scheduleTick(): void {
    if (this.state.status !== 'running') return;
    const interval = Math.floor(Math.random() * 7000) + 3000;
    this.intervalId = setTimeout(() => {
      this.tick();
      this.scheduleTick();
    }, interval);
  }

  private tick(): void {
    if (this.state.status !== 'running') return;

    const tickStartTime = performance.now();
    if (this.state.startTime) {
      this.state.elapsedTime = Date.now() - this.state.startTime;
    }

    this.updateInverters();
    this.runAssistants();

    const tickDuration = performance.now() - tickStartTime;
    if (tickDuration > 16) {
      console.warn(`Simulation tick took ${tickDuration.toFixed(2)}ms (target: <16ms)`);
    }

    this.notifyStateUpdate();
  }

  private updateInverters(): void {
    const deltaTime = 5000;

    this.state.inverters.forEach((inverter, id) => {
      if (inverter.status === 'offline') return;

      const simulator = new InverterSimulator(inverter);
      const updated = simulator.update(deltaTime);
      this.state.inverters.set(id, updated);
      this.updateMetricsHistory(id, updated);
    });
  }

  private runAssistants(): void {
    this.state.assistants.forEach((agent) => {
      const inverter = this.state.inverters.get(agent.inverterId);
      if (!inverter) return;

      const sim = new EnergyAssistantSimulator(agent);
      const action = sim.evaluate(inverter);
      if (!action) return;

      this.applyAssistantAction(action);
      const message = sim.generateMessage(action, inverter);
      this.state.messages.push(message);
      if (this.state.messages.length > 50) {
        this.state.messages = this.state.messages.slice(-50);
      }

      sim.updateLastAction();
      this.state.assistants.set(agent.id, sim.getAgent());
    });
  }

  private applyAssistantAction(action: AssistantAction): void {
    const inverter = this.state.inverters.get(action.inverterId);
    if (!inverter) return;

    const simulator = new InverterSimulator(inverter);

    switch (action.type) {
      case 'optimize':
        simulator.applyRepair(action.impact);
        break;
      case 'derate':
        simulator.applyDamage(action.impact * 0.35);
        {
          const current = simulator.getInverter();
          current.parameters.targetOutput = Math.max(
            20,
            current.parameters.targetOutput - action.impact * 0.5
          );
          this.state.inverters.set(action.inverterId, current);
          return;
        }
      case 'alert':
      case 'monitor':
        break;
    }

    this.state.inverters.set(action.inverterId, simulator.getInverter());
  }

  private updateMetricsHistory(inverterId: string, inverter: Inverter): void {
    const history = this.state.metricsHistory.get(inverterId) || [];
    history.push({
      timestamp: Date.now(),
      output: inverter.metrics.output,
      temperature: inverter.metrics.temperature,
      faultCount: inverter.metrics.faultCount,
    });
    if (history.length > 12) history.shift();
    this.state.metricsHistory.set(inverterId, history);
  }

  private createInverter(type: InverterType): Inverter {
    return {
      id: this.generateId(),
      name: this.generateInverterName(type),
      type,
      status: 'online',
      metrics: this.getInitialMetrics(type),
      parameters: this.getInitialParameters(type),
      assistantId: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  private createAssistant(inverterId: string): EnergyAssistant {
    const personalities: AssistantPersonality[] = [
      'proactive',
      'conservative',
      'analytical',
    ];
    const personality = personalities[Math.floor(Math.random() * personalities.length)];
    const id = this.generateId();

    return {
      id,
      name: this.generateAssistantName(personality),
      personality,
      inverterId,
      active: true,
      lastAction: Date.now(),
    };
  }

  private getInitialMetrics(type: InverterType): InverterMetrics {
    const base = {
      output: 40 + Math.random() * 40,
      power: 5 + Math.random() * 15,
      temperature: 28 + Math.random() * 12,
      health: 80 + Math.random() * 20,
      faultCount: 0,
    };

    switch (type) {
      case 'string':
        return { ...base, power: 8 + Math.random() * 12, output: 50 + Math.random() * 35 };
      case 'hybrid':
        return { ...base, power: 10 + Math.random() * 20, output: 45 + Math.random() * 40 };
      case 'storage':
        return { ...base, power: 3 + Math.random() * 8, output: 20 + Math.random() * 30 };
      default:
        return base;
    }
  }

  private getInitialParameters(type: InverterType): InverterParameters {
    const capacity = type === 'string' ? 15 : type === 'hybrid' ? 20 : 10;
    return {
      targetOutput: 85,
      targetPower: capacity * 0.8,
      pvCapacity: capacity,
      mode: 'Auto',
    };
  }

  private generateInverterName(type: InverterType): string {
    const prefixes = {
      string: ['Solar', 'Array', 'Roof', 'Field'],
      hybrid: ['Hybrid', 'Flex', 'Duo', 'Core'],
      storage: ['Store', 'Bank', 'Cell', 'Reserve'],
    };
    const prefix = prefixes[type][Math.floor(Math.random() * prefixes[type].length)];
    const number = Math.floor(Math.random() * 100);
    const label = type === 'string' ? 'String' : type.charAt(0).toUpperCase() + type.slice(1);
    return `${prefix} ${label} ${number}`;
  }

  private generateAssistantName(personality: AssistantPersonality): string {
    const names = {
      proactive: ['Aurora', 'Solace', 'Volt', 'Spark'],
      conservative: ['Anchor', 'Shield', 'Steady', 'Guard'],
      analytical: ['Prism', 'Metric', 'Lens', 'Sigma'],
    };
    const list = names[personality];
    return list[Math.floor(Math.random() * list.length)];
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
  }

  private notifyStateUpdate(): void {
    this.updateCallback({ ...this.state });
  }
}
