/**
 * WorkspaceContext — workspaces contain multiple sites (projects)
 */

'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { Site, Workspace } from '@/types/workspace';
import {
  SEED_SITES,
  SEED_WORKSPACES,
  createSite,
  createWorkspace,
  ensureSiteCoords,
  resolveSiteCoords,
} from '@/lib/workspace/seed';

const STORAGE_KEY = 'ghoslar-workspaces-v1';

interface PersistedState {
  workspaces: Workspace[];
  sites: Site[];
  activeWorkspaceId: string | null;
  activeSiteId: string | null;
}

interface WorkspaceContextValue {
  workspaces: Workspace[];
  sites: Site[];
  activeWorkspace: Workspace | null;
  activeSite: Site | null;
  sitesInActiveWorkspace: Site[];
  isReady: boolean;
  setActiveWorkspace: (workspaceId: string | null) => void;
  setActiveSite: (siteId: string | null) => void;
  addWorkspace: (input: { name: string; description?: string; ownerLabel?: string }) => Workspace;
  updateWorkspace: (id: string, patch: Partial<Pick<Workspace, 'name' | 'description' | 'ownerLabel'>>) => void;
  removeWorkspace: (id: string) => void;
  addSite: (input: {
    workspaceId: string;
    name: string;
    location?: string;
    capacityKwp?: number;
    inverterCount?: number;
    lat?: number;
    lng?: number;
  }) => Site;
  updateSite: (
    id: string,
    patch: Partial<
      Pick<Site, 'name' | 'location' | 'capacityKwp' | 'status' | 'inverterCount' | 'lat' | 'lng'>
    >
  ) => void;
  removeSite: (id: string) => void;
  sitesForWorkspace: (workspaceId: string) => Site[];
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

function loadState(): PersistedState {
  if (typeof window === 'undefined') {
    return {
      workspaces: SEED_WORKSPACES,
      sites: SEED_SITES,
      activeWorkspaceId: SEED_WORKSPACES[0]?.id ?? null,
      activeSiteId: SEED_SITES[0]?.id ?? null,
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        workspaces: SEED_WORKSPACES,
        sites: SEED_SITES,
        activeWorkspaceId: SEED_WORKSPACES[0]?.id ?? null,
        activeSiteId: SEED_SITES.find((s) => s.workspaceId === SEED_WORKSPACES[0]?.id)?.id ?? null,
      };
    }
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed.workspaces?.length) {
      return {
        workspaces: SEED_WORKSPACES,
        sites: SEED_SITES,
        activeWorkspaceId: SEED_WORKSPACES[0]?.id ?? null,
        activeSiteId: SEED_SITES[0]?.id ?? null,
      };
    }
    return {
      ...parsed,
      sites: (parsed.sites ?? []).map(ensureSiteCoords),
    };
  } catch {
    return {
      workspaces: SEED_WORKSPACES,
      sites: SEED_SITES,
      activeWorkspaceId: SEED_WORKSPACES[0]?.id ?? null,
      activeSiteId: SEED_SITES[0]?.id ?? null,
    };
  }
}

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [sites, setSites] = useState<Site[]>([]);
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string | null>(null);
  const [activeSiteId, setActiveSiteId] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const state = loadState();
    setWorkspaces(state.workspaces);
    setSites(state.sites);
    setActiveWorkspaceId(state.activeWorkspaceId);
    setActiveSiteId(state.activeSiteId);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    const payload: PersistedState = {
      workspaces,
      sites,
      activeWorkspaceId,
      activeSiteId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('Failed to persist workspaces', e);
    }
  }, [workspaces, sites, activeWorkspaceId, activeSiteId, isReady]);

  const setActiveWorkspace = useCallback(
    (workspaceId: string | null) => {
      setActiveWorkspaceId(workspaceId);
      if (!workspaceId) {
        setActiveSiteId(null);
        return;
      }
      setActiveSiteId((prev) => {
        const stillValid = sites.some((s) => s.id === prev && s.workspaceId === workspaceId);
        if (stillValid) return prev;
        return sites.find((s) => s.workspaceId === workspaceId)?.id ?? null;
      });
    },
    [sites]
  );

  const setActiveSite = useCallback(
    (siteId: string | null) => {
      setActiveSiteId(siteId);
      if (!siteId) return;
      const site = sites.find((s) => s.id === siteId);
      if (site) setActiveWorkspaceId(site.workspaceId);
    },
    [sites]
  );

  const addWorkspace = useCallback(
    (input: { name: string; description?: string; ownerLabel?: string }) => {
      const ws = createWorkspace(input);
      setWorkspaces((prev) => [...prev, ws]);
      setActiveWorkspaceId(ws.id);
      setActiveSiteId(null);
      return ws;
    },
    []
  );

  const updateWorkspace = useCallback(
    (id: string, patch: Partial<Pick<Workspace, 'name' | 'description' | 'ownerLabel'>>) => {
      setWorkspaces((prev) =>
        prev.map((w) => (w.id === id ? { ...w, ...patch, updatedAt: Date.now() } : w))
      );
    },
    []
  );

  const removeWorkspace = useCallback((id: string) => {
    setSites((prev) => {
      const remaining = prev.filter((s) => s.workspaceId !== id);
      setActiveSiteId((curr) => {
        if (!curr) return null;
        return remaining.some((s) => s.id === curr) ? curr : null;
      });
      return remaining;
    });
    setWorkspaces((prev) => prev.filter((w) => w.id !== id));
    setActiveWorkspaceId((curr) => (curr === id ? null : curr));
  }, []);

  const addSite = useCallback(
    (input: {
      workspaceId: string;
      name: string;
      location?: string;
      capacityKwp?: number;
      inverterCount?: number;
      lat?: number;
      lng?: number;
    }) => {
      const site = createSite(input);
      setSites((prev) => [...prev, site]);
      setActiveWorkspaceId(site.workspaceId);
      setActiveSiteId(site.id);
      return site;
    },
    []
  );

  const updateSite = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<Site, 'name' | 'location' | 'capacityKwp' | 'status' | 'inverterCount' | 'lat' | 'lng'>
      >
    ) => {
      setSites((prev) =>
        prev.map((s) => {
          if (s.id !== id) return s;
          const next = { ...s, ...patch, updatedAt: Date.now() };
          if (patch.location !== undefined && patch.lat === undefined && patch.lng === undefined) {
            const coords = resolveSiteCoords(patch.location);
            return { ...next, ...coords };
          }
          return next;
        })
      );
    },
    []
  );

  const removeSite = useCallback((id: string) => {
    setSites((prev) => prev.filter((s) => s.id !== id));
    setActiveSiteId((curr) => (curr === id ? null : curr));
  }, []);

  const sitesForWorkspace = useCallback(
    (workspaceId: string) => sites.filter((s) => s.workspaceId === workspaceId),
    [sites]
  );

  const activeWorkspace = useMemo(
    () => workspaces.find((w) => w.id === activeWorkspaceId) ?? null,
    [workspaces, activeWorkspaceId]
  );

  const activeSite = useMemo(() => {
    const site = sites.find((s) => s.id === activeSiteId) ?? null;
    if (site && activeWorkspaceId && site.workspaceId !== activeWorkspaceId) return null;
    return site;
  }, [sites, activeSiteId, activeWorkspaceId]);

  const sitesInActiveWorkspace = useMemo(
    () => (activeWorkspaceId ? sites.filter((s) => s.workspaceId === activeWorkspaceId) : []),
    [sites, activeWorkspaceId]
  );

  // Keep activeSite valid when workspace/sites change
  useEffect(() => {
    if (!isReady) return;
    if (activeSiteId && !sites.some((s) => s.id === activeSiteId)) {
      setActiveSiteId(
        activeWorkspaceId
          ? sites.find((s) => s.workspaceId === activeWorkspaceId)?.id ?? null
          : null
      );
    }
  }, [sites, activeSiteId, activeWorkspaceId, isReady]);

  const value: WorkspaceContextValue = {
    workspaces,
    sites,
    activeWorkspace,
    activeSite,
    sitesInActiveWorkspace,
    isReady,
    setActiveWorkspace,
    setActiveSite,
    addWorkspace,
    updateWorkspace,
    removeWorkspace,
    addSite,
    updateSite,
    removeSite,
    sitesForWorkspace,
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error('useWorkspace must be used within a WorkspaceProvider');
  return ctx;
}
