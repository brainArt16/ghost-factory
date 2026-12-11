/**
 * EnergyFlowDiagram — panel / inverter / battery / grid with animated flows
 */

'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { Inverter } from '@/types/machine';
import {
  PvArrayGraphic,
  HybridInverterGraphic,
  BatteryBankGraphic,
  GridTowerGraphic,
  ComponentCard,
} from './ElectricComponents';

export interface EnergyFlowStats {
  pvKw: number;
  inverterKw: number;
  batteryKw: number;
  loadKw: number;
  gridKw: number;
  selfConsumptionPct: number;
  socPct: number;
}

interface EnergyFlowDiagramProps {
  inverters: Inverter[];
  isRunning?: boolean;
  className?: string;
  compact?: boolean;
}

function round1(n: number) {
  return Math.round(n * 10) / 10;
}

function computeFlows(inverters: Inverter[]): EnergyFlowStats {
  const pvUnits = inverters.filter((i) => i.type === 'string' || i.type === 'hybrid');
  const storageUnits = inverters.filter((i) => i.type === 'storage');

  const pvKw = round1(
    pvUnits.reduce((s, i) => s + (i.status === 'offline' ? 0 : i.metrics.power), 0)
  );
  const storageKw = round1(
    storageUnits.reduce((s, i) => s + (i.status === 'offline' ? 0 : i.metrics.power), 0)
  );

  const batteryKw =
    storageUnits.length === 0
      ? 0
      : pvKw > 4
        ? -round1(Math.min(storageKw * 0.6 + 0.4, Math.max(0.3, pvKw * 0.25)))
        : round1(Math.min(storageKw + 0.5, 3.5));

  const available = Math.max(0, pvKw + Math.max(0, batteryKw));
  const loadKw = round1(Math.max(0.8, available * 0.58 + 1.2));
  const afterLoad = pvKw - loadKw - Math.max(0, -batteryKw) + Math.max(0, batteryKw);
  const gridKw = round1(afterLoad);
  const fromSolarToLoad = Math.min(pvKw, loadKw);
  const selfConsumptionPct = pvKw > 0.1 ? Math.round((fromSolarToLoad / pvKw) * 100) : 0;

  const avgHealth =
    storageUnits.length > 0
      ? storageUnits.reduce((s, i) => s + i.metrics.health, 0) / storageUnits.length
      : 72;

  return {
    pvKw,
    inverterKw: round1(pvKw + Math.max(0, batteryKw)),
    batteryKw,
    loadKw,
    gridKw,
    selfConsumptionPct,
    socPct: Math.round(Math.min(98, Math.max(12, avgHealth))),
  };
}

