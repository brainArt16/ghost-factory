/**
 * Workspaces — manage portfolios; each workspace holds multiple sites
 */

'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout/MainLayout';
import { useWorkspace } from '@/lib/context/WorkspaceContext';
import type { SiteStatus } from '@/types/workspace';
import {
  RiFolder3Line,
  RiAddLine,
  RiMapPinLine,
  RiBuilding4Line,
  RiDeleteBinLine,
} from '@/components/ui/icons';

function statusColor(status: SiteStatus) {
  switch (status) {
    case 'online':
      return 'text-[#00FFB2]';
    case 'degraded':
      return 'text-[#ffaa00]';
    case 'offline':
      return 'text-[#ff3366]';
    default:
      return 'text-[#5CE1E6]';
  }
}

export default function WorkspacesPage() {
  const router = useRouter();
  const {
    workspaces,
    sites,
    activeWorkspace,
    setActiveWorkspace,
    setActiveSite,
    addWorkspace,
    addSite,
    removeWorkspace,
    removeSite,
    sitesForWorkspace,
  } = useWorkspace();

  const [wsName, setWsName] = useState('');
  const [wsDesc, setWsDesc] = useState('');
  const [siteName, setSiteName] = useState('');
  const [siteLocation, setSiteLocation] = useState('');
  const [siteCapacity, setSiteCapacity] = useState('30');
  const [targetWorkspaceId, setTargetWorkspaceId] = useState<string>('');

  const selectedWsId = targetWorkspaceId || activeWorkspace?.id || workspaces[0]?.id || '';

  const selectedSites = useMemo(
    () => (selectedWsId ? sitesForWorkspace(selectedWsId) : []),
    [selectedWsId, sitesForWorkspace]
  );

  const handleCreateWorkspace = () => {
    if (!wsName.trim()) return;
    const ws = addWorkspace({ name: wsName, description: wsDesc });
    setWsName('');
    setWsDesc('');
    setTargetWorkspaceId(ws.id);
  };

  const handleCreateSite = () => {
    if (!siteName.trim() || !selectedWsId) return;
    const site = addSite({
      workspaceId: selectedWsId,
      name: siteName,
      location: siteLocation,
      capacityKwp: Number(siteCapacity) || 20,
    });
    setSiteName('');
    setSiteLocation('');
    setSiteCapacity('30');
    setActiveSite(site.id);
  };

  return (
    <MainLayout>
      <div className="h-full overflow-auto bg-gradient-to-b from-[#111111] to-[#0B0B0C] p-4 md:p-6">
        <div className="mb-6">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-white md:text-3xl font-[family-name:var(--font-outfit)]">
            <RiFolder3Line size={28} className="shrink-0 text-[#00FFB2]" aria-hidden />
            Workspaces
          </h1>
          <p className="mt-1 text-sm text-gray-400">
            Group multiple sites (projects) under a single workspace portfolio
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Workspaces list */}
          <section className="rounded-2xl border border-[#00FFB2]/20 bg-[#141416] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Portfolios</h2>
              <span className="text-xs text-gray-500">{workspaces.length} workspaces</span>
            </div>

            <div className="mb-4 space-y-2">
              {workspaces.map((ws) => {
                const count = sites.filter((s) => s.workspaceId === ws.id).length;
                const selected = selectedWsId === ws.id;
                return (
                  <div
                    key={ws.id}
                    className={`rounded-xl border p-3 ${
                      selected
                        ? 'border-[#00FFB2]/50 bg-[#00FFB2]/5'
                        : 'border-white/10 bg-[#1A1A1A]'
                    }`}
                  >
                    <button
                      type="button"
                      className="w-full text-left"
                      onClick={() => {
                        setTargetWorkspaceId(ws.id);
                        setActiveWorkspace(ws.id);
                      }}
                    >
                      <div className="flex items-start gap-2">
                        <RiBuilding4Line
                          size={18}
                          className={`mt-0.5 shrink-0 ${selected ? 'text-[#00FFB2]' : 'text-gray-400'}`}
                          aria-hidden
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-white">{ws.name}</p>
                          <p className="text-xs text-gray-500">
                            {ws.description || 'No description'} · {count} site
                            {count === 1 ? '' : 's'}
                          </p>
                        </div>
                      </div>
                    </button>
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete workspace “${ws.name}” and all its sites?`)) {
                            removeWorkspace(ws.id);
                          }
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-red-400 hover:bg-red-500/10"
                      >
                        <RiDeleteBinLine size={14} aria-hidden />
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-dashed border-[#00FFB2]/25 p-3">
              <p className="mb-2 text-sm font-medium text-gray-300">New workspace</p>
              <input
                value={wsName}
                onChange={(e) => setWsName(e.target.value)}
                placeholder="Workspace name"
                className="mb-2 w-full rounded-md border border-white/10 bg-[#0B0B0C] px-3 py-2 text-sm text-white"
              />
              <input
                value={wsDesc}
                onChange={(e) => setWsDesc(e.target.value)}
                placeholder="Description (optional)"
                className="mb-3 w-full rounded-md border border-white/10 bg-[#0B0B0C] px-3 py-2 text-sm text-white"
              />
              <button
                type="button"
                onClick={handleCreateWorkspace}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#00FFB2] px-3 py-2 text-sm font-medium text-black"
              >
                <RiAddLine size={16} aria-hidden />
                Add workspace
              </button>
            </div>
          </section>

          {/* Sites in selected workspace */}
          <section className="rounded-2xl border border-[#00FFB2]/20 bg-[#141416] p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">Sites</h2>
              <span className="truncate text-xs text-gray-500">
                {workspaces.find((w) => w.id === selectedWsId)?.name ?? 'Select a workspace'}
              </span>
            </div>

            <div className="mb-4 space-y-2">
              {selectedSites.length === 0 ? (
                <p className="rounded-lg border border-white/5 bg-[#1A1A1A] px-3 py-6 text-center text-sm text-gray-500">
                  No sites in this workspace yet
                </p>
              ) : (
                selectedSites.map((site) => (
                  <div
                    key={site.id}
                    className="rounded-xl border border-white/10 bg-[#1A1A1A] p-3"
                  >
                    <div className="flex items-start gap-2">
                      <RiMapPinLine size={18} className="mt-0.5 shrink-0 text-[#5CE1E6]" aria-hidden />
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-white">{site.name}</p>
                        <p className="text-xs text-gray-500">
                          {site.location} · {site.capacityKwp} kWp · {site.inverterCount} inverters
                        </p>
                        <p className={`mt-1 text-xs capitalize ${statusColor(site.status)}`}>
                          {site.status}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveWorkspace(site.workspaceId);
                          setActiveSite(site.id);
                          router.push('/');
                        }}
                        className="rounded-md bg-[#00FFB2]/15 px-3 py-1.5 text-xs font-medium text-[#00FFB2]"
                      >
                        Open site
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete site “${site.name}”?`)) removeSite(site.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs text-red-400 hover:bg-red-500/10"
                      >
                        <RiDeleteBinLine size={14} aria-hidden />
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="rounded-xl border border-dashed border-[#5CE1E6]/25 p-3">
              <p className="mb-2 text-sm font-medium text-gray-300">Add site to workspace</p>
              <input
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                placeholder="Site name"
                className="mb-2 w-full rounded-md border border-white/10 bg-[#0B0B0C] px-3 py-2 text-sm text-white"
              />
              <input
                value={siteLocation}
                onChange={(e) => setSiteLocation(e.target.value)}
                placeholder="Location"
                className="mb-2 w-full rounded-md border border-white/10 bg-[#0B0B0C] px-3 py-2 text-sm text-white"
              />
              <input
                value={siteCapacity}
                onChange={(e) => setSiteCapacity(e.target.value)}
                placeholder="Capacity kWp"
                type="number"
                min={1}
                className="mb-3 w-full rounded-md border border-white/10 bg-[#0B0B0C] px-3 py-2 text-sm text-white"
              />
              <button
                type="button"
                onClick={handleCreateSite}
                disabled={!selectedWsId}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#5CE1E6] px-3 py-2 text-sm font-medium text-black disabled:opacity-40"
              >
                <RiAddLine size={16} aria-hidden />
                Add site
              </button>
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
