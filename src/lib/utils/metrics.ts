/**
 * Metrics utilities for Ghoslar inverters
 */

import type { InverterMetrics, MetricHistory } from '@/types';

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function validateMetrics(metrics: InverterMetrics): InverterMetrics {
  return {
    output: clamp(metrics.output, 0, 100),
    power: clamp(metrics.power, 0, 1000),
    temperature: clamp(metrics.temperature, 0, 200),
    health: clamp(metrics.health, 0, 100),
    faultCount: Math.max(0, Math.floor(metrics.faultCount)),
  };
}

export function calculateHealthStatus(
  metrics: InverterMetrics
): 'healthy' | 'warning' | 'critical' {
  if (metrics.health >= 70) return 'healthy';
  if (metrics.health >= 30) return 'warning';
  return 'critical';
}

export function calculateEfficiency(metrics: InverterMetrics): number {
  const healthFactor = metrics.health / 100;
  const outputFactor = metrics.output / 100;
  const temperaturePenalty = metrics.temperature > 80 ? 0.8 : 1.0;
  return clamp(healthFactor * outputFactor * temperaturePenalty * 100, 0, 100);
}

export function isCriticalCondition(metrics: InverterMetrics): boolean {
  return metrics.health < 30 || metrics.temperature > 90 || metrics.faultCount > 10;
}

export function addMetricHistory(
  history: MetricHistory[],
  metrics: InverterMetrics,
  timestamp: number = Date.now()
): MetricHistory[] {
  const newEntry: MetricHistory = {
    timestamp,
    output: metrics.output,
    temperature: metrics.temperature,
    faultCount: metrics.faultCount,
  };
  return [...history, newEntry];
}

export function pruneMetricHistory(
  history: MetricHistory[],
  maxAgeMs: number = 60000
): MetricHistory[] {
  const cutoffTime = Date.now() - maxAgeMs;
  return history.filter((entry) => entry.timestamp >= cutoffTime);
}

export function getRecentHistory(history: MetricHistory[], count: number = 12): MetricHistory[] {
  return history.slice(-count);
}

export function calculateAverageMetric(
  history: MetricHistory[],
  metric: keyof Pick<MetricHistory, 'output' | 'temperature' | 'faultCount'>
): number {
  if (history.length === 0) return 0;
  const sum = history.reduce((acc, entry) => acc + entry[metric], 0);
  return sum / history.length;
}

export function detectTrend(
  history: MetricHistory[],
  metric: keyof Pick<MetricHistory, 'output' | 'temperature' | 'faultCount'>
): 'increasing' | 'decreasing' | 'stable' {
  if (history.length < 3) return 'stable';
  const recent = history.slice(-3);
  const first = recent[0][metric];
  const last = recent[recent.length - 1][metric];
  const diff = last - first;
  if (Math.abs(diff) < 2) return 'stable';
  return diff > 0 ? 'increasing' : 'decreasing';
}

export function formatMetricValue(value: number, unit: string): string {
  return `${value.toFixed(1)}${unit}`;
}

export function getMetricColor(
  value: number,
  thresholds: { critical: number; warning: number; healthy: number }
): 'red' | 'amber' | 'green' {
  if (value <= thresholds.critical) return 'red';
  if (value <= thresholds.warning) return 'amber';
  return 'green';
}

export function getHealthColor(health: number): 'red' | 'amber' | 'green' {
  return getMetricColor(health, { critical: 30, warning: 70, healthy: 100 });
}
