/**
 * Navbar workspace + site switcher
 */

'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useWorkspace } from '@/lib/context/WorkspaceContext';
import {
  RiArrowDownSLine,
  RiFolder3Line,
  RiMapPinLine,
  RiBuilding4Line,
} from '@/components/ui/icons';

export function WorkspaceSwitcher() {
  const router = useRouter();
  const {
    workspaces,
    sitesInActiveWorkspace,
    activeWorkspace,
    activeSite,
    setActiveWorkspace,
    setActiveSite,
    isReady,
  } = useWorkspace();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  if (!isReady) {
    return (
      <div className="hidden md:block h-9 w-48 animate-pulse rounded-md bg-[#2A2A2C]" />
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex max-w-[280px] items-center gap-2 rounded-md border border-[#00FFB2]/20 bg-[#1A1A1A] px-3 py-1.5 text-left hover:border-[#00FFB2]/40"
      >
        <RiFolder3Line size={16} className="shrink-0 text-[#00FFB2]" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-gray-400">
            {activeWorkspace?.name ?? 'Select workspace'}
          </p>
          <p className="truncate text-sm font-medium text-white">
            {activeSite?.name ?? 'No site selected'}
          </p>
        </div>
        <RiArrowDownSLine size={16} className="shrink-0 text-gray-400" aria-hidden />
      </button>

      {open && (
        <div className="absolute left-0 z-50 mt-2 w-80 overflow-hidden rounded-lg border border-[#00FFB2]/20 bg-[#141416] shadow-xl">
          <div className="border-b border-white/5 px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Workspace
            </p>
            <div className="mt-1 max-h-36 space-y-0.5 overflow-y-auto">
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => setActiveWorkspace(ws.id)}
                  className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm ${
                    activeWorkspace?.id === ws.id
                      ? 'bg-[#00FFB2]/10 text-[#00FFB2]'
                      : 'text-gray-300 hover:bg-[#2A2A2C]'
                  }`}
                >
                  <RiBuilding4Line size={14} className="shrink-0" aria-hidden />
                  <span className="truncate">{ws.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
              Sites in workspace
            </p>
            <div className="mt-1 max-h-44 space-y-0.5 overflow-y-auto">
              {sitesInActiveWorkspace.length === 0 ? (
                <p className="px-2 py-2 text-xs text-gray-500">No sites yet</p>
              ) : (
                sitesInActiveWorkspace.map((site) => (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => {
                      setActiveSite(site.id);
                      setOpen(false);
                      router.push('/');
                    }}
                    className={`flex w-full items-start gap-2 rounded-md px-2 py-1.5 text-left ${
                      activeSite?.id === site.id
                        ? 'bg-[#00FFB2]/10 text-[#00FFB2]'
                        : 'text-gray-300 hover:bg-[#2A2A2C]'
                    }`}
                  >
                    <RiMapPinLine size={14} className="mt-0.5 shrink-0" aria-hidden />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{site.name}</span>
                      <span className="block truncate text-[11px] text-gray-500">
                        {site.location} · {site.capacityKwp} kWp
                      </span>
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="border-t border-white/5 p-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                router.push('/workspaces');
              }}
              className="w-full rounded-md px-2 py-2 text-left text-sm text-[#00FFB2] hover:bg-[#2A2A2C]"
            >
              Manage workspaces & sites
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
