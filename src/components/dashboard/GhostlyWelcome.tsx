/**
 * GhostlyWelcome - Plant overview welcome panel (legacy component name)
 */

'use client';

import type React from 'react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSimulation } from '@/lib/context/SimulationContext';
import type { RemixIcon } from '@/components/ui/icons';
import {
  RiSunLine,
  RiBaseStationLine,
  RiFlashlightLine,
  RiMap2Line,
  RiRobot2Line,
  RiLayoutGridLine,
  RiCompassLine,
} from '@/components/ui/icons';

const welcomeTips: {
  icon: RemixIcon;
  title: string;
  message: string;
  color: string;
}[] = [
  {
    icon: RiSunLine,
    title: 'Welcome to Ghoslar',
    message: 'Your solar plant at a glance. Click any inverter card to open controls and live metrics.',
    color: '#00FFB2',
  },
  {
    icon: RiBaseStationLine,
    title: 'Live Telemetry',
    message: 'Hover inverter cards for status highlights. Selected inverters move to the top of the grid for quick access.',
    color: '#2dd4bf',
  },
  {
    icon: RiFlashlightLine,
    title: 'Energy Assistants',
    message: 'Start monitoring to activate energy assistants. They flag faults, suggest recovery, and log alerts in the feed.',
    color: '#5CE1E6',
  },
  {
    icon: RiMap2Line,
    title: 'Plant Map',
    message: 'Open Plant Map for a spatial view of every inverter on site — ideal for walkthroughs and O&M checks.',
    color: '#ffaa00',
  },
  {
    icon: RiRobot2Line,
    title: 'Ask Anything',
    message: 'Use the floating Energy Assistant to ask about output, faults, or optimization for your plant.',
    color: '#ff6b35',
  },
];

export function GhostlyWelcome() {
  const [currentTip, setCurrentTip] = useState(0);
  const { state } = useFactory();
  const { isRunning, start } = useSimulation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % welcomeTips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const tip = welcomeTips[currentTip];
  const TipIcon = tip.icon;
  const inverterCount = state.inverters.size;

  const handleAction = (action: string) => {
    switch (action) {
      case 'start':
        if (!isRunning) start();
        break;
      case 'plant':
        window.location.href = '/plant';
        break;
      case 'analytics':
        window.location.href = '/analytics';
        break;
      case 'settings':
        window.location.href = '/settings';
        break;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      <div className="bg-gradient-to-br from-[#1A1A1A] via-[#1A1A1A] to-[#0F0F0F] border-2 border-[#00FFB2]/30 rounded-2xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <div className="text-center mb-8">
            <motion.div
              className="mb-4 flex justify-center"
              animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <TipIcon size={56} className="shrink-0" style={{ color: tip.color }} aria-hidden />
            </motion.div>
            <motion.h2
              key={currentTip}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold mb-2 font-[family-name:var(--font-outfit)]"
              style={{ color: tip.color }}
            >
              {tip.title}
            </motion.h2>
            <motion.p
              key={`msg-${currentTip}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-gray-300 text-lg max-w-2xl mx-auto"
            >
              {tip.message}
            </motion.p>
            <p className="text-sm text-gray-500 mt-3">
              {inverterCount} inverter{inverterCount !== 1 ? 's' : ''} on this site
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <FeatureBlock
              icon={RiLayoutGridLine}
              title="Inverter Cards"
              borderColor="#00FFB2"
              delay={0.2}
              body={
                <>
                  <span className="text-[#00FFB2]">Hover</span> for live status,{' '}
                  <span className="text-[#00FFB2]">click</span> to select and tune output, PV capacity, and mode below.
                </>
              }
            />
            <FeatureBlock
              icon={RiFlashlightLine}
              title="Energy Assistant Feed"
              borderColor="#2dd4bf"
              delay={0.3}
              body={
                <>
                  Assistants monitor faults 24/7, trigger recovery suggestions, and post updates in the{' '}
                  <span className="text-[#2dd4bf]">Energy Assistant Feed</span> on the right.
                </>
              }
            />
            <FeatureBlock
              icon={RiCompassLine}
              title="Navigate Ghoslar"
              borderColor="#ffaa00"
              delay={0.4}
              body={
                <>
                  <span className="text-[#ffaa00]">Plant Map</span> for layout,{' '}
                  <span className="text-white">Energy Assistant</span> for AI console,{' '}
                  <span className="text-white">Analytics</span> for trends, and{' '}
                  <span className="text-white">Settings</span> for fault and recovery rates.
                </>
              }
            />
          </div>

          <div className="border-t border-[#00FFB2]/20 pt-6">
            <h3 className="text-sm font-semibold text-gray-400 mb-4 text-center uppercase tracking-wider">
              Getting Started
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StepCard step="1" title="Start Monitoring" hint="Activate live plant simulation" onClick={() => handleAction('start')} />
              <StepCard step="2" title="Open Plant Map" hint="View inverters on the site grid" onClick={() => handleAction('plant')} />
              <StepCard step="3" title="Review Analytics" hint="Track output and fault trends" onClick={() => handleAction('analytics')} />
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {welcomeTips.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setCurrentTip(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentTip ? 'bg-[#00FFB2] w-6' : 'bg-gray-600'
                }`}
                whileHover={{ scale: 1.5 }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeatureBlock({
  icon: Icon,
  title,
  borderColor,
  delay,
  body,
}: {
  icon: RemixIcon;
  title: string;
  borderColor: string;
  delay: number;
  body: React.ReactNode;
}) {
  return (
    <motion.div
      className="bg-[#0F0F0F]/50 border rounded-lg p-5"
      style={{ borderColor: `${borderColor}33` }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      whileHover={{ x: 4 }}
    >
      <div className="flex items-start gap-4">
        <Icon size={28} className="shrink-0 flex-shrink-0" style={{ color: borderColor }} aria-hidden />
        <div>
          <h3
            className="text-lg font-semibold mb-2 font-[family-name:var(--font-outfit)]"
            style={{ color: borderColor }}
          >
            {title}
          </h3>
          <p className="text-sm text-gray-300 leading-relaxed">{body}</p>
        </div>
      </div>
    </motion.div>
  );
}

function StepCard({
  step,
  title,
  hint,
  onClick,
}: {
  step: string;
  title: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="bg-gradient-to-br from-[#00FFB2]/10 to-transparent border border-[#00FFB2]/30 rounded-lg p-4 text-center w-full"
      whileHover={{ scale: 1.03, y: -4 }}
    >
      <div className="w-10 h-10 mx-auto mb-2 rounded-full border border-[#00FFB2]/40 flex items-center justify-center font-semibold text-[#00FFB2]">
        {step}
      </div>
      <div className="text-sm font-semibold text-white mb-1">{title}</div>
      <div className="text-xs text-gray-400">{hint}</div>
    </motion.button>
  );
}