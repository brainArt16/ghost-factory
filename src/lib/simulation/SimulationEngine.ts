/**
 * SimulationEngine - Core simulation engine for Ghost Factory Simulator
 * Requirements: 3.2, 3.3, 3.4, 6.1
 */

import type { 
  SimulationState, 
  FactoryConfig 
} from '@/types/simulation';
import type { 
  Machine, 
  MachineType, 
  MachineMetrics,
  MachineParameters 
} from '@/types/machine';
import type { GhostAgent, GhostPersonality } from '@/types/ghost';
import { MachineSimulator } from './MachineSimulator';
import { GhostAgentSimulator } from './GhostAgentSimulator';

export class SimulationEngine {
  private config: FactoryConfig;
  private state: SimulationState;
  private intervalId: NodeJS.Timeout | null = null;
  private updateCallback: (state: SimulationState) => void;

  constructor(
    config: FactoryConfig,
    updateCallback: (state: SimulationState) => void
  ) {
    this.config = config;
    this.updateCallback = updateCallback;
    
    // Initialize state
    this.state = {
      sessionId: this.generateId(),
      status: 'stopped',
      machines: new Map(),
      ghostAgents: new Map(),
      messages: [],
      metricsHistory: new Map(),
      startTime: null,
      elapsedTime: 0,
    };

    // Initialize machines based on config
    this.initializeMachines();
  }

  /**
   * Start the simulation
   */
  start(): void {
    if (this.state.status === 'running') {
      return;
    }

    this.state.status = 'running';
    this.state.startTime = Date.now();

    // Execute first tick immediately to meet 1 second requirement
    // Then schedule subsequent ticks with random intervals
    setTimeout(() => {
      this.tick();
      this.scheduleTick();
    }, 100); // Start within 100ms
    
    this.notifyStateUpdate();
  }

  /**
   * Stop the simulation
   */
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

  /**
   * Pause the simulation
   */
  pause(): void {
    if (this.state.status !== 'running') {
      return;
    }

    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }

    this.state.status = 'paused';
    