function AnimatedWire({
  active,
  color,
  vertical,
  dashed,
  reverse = false,
  className = '',
  intensity = 1,
}: {
  active: boolean;
  color: string;
  vertical?: boolean;
  dashed?: boolean;
  reverse?: boolean;
  className?: string;
  intensity?: number;
}) {
  const pulses = active ? [0, 1, 2] : [];
  const duration = Math.max(0.9, 1.6 - intensity * 0.35);

  return (
    <div
      className={`relative flex items-center justify-center overflow-visible ${
        vertical ? 'h-12 w-full' : 'h-full min-h-[56px] w-14'
      } ${className}`}
      aria-hidden
    >
      <div
        className={`absolute rounded-full blur-[1px] ${
          vertical ? 'inset-y-0 left-1/2 w-px -translate-x-1/2' : 'inset-x-0 top-1/2 h-px -translate-y-1/2'
        }`}
        style={{ backgroundColor: active ? `${color}40` : `${color}18` }}
      />

      <div
        className={`absolute rounded-full ${
          vertical ? 'inset-y-0 left-1/2 w-px -translate-x-1/2' : 'inset-x-0 top-1/2 h-px -translate-y-1/2'
        }`}
        style={{
          backgroundColor: active ? `${color}88` : `${color}36`,
          backgroundImage: dashed
            ? `repeating-linear-gradient(${vertical ? 'to bottom' : 'to right'}, ${color}aa 0 4px, transparent 4px 8px)`
            : undefined,
        }}
      />

      {active && (
        <div
          className={`absolute overflow-hidden rounded-full ${
            vertical
              ? 'inset-y-0 left-1/2 w-px -translate-x-1/2'
              : 'inset-x-0 top-1/2 h-px -translate-y-1/2'
          }`}
        >
          <motion.div
            className={vertical ? 'h-[200%] w-full' : 'h-full w-[200%]'}
            style={{
              backgroundImage: `repeating-linear-gradient(${
                vertical ? '180deg' : '90deg'
              }, ${color} 0 6px, transparent 6px 14px)`,
            }}
            animate={
              vertical
                ? { y: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }
                : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }
            }
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      )}

      {pulses.map((i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full"
          style={{
            width: vertical ? 4 : 7,
            height: vertical ? 7 : 4,
            background: `radial-gradient(circle, #fff 0%, ${color} 50%, transparent 78%)`,
            boxShadow: `0 0 4px ${color}`,
            left: vertical ? '50%' : undefined,
            top: vertical ? undefined : '50%',
            marginLeft: vertical ? -2 : undefined,
            marginTop: vertical ? undefined : -2,
          }}
          initial={
            vertical
              ? { top: reverse ? '88%' : '8%', opacity: 0 }
              : { left: reverse ? '88%' : '8%', opacity: 0 }
          }
          animate={
            vertical
              ? {
                  top: reverse ? ['88%', '8%'] : ['8%', '88%'],
                  opacity: [0, 1, 1, 0],
                }
              : {
                  left: reverse ? ['88%', '8%'] : ['8%', '88%'],
                  opacity: [0, 1, 1, 0],
                }
          }
          transition={{
            duration: duration * 1.15,
            repeat: Infinity,
            ease: 'linear',
            delay: i * (duration / 3),
          }}
        />
      ))}

      {active && (
        <motion.span
          className="pointer-events-none absolute text-xs font-bold"
          style={{ color, textShadow: `0 0 8px ${color}` }}
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          {vertical ? (reverse ? '↑' : '↓') : reverse ? '←' : '→'}
        </motion.span>
      )}
    </div>
  );
}

