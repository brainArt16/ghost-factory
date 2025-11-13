/**
 * MachineSimulator - Simulates individual machine behavior and metric generation
 * Requirements: 4.1, 4.3, 6.1, 6.2, 6.3, 6.5
 */

import type { 
  Machine, 
  MachineMetrics, 
  MachineParameters,
  MachineStatus 
} from '@/types/machine';

export class MachineSimulator {
  private machine: Machine;

  constructor(machine: Machine) {
    this.machine = { ...machine };
  }

  /**
   * Update machine state for one simulation tick
   * @param deltaTime Time elapsed since last update in milliseconds
   * @returns Updated machine
   */
  update(deltaTime: number): Machine {
    // Calculate new metrics
    this.updateMetrics(deltaTime);
    
    // Apply degradation
    this.simulateDegradation();
    
    // Check for failure conditions
    this.checkFailureConditions();
    
    // Update timestamp
    this.machine.updatedAt = Date.now();
    
    return { ...this.machine };
  }

  /**
   * Apply machine parameters to adjust behavior
   */
  applyParameters(params: MachineParameters): void {
    this.machine.parameters = { ...params };
  }

  /**
   * Apply damage to the machine
   * @param amount Damage amount (0-100)
   */
  applyDamage(amount: number): void {
    this.machine.metrics.health = Math.max(0, this.machine.metrics.health - amount);
    this.machine.metrics.errorCount += 1;
    
    // Update status based on health
    if (this.machine.metrics.health === 0) {
      this.machine.status = 'failed';
    } else if (this.machine.metrics.health < 30) {
      this.machine.status = 'error';
    }
  }

  /**
   * Apply repair to the machine
   * @param amount Repair amount (0-100)
   */
  applyRepair(amount: number): void {
    this.machine.metrics.health = Math.min(100, this.machine.metrics.health + amount);
    
    // Update status based on health
    if (this.machine.metrics.health > 30) {
      this.machine.status = 'running';
    }
  }

  /**
   * Get current machine state
   */
  getMachine(): Machine {
    return { ...this.machine };
  }

  /**
   * Update machine metrics based on parameters and random variations
   */
  private updateMetrics(deltaTime: number): void {
    const { parameters, metrics, type } = this.machine;
    
    // Calculate time factor (normalized to seconds)
    const timeFactor = deltaTime / 1000;

    // Update speed - move towards target with random variation
    const speedDelta = (parameters.targetSpeed - metrics.speed) * 0.1 + (Math.random() - 0.5) * 5;
    metrics.speed = this.clamp(metrics.speed + speedDelta * timeFactor, 0, 100);

    // Update power - influenced by speed and load
    const powerTarget = parameters.targetPower + (metrics.speed / 100) * parameters.load * 0.05;
    const powerDelta = (powerTarget - metrics.power) * 0.15 + (Math.random() - 0.5) * 2;
    metrics.power = Math.max(0, metrics.power + powerDelta * timeFactor);

    // Update temperature - influenced by power and speed
    const tempTarget = 20 + (metrics.power * 2) + (metrics.speed * 0.3);
    const tempDelta = (tempTarget - metrics.temperature) * 0.1 + (Math.random() - 0.5) * 3;
    metrics.temperature = Math.max(0, metrics.temperature + tempDelta * timeFactor);

    // Lamp-specific behavior
    if (type === 'lamp') {
      metrics.speed = 0; // Lamps don't have speed
      metrics.temperature = 30 + metrics.power * 5 + (Math.random() - 0.5) * 5;
    }

    this.machine.metrics = metrics;
  }

  /**
   * Simulate machine degradation over time
   * Requirements: 6.2 - Randomly decrease health by 5-20%
   */
  private simulateDegradation(): void {
    // Random chance of degradation (higher chance if health is already low)
    const degradationChance = 0.3 + (1 - this.machine.metrics.health / 100) * 0.3;
    
    if (Math.random() < degradationChance) {
      // Random degradation between 5-20%
      const degradation = 5 + Math.random() * 15;
      this.applyDamage(degradation);
    }

    // Additional degradation from high temperature
    if (this.machine.metrics.temperature > 80) {
      const tempDamage = (this.machine.metrics.temperature - 80) * 0.1;
      this.applyDamage(tempDamage);
    }

    // Additional degradation from high load
    if (this.machine.parameters.load > 150) {
      const loadDamage = (this.machine.parameters.load - 150) * 0.05;
      this.applyDamage(loadDamage);
    }
  }

  /**
   * Check if machine has reached failure conditions
   * Requirements: 6.5 - Health reaching 0%
   */
  private checkFailureConditions(): void {
    const { metrics } = this.machine;

    // Check health
    if (metrics.health <= 0) {
      this.machine.status = 'failed';
      metrics.health = 0;
      metrics.speed = 0;
      metrics.power = 0;
      return;
    }

    // Check critical health
    if (metrics.health < 30) {
      this.machine.status = 'error';
      return;
    }

    // Check overheating
    if (metrics.temperature > 100) {
      this.machine.status = 'error';
      this.applyDamage(2);
      return;
    }

    // Normal operation
    if (this.machine.status !== 'failed') {
      this.machine.status = 'running';
    }
  }

  /**
   * Clamp a value between min and max
   */
  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}
