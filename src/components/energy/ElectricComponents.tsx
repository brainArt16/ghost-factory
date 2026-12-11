/**
 * SVG electrical hardware illustrations for the hybrid power-flow schematic
 */

'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type ActiveProps = { active?: boolean; className?: string };

export function PvArrayGraphic({ active, className = '' }: ActiveProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden>
      {/* Sun */}
      <motion.g
        animate={active ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.45 }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="132" cy="18" r="10" fill="#fbbf24" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = 132 + Math.cos(rad) * 18;
          const y2 = 18 + Math.sin(rad) * 18;
          return (
            <line
              key={deg}
              x1={132 + Math.cos(rad) * 12}
              y1={18 + Math.sin(rad) * 12}
              x2={x2}
              y2={y2}
              stroke="#fbbf24"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          );
        })}
      </motion.g>

      {/* Panel frame */}
      <rect x="8" y="28" width="118" height="64" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
      <rect x="12" y="32" width="110" height="56" fill="#1e3a5f" />
      {/* Cells */}
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={16 + col * 21}
            y={36 + row * 13}
            width="18"
            height="11"
            rx="1"
            fill={active ? '#2563eb' : '#1e40af'}
            stroke="#60a5fa"
            strokeWidth="0.6"
            opacity={active ? 0.95 : 0.55}
          />
        ))
      )}
      {/* Bus bars */}
      <line x1="12" y1="60" x2="122" y2="60" stroke="#94a3b8" strokeWidth="0.8" opacity="0.5" />
      <line x1="67" y1="32" x2="67" y2="88" stroke="#94a3b8" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function DcBreakerGraphic({ active, className = '' }: ActiveProps) {
  return (
    <svg viewBox="0 0 140 72" className={className} aria-hidden>
      {/* Enclosure */}
      <rect x="10" y="8" width="120" height="56" rx="4" fill="#111827" stroke="#3b82f6" strokeWidth="1.4" />
      {/* Breaker toggle */}
      <rect x="22" y="20" width="28" height="32" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
      <motion.rect
        x="26"
        width="20"
        height="10"
        rx="1"
        fill={active ? '#22c55e' : '#ef4444'}
        animate={{ y: active ? 24 : 38 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      />
      {/* Fuse */}
      <rect x="58" y="28" width="28" height="16" rx="8" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.2" />
      <line x1="64" y1="36" x2="80" y2="36" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
      {/* SPD */}
      <path
        d="M98 22 L110 36 L102 36 L114 50 L98 34 L106 34 Z"
        fill={active ? '#38bdf8' : '#475569'}
        stroke="#93c5fd"
        strokeWidth="0.8"
      />
      <text x="28" y="62" fill="#64748b" fontSize="7" textAnchor="middle">
        BRK
      </text>
      <text x="72" y="62" fill="#64748b" fontSize="7" textAnchor="middle">
        FUSE
      </text>
      <text x="106" y="62" fill="#64748b" fontSize="7" textAnchor="middle">
        SPD
      </text>
    </svg>
  );
}

export function HybridInverterGraphic({
  active,
  kw,
  className = '',
}: ActiveProps & { kw?: string }) {
  return (
    <svg viewBox="0 0 180 110" className={className} aria-hidden>
      {/* Chassis */}
      <rect x="16" y="14" width="148" height="82" rx="6" fill="#1c1212" stroke="#f87171" strokeWidth="1.6" />
      <rect x="22" y="20" width="136" height="50" rx="3" fill="#0a0a0b" stroke="#334155" strokeWidth="1" />
      {/* LCD */}
      <rect x="30" y="26" width="70" height="28" rx="2" fill="#052e16" stroke="#22c55e" strokeWidth="1" />
      <text x="36" y="38" fill="#4ade80" fontSize="8" fontFamily="ui-monospace, monospace">
        HYBRID INV
      </text>
      <text x="36" y="49" fill="#86efac" fontSize="9" fontFamily="ui-monospace, monospace">
        {kw ?? '—'} kW
      </text>
      {/* Status LEDs */}
      <circle cx="116" cy="32" r="3.5" fill={active ? '#22c55e' : '#64748b'} />
      <circle cx="128" cy="32" r="3.5" fill={active ? '#38bdf8' : '#64748b'} />
      <circle cx="140" cy="32" r="3.5" fill="#fbbf24" opacity={active ? 1 : 0.35} />
      {/* Control buttons */}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={110 + i * 14}
          y="44"
          width="10"
          height="6"
          rx="1"
          fill="#334155"
          stroke="#64748b"
          strokeWidth="0.6"
        />
      ))}
      {/* Vent slots */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={i}
          x1={30 + i * 26}
          y1="78"
          x2={30 + i * 26 + 16}
          y2="78"
          stroke="#475569"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}
      {/* MPPT badge */}
      <rect x="28" y="86" width="72" height="6" rx="1" fill="#1e3a5f" />
      <text x="32" y="91" fill="#93c5fd" fontSize="5.5">
        INTEGRATED MPPT
      </text>
      {active && (
        <motion.rect
          x="16"
          y="14"
          width="148"
          height="82"
          rx="6"
          fill="none"
          stroke="#f87171"
          strokeWidth="1"
          animate={{ opacity: [0.2, 0.7, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </svg>
  );
}

export function BatteryBankGraphic({
  active,
  socPct = 70,
  charging,
  className = '',
}: ActiveProps & { socPct?: number; charging?: boolean }) {
  const fillH = Math.max(4, (socPct / 100) * 36);
  return (
    <svg viewBox="0 0 100 90" className={className} aria-hidden>
      {/* Terminals */}
      <rect x="28" y="8" width="12" height="6" rx="1" fill="#94a3b8" />
      <rect x="60" y="8" width="12" height="6" rx="1" fill="#94a3b8" />
      {/* Body */}
      <rect x="18" y="14" width="64" height="62" rx="4" fill="#0f172a" stroke="#22c55e" strokeWidth="1.5" />
      {/* Fill level */}
      <clipPath id="batt-clip">
        <rect x="22" y="18" width="56" height="54" rx="2" />
      </clipPath>
      <rect
        x="22"
        y={18 + 54 - fillH}
        width="56"
        height={fillH}
        fill={charging ? '#4ade80' : '#16a34a'}
        clipPath="url(#batt-clip)"
        opacity={0.85}
      />
      {/* Cell dividers */}
      <line x1="40" y1="18" x2="40" y2="72" stroke="#14532d" strokeWidth="1" />
      <line x1="58" y1="18" x2="58" y2="72" stroke="#14532d" strokeWidth="1" />
      <text x="50" y="50" textAnchor="middle" fill="#ecfdf5" fontSize="11" fontWeight="600">
        {socPct}%
      </text>
      {active && (
        <motion.circle
          cx="50"
          cy="82"
          r="2.5"
          fill={charging ? '#38bdf8' : '#fbbf24'}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
      )}
    </svg>
  );
}

export function BatteryProtectionGraphic({ active, className = '' }: ActiveProps) {
  return (
    <svg viewBox="0 0 120 64" className={className} aria-hidden>
      <rect x="8" y="8" width="104" height="48" rx="4" fill="#111827" stroke="#a3e635" strokeWidth="1.3" />
      {/* Mini breaker */}
      <rect x="18" y="18" width="22" height="28" rx="2" fill="#1e293b" stroke="#84cc16" strokeWidth="1" />
      <rect x="22" y={active ? 22 : 34} width="14" height="8" rx="1" fill={active ? '#22c55e' : '#64748b'} />
      {/* Fuse capsule */}
      <rect x="48" y="26" width="24" height="12" rx="6" fill="#0f172a" stroke="#eab308" strokeWidth="1" />
      <line x1="54" y1="32" x2="66" y2="32" stroke="#eab308" strokeWidth="1.5" />
      {/* BMS chip */}
      <rect x="80" y="20" width="22" height="24" rx="2" fill="#14532d" stroke="#4ade80" strokeWidth="1" />
      <text x="91" y="35" textAnchor="middle" fill="#bbf7d0" fontSize="7">
        BMS
      </text>
    </svg>
  );
}

export function GridTowerGraphic({ active, importing, className = '' }: ActiveProps & { importing?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {/* Tower */}
      <path
        d="M50 12 L58 28 L54 28 L62 48 L56 48 L66 72 L34 72 L44 48 L38 48 L46 28 L42 28 Z"
        fill="#1e293b"
        stroke="#60a5fa"
        strokeWidth="1.2"
      />
      {/* Cross arms */}
      <line x1="28" y1="30" x2="72" y2="30" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="24" y1="50" x2="76" y2="50" stroke="#93c5fd" strokeWidth="1.5" />
      {/* Insulators */}
      {[32, 50, 68].map((x) => (
        <g key={x}>
          <circle cx={x} cy="30" r="2.5" fill="#e2e8f0" />
          <circle cx={x} cy="50" r="2.5" fill="#e2e8f0" />
        </g>
      ))}
      {/* Power lines */}
      <path d="M32 30 Q 16 40 8 48" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M68 30 Q 84 40 92 48" fill="none" stroke="#60a5fa" strokeWidth="1" strokeDasharray="3 3" />
      {/* Ground */}
      <line x1="20" y1="78" x2="80" y2="78" stroke="#475569" strokeWidth="2" />
      <line x1="28" y1="84" x2="72" y2="84" stroke="#334155" strokeWidth="1.5" />
      {active && (
        <motion.circle
          cx="50"
          cy="92"
          r="3"
          fill={importing ? '#fb923c' : '#38bdf8'}
          animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        />
      )}
    </svg>
  );
}

export function ComponentCard({
  title,
  detail,
  value,
  accent,
  badge,
  wide,
  children,
}: {
  title: string;
  detail: string;
  value?: string;
  accent: string;
  badge?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative rounded-xl border bg-[#161618] px-3 py-3 ${
        wide ? 'w-full max-w-md' : 'w-full max-w-[240px]'
      }`}
      style={{ borderColor: `${accent}55` }}
    >
      {badge && (
        <span
          className="absolute -top-2.5 left-3 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide"
          style={{ backgroundColor: `${accent}22`, color: accent }}
        >
          {badge}
        </span>
      )}
      <div className="mb-2 flex justify-center">{children}</div>
      <p className="text-center text-sm font-semibold text-white font-[family-name:var(--font-outfit)]">
        {title}
      </p>
      <p className="mt-0.5 text-center text-[11px] leading-snug text-gray-400">{detail}</p>
      {value && (
        <p className="mt-1.5 text-center text-sm font-semibold" style={{ color: accent }}>
          {value}
        </p>
      )}
    </div>
  );
}
