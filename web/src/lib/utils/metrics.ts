/**
 * Metrics utility functions for Ghost Factory Simulator
 * Requirements: 4.1, 6.1, 8.4
 */

import type { MachineMetrics, MetricHistory } from '@/types';

/**
 * Clamps a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Validates and clamps machine metrics to valid ranges
 */
export function validateMetrics(metrics: MachineMetrics): MachineMetrics {
  return {
    speed: clamp(metrics.speed, 0, 100),
    power: clamp(metrics.power, 0, 1000), // Max 1000 kW
    temperature: clamp(metrics.temperature, 0, 200), // Max 200°C
    health: clamp(metrics.health, 0, 100),
    errorCount: Math.max(0, Math.floor(metrics.errorCount)),
  };
}

/**
 * Calculates derived health status based on metrics
 */
export function calculateHealthStatus(metrics: MachineMetrics): 'healthy' | 'warning' | 'critical' {
  if (metrics.health >= 70) return 'healthy';
  if (metrics.health >= 30) return 'warning';
  return 'critical';
}

/**
 * Calculates overall machine efficiency (0-100%)
 */
export function calculateEfficiency(metrics: MachineMetrics): number {
  const healthFactor = metrics.health / 100;
  const speedFactor = metrics.speed / 100;
  const temperaturePenalty = metrics.temperature > 80 ? 0.8 : 1.0;
  
  return clamp(healthFactor * speedFactor * temperaturePenalty * 100, 0, 100);
}

/**
 * Determines if a machine is in critical condition
 */
export function isCriticalCondition(metrics: MachineMetrics): boolean {
  return metrics.health < 30 || metrics.temperature > 90 || metrics.errorCount > 10;
}

/**
 * Adds a new metric history entry
 */
export function addMetricHistory(
  history: MetricHistory[],
  metrics: MachineMetrics,
  timestamp: number = Date.now()
): MetricHistory[] {
  const newEntry: MetricHistory = {
    timestamp,
    speed: metrics.speed,
    temperature: metrics.temperature,
    errorCount: metrics.errorCount,
  };
  
  return [...history, newEntry];
}

/**
 * Prunes old metric history entries, keeping only the last N seconds
 * @param history - Current metric history
 * @param maxAgeMs - Maximum age in milliseconds (default: 60 seconds)
 */
export function pruneMetricHistory(
  history: MetricHistory[],
  maxAgeMs: number = 60000
): MetricHistory[] {
  const cutoffTime = Date.now() - maxAgeMs;
  return history.filter(entry => entry.timestamp >= cutoffTime);
}

/**
 * Gets the most recent N metric history entries
 */
export function getRecentHistory(
  history: MetricHistory[],
  count: number = 12
): MetricHistory[] {
  return history.slice(-count);
}

/**
 * Calculates average metric value over history
 */
export function calculateAverageMetric(
  history: MetricHistory[],
  metric: keyof Pick<MetricHistory, 'speed' | 'temperature' | 'errorCount'>
): number {
  if (history.length === 0) return 0;
  
  const sum = history.reduce((acc, entry) => acc + entry[metric], 0);
  return sum / history.length;
}

/**
 * Detects if a metric is trending upward or downward
 */
export function detectTrend(
  history: MetricHistory[],
  metric: keyof Pick<MetricHistory, 'speed' | 'temperature' | 'errorCount'>
): 'increasing' | 'decreasing' | 'stable' {
  if (history.length < 3) return 'stable';
  
  const recent = history.slice(-3);
  const first = recent[0][metric];
  const last = recent[recent.length - 1][metric];
  const diff = last - first;
  
  if (Math.abs(diff) < 2) return 'stable';
  return diff > 0 ? 'increasing' : 'decreasing';
}

/**
 * Formats a metric value with appropriate unit
 */
export function formatMetricValue(value: number, unit: string): string {
  return `${value.toFixed(1)}${unit}`;
}

/**
 * Calculates the color for a metric based on its value and thresholds
 */
export function getMetricColor(
  value: number,
  thresholds: { critical: number; warning: number; healthy: number }
): 'red' | 'amber' | 'green' {
  if (value <= thresholds.critical) return 'red';
  if (value <= thresholds.warning) return 'amber';
  return 'green';
}

/**
 * Calculates health color based on health percentage
 */
export function getHealthColor(health: number): 'red' | 'amber' | 'green' {
  return getMetricColor(health, { critical: 30, warning: 70, healthy: 100 });
}
