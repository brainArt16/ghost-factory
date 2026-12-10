/**
 * InverterSimulator - Simulates inverter behavior and solar generation
 */

import type {
  Inverter,
  InverterMetrics,
  InverterParameters,
} from '@/types/machine';

/** Day-curve irradiance factor (0–1), peaks near solar noon */
export function solarIrradianceFactor(now: number = Date.now()): number {
  const d = new Date(now);
  const hour = d.getHours() + d.getMinutes() / 60;
  if (hour < 5.5 || hour > 19) return 0.02 + Math.random() * 0.03;
  const x = (hour - 5.5) / 13.5;
  return Math.max(0.05, Math.sin(x * Math.PI));
}

export class InverterSimulator {
  private inverter: Inverter;

  constructor(inverter: Inverter) {
    this.inverter = { ...inverter, metrics: { ...inverter.metrics }, parameters: { ...inverter.parameters } };
  }

  update(deltaTime: number): Inverter {
    this.updateMetrics(deltaTime);
    this.simulateDegradation();
    this.checkFaultConditions();
    this.inverter.updatedAt = Date.now();
    return { ...this.inverter, metrics: { ...this.inverter.metrics } };
  }

  applyParameters(params: InverterParameters): void {
    this.inverter.parameters = { ...params };
  }

  applyDamage(amount: number): void {
    this.inverter.metrics.health = Math.max(0, this.inverter.metrics.health - amount);
    this.inverter.metrics.faultCount += 1;

    if (this.inverter.metrics.health === 0) {
      this.inverter.status = 'offline';
    } else if (this.inverter.metrics.health < 30) {
      this.inverter.status = 'fault';
    }
  }

  applyRepair(amount: number): void {
    this.inverter.metrics.health = Math.min(100, this.inverter.metrics.health + amount);
    if (this.inverter.metrics.health > 30) {
      this.inverter.status = 'online';
    }
  }

  getMachine(): Inverter {
    return this.getInverter();
  }

  getInverter(): Inverter {
    return { ...this.inverter, metrics: { ...this.inverter.metrics } };
  }

  private updateMetrics(deltaTime: number): void {
    const { parameters, metrics, type, status } = this.inverter;
    const timeFactor = deltaTime / 1000;
    const irradiance = solarIrradianceFactor();

    if (status === 'offline') {
      metrics.output = 0;
      metrics.power = 0;
      this.inverter.metrics = metrics;
      return;
    }

    const capacityFactor =
      type === 'storage' ? 0.55 + irradiance * 0.35 : irradiance;
    const outputTarget = Math.min(
      100,
      parameters.targetOutput * capacityFactor + (Math.random() - 0.5) * 4
    );
    const outputDelta = (outputTarget - metrics.output) * 0.12 + (Math.random() - 0.5) * 3;
    metrics.output = this.clamp(metrics.output + outputDelta * timeFactor, 0, 100);

    const powerTarget =
      (parameters.pvCapacity * (metrics.output / 100) * capacityFactor) ||
      parameters.targetPower * (metrics.output / 100);
    const powerDelta = (powerTarget - metrics.power) * 0.15 + (Math.random() - 0.5) * 0.4;
    metrics.power = Math.max(0, metrics.power + powerDelta * timeFactor);

    const tempTarget = 25 + metrics.power * 1.2 + metrics.output * 0.15;
    const tempDelta = (tempTarget - metrics.temperature) * 0.1 + (Math.random() - 0.5) * 1.5;
    metrics.temperature = Math.max(15, metrics.temperature + tempDelta * timeFactor);

    if (type === 'storage' && irradiance < 0.15) {
      // Night discharge / standby
      metrics.output = this.clamp(metrics.output * 0.4 + 8, 0, 40);
      metrics.power = Math.max(0.2, metrics.power * 0.5);
    }

    if (metrics.output < 5 && irradiance < 0.1) {
      this.inverter.status = 'idle';
    } else if (status === 'idle' && metrics.output >= 5) {
      this.inverter.status = 'online';
    }

    this.inverter.metrics = metrics;
  }

  private simulateDegradation(): void {
    const degradationChance = 0.08 + (1 - this.inverter.metrics.health / 100) * 0.15;

    if (Math.random() < degradationChance) {
      const degradation = 2 + Math.random() * 8;
      this.applyDamage(degradation);
    }

    if (this.inverter.metrics.temperature > 75) {
      this.applyDamage((this.inverter.metrics.temperature - 75) * 0.08);
    }

    if (this.inverter.parameters.pvCapacity > 0 && this.inverter.metrics.power > this.inverter.parameters.pvCapacity * 1.05) {
      this.applyDamage(1.5);
    }
  }

  private checkFaultConditions(): void {
    const { metrics } = this.inverter;

    if (metrics.health <= 0) {
      this.inverter.status = 'offline';
      metrics.health = 0;
      metrics.output = 0;
      metrics.power = 0;
      return;
    }

    if (metrics.health < 30) {
      this.inverter.status = 'fault';
      return;
    }

    if (metrics.temperature > 95) {
      this.inverter.status = 'fault';
      this.applyDamage(2);
      return;
    }

    if (this.inverter.status !== 'offline' && this.inverter.status !== 'idle') {
      this.inverter.status = 'online';
    }
  }

  private clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }
}

/** @deprecated Use InverterSimulator */
export class MachineSimulator extends InverterSimulator {}