export function EnergyFlowDiagram({
  inverters,
  isRunning = true,
  className = '',
  compact = false,
}: EnergyFlowDiagramProps) {
  const flows = useMemo(() => computeFlows(inverters), [inverters]);

  const pvActive = isRunning || flows.pvKw > 0.15;
  const toBattery = flows.batteryKw < -0.15;
  const fromBattery = flows.batteryKw > 0.15;
  const batteryActive = (isRunning || pvActive) && (toBattery || fromBattery);
  const toGrid = flows.gridKw > 0.15;
  const fromGrid = flows.gridKw < -0.15;
  const gridActive = (isRunning || pvActive) && (toGrid || fromGrid);
  const flowIntensity = Math.min(1.4, Math.max(0.55, (flows.pvKw + Math.abs(flows.batteryKw)) / 8));

  const batteryLabel =
    flows.batteryKw > 0.15
      ? `Discharging ${flows.batteryKw.toFixed(1)} kW`
      : flows.batteryKw < -0.15
        ? `Charging ${Math.abs(flows.batteryKw).toFixed(1)} kW`
        : 'Standby';

  const gridLabel =
    flows.gridKw > 0.15
      ? `Export ${flows.gridKw.toFixed(1)} kW`
      : flows.gridKw < -0.15
        ? `Import ${Math.abs(flows.gridKw).toFixed(1)} kW`
        : 'Balanced / idle';

  const graphicH = compact ? 'h-16' : 'h-20';
  const inverterH = compact ? 'h-24' : 'h-28';

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border border-[#00FFB2]/20 bg-[#121214] ${className}`}
    >
      <div className="flex flex-col gap-3 border-b border-[#00FFB2]/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-lg font-semibold text-white font-[family-name:var(--font-outfit)]">
            Hybrid Solar Power Flow
          </h2>
          <p className="text-xs text-gray-400 sm:text-sm">
            Panel → Inverter ↔ Battery / Grid
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-md border border-[#00FFB2]/20 bg-[#00FFB2]/5 px-2.5 py-1 text-[#00FFB2]">
            Self-use {flows.selfConsumptionPct}%
          </span>
        </div>
      </div>

      <div className={`px-3 py-5 sm:px-6 ${compact ? 'py-4' : 'py-6'}`}>
        <div className="mx-auto flex max-w-5xl flex-col items-center">
          <ComponentCard
            title="Panel"
            detail="Solar PV modules"
            value={`${flows.pvKw.toFixed(1)} kW DC`}
            accent="#fbbf24"
            badge="Source"
            wide
          >
            <PvArrayGraphic active={pvActive} className={`w-full ${graphicH}`} />
          </ComponentCard>

          <AnimatedWire
            active={pvActive}
            color="#3b82f6"
            vertical
            intensity={flowIntensity}
          />

          <div className="mt-1 grid w-full grid-cols-1 items-center gap-3 lg:grid-cols-[1fr_auto_1.3fr_auto_1fr]">
            <div className="flex justify-center lg:justify-end">
              <ComponentCard
                title="Battery"
                detail={`SOC ~${flows.socPct}%`}
                value={batteryLabel}
                accent="#22c55e"
                badge="Storage"
              >
                <BatteryBankGraphic
                  active={batteryActive}
                  socPct={flows.socPct}
                  charging={toBattery}
                  className={`w-full ${graphicH}`}
                />
              </ComponentCard>
            </div>

            <div className="flex justify-center lg:hidden">
              <AnimatedWire
                active={batteryActive}
                color="#22c55e"
                vertical
                reverse={fromBattery}
                intensity={flowIntensity}
              />
            </div>
            <div className="hidden justify-center lg:flex">
              <AnimatedWire
                active={batteryActive}
                color="#22c55e"
                reverse={toBattery || !fromBattery}
                intensity={flowIntensity}
              />
            </div>

            <div className="flex justify-center">
              <ComponentCard
                title="Inverter"
                detail="Hybrid · MPPT"
                value={`${flows.inverterKw.toFixed(1)} kW`}
                accent="#f87171"
                badge="Hub"
                wide
              >
                <HybridInverterGraphic
                  active={pvActive}
                  kw={flows.inverterKw.toFixed(1)}
                  className={`w-full ${inverterH}`}
                />
              </ComponentCard>
            </div>

            <div className="hidden justify-center lg:flex">
              <AnimatedWire
                active={gridActive}
                color="#60a5fa"
                dashed
                reverse={fromGrid}
                intensity={flowIntensity}
              />
            </div>
            <div className="flex justify-center lg:hidden">
              <AnimatedWire
                active={gridActive}
                color="#60a5fa"
                vertical
                dashed
                reverse={fromGrid}
                intensity={flowIntensity}
              />
            </div>

            <div className="flex justify-center lg:justify-start">
              <ComponentCard
                title="Grid"
                detail="Utility / generator"
                value={gridLabel}
                accent="#60a5fa"
                badge="AC"
              >
                <GridTowerGraphic
                  active={gridActive}
                  importing={fromGrid}
                  className={`w-full ${graphicH}`}
                />
              </ComponentCard>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-[#00FFB2]/10 px-4 py-3 text-xs sm:grid-cols-3 sm:px-6">
        <Legend color="#3b82f6" label="Panel → Inverter" on={pvActive} />
        <Legend color="#22c55e" label="Battery charge / discharge" on={batteryActive} />
        <Legend color="#60a5fa" label="Grid import / export" on={gridActive} />
      </div>
    </motion.section>
  );
}

function Legend({ color, label, on }: { color: string; label: string; on: boolean }) {
  return (
    <div className={`flex items-center gap-2 ${on ? 'opacity-100' : 'opacity-40'}`}>
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-gray-400">{label}</span>
    </div>
  );
}

export { computeFlows };