    this.notifyStateUpdate();
  }

  /**
   * Resume the simulation
   */
  resume(): void {
    if (this.state.status !== 'paused') {
      return;
    }

    this.state.status = 'running';
    this.scheduleTick();
    
    this.notifyStateUpdate();
  }

  /**
   * Add a new machine to the simulation
   */
  addMachine(type: MachineType): Machine {
    const machine = this.createMachine(type);
    const ghostAgent = this.createGhostAgent(machine.id);

    this.state.machines.set(machine.id, machine);
    this.state.ghostAgents.set(ghostAgent.id, ghostAgent);
    this.state.metricsHistory.set(machine.id, []);

    this.notifyStateUpdate();
    
    return machine;
  }

  /**
   * Remove a machine from the simulation
   */
  removeMachine(id: string): void {
    const machine = this.state.machines.get(id);
    if (!machine) {
      return;
    }

    // Remove associated ghost agent
    const ghostAgent = Array.from(this.state.ghostAgents.values()).find(
      (agent) => agent.machineId === id
    );
    if (ghostAgent) {
      this.state.ghostAgents.delete(ghostAgent.id);
    }

    this.state.machines.delete(id);
    this.state.metricsHistory.delete(id);

    this.notifyStateUpdate();
  }

  /**
   * Update machine parameters
   */
  updateMachineParameters(
    id: string,
    params: Partial<MachineParameters>
  ): void {
    const machine = this.state.machines.get(id);
    if (!machine) {
      return;
    }

    machine.parameters = {
      ...machine.parameters,
      ...params,
    };
    machine.updatedAt = Date.now();

    this.state.machines.set(id, machine);
    this.notifyStateUpdate();
  }

  /**
   * Get current simulation state
   */
  getState(): SimulationState {
    return this.state;
  }

  /**
   * Restore simulation state from saved data
   * Requirements: 3.5
   */
  restoreState(savedState: SimulationState): void {
    // Stop any running simulation
    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }

    // Restore state
    this.state = {
      ...savedState,
      // Ensure status is stopped when restoring
      status: 'stopped',
      startTime: null,
    };

    // Notify state update
    this.notifyStateUpdate();
  }

  /**
   * Initialize machines based on config
   */
  private initializeMachines(): void {
    const { initialMachines, machineTypes } = this.config;

    for (let i = 0; i < initialMachines; i++) {
      const type = machineTypes[i % machineTypes.length];
      this.addMachine(type);
    }
  }

  /**
   * Schedule the next tick with random interval (3-10 seconds)
   */
  private scheduleTick(): void {
    if (this.state.status !== 'running') {
      return;
    }

    // Random interval between 3000-10000ms (3-10 seconds)
    const interval = Math.floor(Math.random() * 7000) + 3000;

    this.intervalId = setTimeout(() => {
      this.tick();
      this.scheduleTick();
    }, interval);
  }

  /**
   * Execute one simulation tick
   */
  private tick(): void {
    if (this.state.status !== 'running') {
      return;
    }

    // Performance measurement - start
    const tickStartTime = performance.now();

    // Update elapsed time
    if (this.state.startTime) {
      this.state.elapsedTime = Date.now() - this.state.startTime;
    }

    // Update all machines
    this.updateMachines();

    // Run ghost agents
    this.runGhostAgents();

    // Performance measurement - end
    const tickDuration = performance.now() - tickStartTime;
    
    // Log warning if tick takes longer than 16ms (60fps threshold)
    if (tickDuration > 16) {
      console.warn(`Simulation tick took ${tickDuration.toFixed(2)}ms (target: <16ms)`);
    }

    // Notify state update
    this.notifyStateUpdate();
  }

  /**
   * Update all machines in the simulation
   */
  private updateMachines(): void {
    const deltaTime = 5000; // Approximate time between ticks

    this.state.machines.forEach((machine, id) => {
      // Skip failed machines
      if (machine.status === 'failed') {
        return;
      }

      // Create simulator and update
      const simulator = new MachineSimulator(machine);
      const updatedMachine = simulator.update(deltaTime);

      // Update machine in state
      this.state.machines.set(id, updatedMachine);

      // Update metrics history
      this.updateMetricsHistory(id, updatedMachine);
    });
  }

  /**
   * Run ghost agents to evaluate and act on machines
   */
  private runGhostAgents(): void {
    this.state.ghostAgents.forEach((agent) => {
      const machine = this.state.machines.get(agent.machineId);
      if (!machine) {
        return;
      }

      // Create ghost agent simulator
      const ghostSim = new GhostAgentSimulator(agent);

      // Evaluate machine and get action
      const action = ghostSim.evaluate(machine);
      if (!action) {
        return;
      }

      // Apply action to machine
      this.applyGhostAction(action);

      // Generate and store message
      const message = ghostSim.generateMessage(action, machine);
      this.state.messages.push(message);

      // Limit message history to 50 messages
      if (this.state.messages.length > 50) {
        this.state.messages = this.state.messages.slice(-50);
      }

      // Update agent's last action time
      ghostSim.updateLastAction();
      this.state.ghostAgents.set(agent.id, ghostSim.getAgent());
    });
  }

  /**
   * Apply ghost action to a machine
   */
  private applyGhostAction(action: import('@/types/ghost').GhostAction): void {
    const machine = this.state.machines.get(action.machineId);
    if (!machine) {
      return;
    }

    const simulator = new MachineSimulator(machine);

    switch (action.type) {
      case 'repair':
        simulator.applyRepair(action.impact);
        break;
      case 'sabotage':
        simulator.applyDamage(action.impact);
        break;
      case 'optimize':
        // Optimize by improving health slightly
        simulator.applyRepair(action.impact * 0.5);
        break;
      case 'monitor':
        // No action needed
        break;
    }

    this.state.machines.set(action.machineId, simulator.getMachine());
  }

  /**
   * Update metrics history for a machine
   */
  private updateMetricsHistory(machineId: string, machine: Machine): void {
    const history = this.state.metricsHistory.get(machineId) || [];
    
    // Add new data point
    history.push({
      timestamp: Date.now(),
      speed: machine.metrics.speed,
      temperature: machine.metrics.temperature,
      errorCount: machine.metrics.errorCount,
    });

    // Keep only last 12 data points (60 seconds at 5s intervals)
    if (history.length > 12) {
      history.shift();
    }

    this.state.metricsHistory.set(machineId, history);
  }

  /**
   * Create a new machine
   */
  private createMachine(type: MachineType): Machine {
    const id = this.generateId();
    const name = this.generateMachineName(type);

    return {
      id,
      name,
      type,
      status: 'running',
      metrics: this.getInitialMetrics(type),
      parameters: this.getInitialParameters(type),
      ghostAgentId: '', // Will be set when ghost agent is created
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
  }

  /**
   * Create a ghost agent for a machine
   */
  private createGhostAgent(machineId: string): GhostAgent {
    const personalities: GhostPersonality[] = ['helpful', 'mischievous', 'mysterious'];
    const personality = personalities[Math.floor(Math.random() * personalities.length)];
    const id = this.generateId();

    // Update machine with ghost agent ID
    const machine = this.state.machines.get(machineId);
    if (machine) {
      machine.ghostAgentId = id;
      this.state.machines.set(machineId, machine);
    }

    return {
      id,
      name: this.generateGhostName(personality),
      personality,
      machineId,
      active: true,
      lastAction: Date.now(),
    };
  }

  /**
   * Get initial metrics for a machine type
   */
  private getInitialMetrics(type: MachineType): MachineMetrics {
    const baseMetrics = {
      speed: 50 + Math.random() * 30,
      power: 10 + Math.random() * 20,
      temperature: 20 + Math.random() * 10,
      health: 80 + Math.random() * 20,
      errorCount: 0,
    };

    // Adjust based on machine type
    switch (type) {
      case 'motor':
        return {
          ...baseMetrics,
          speed: 60 + Math.random() * 30,
          power: 15 + Math.random() * 25,
        };
      case 'conveyor':
        return {
          ...baseMetrics,
          speed: 40 + Math.random() * 20,
          power: 5 + Math.random() * 10,
        };
      case 'lamp':
        return {
          ...baseMetrics,
          speed: 0,
          power: 1 + Math.random() * 3,
          temperature: 30 + Math.random() * 20,
        };
      default:
        return baseMetrics;
    }
  }

  /**
   * Get initial parameters for a machine type
   */
  private getInitialParameters(type: MachineType): MachineParameters {
    return {
      targetSpeed: 50,
      targetPower: 10,
      load: 100,
      mode: 'Auto',
    };
  }

  /**
   * Generate a machine name
   */
  private generateMachineName(type: MachineType): string {
    const prefixes = {
      motor: ['Phantom', 'Spectral', 'Ethereal', 'Haunted'],
      conveyor: ['Ghostly', 'Cursed', 'Mystic', 'Shadow'],
      lamp: ['Eerie', 'Glowing', 'Flickering', 'Luminous'],
    };

    const prefix = prefixes[type][Math.floor(Math.random() * prefixes[type].length)];
    const number = Math.floor(Math.random() * 100);

    return `${prefix} ${type.charAt(0).toUpperCase() + type.slice(1)} ${number}`;
  }

  /**
   * Generate a ghost name based on personality
   */
  private generateGhostName(personality: GhostPersonality): string {
    const names = {
      helpful: ['Casper', 'Friendly', 'Guardian', 'Helper'],
      mischievous: ['Poltergeist', 'Trickster', 'Imp', 'Jester'],
      mysterious: ['Phantom', 'Enigma', 'Shadow', 'Whisper'],
    };

    const nameList = names[personality];
    return nameList[Math.floor(Math.random() * nameList.length)];
  }

  /**
   * Generate a unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Notify state update to callback
   */
  private notifyStateUpdate(): void {
    this.updateCallback({ ...this.state });
  }
}
