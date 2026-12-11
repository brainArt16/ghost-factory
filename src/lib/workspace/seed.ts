import type { Site, Workspace } from '@/types/workspace';

function id(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}

const now = Date.now();

export const SEED_WORKSPACES: Workspace[] = [
  {
    id: 'ws-coastal',
    name: 'Coastal Portfolio',
    description: 'Residential and C&I sites along the east coast',
    ownerLabel: 'Ghoslar Energy',
    createdAt: now - 86_400_000 * 40,
    updatedAt: now - 86_400_000 * 2,
  },
  {
    id: 'ws-inland',
    name: 'Inland Utility',
    description: 'Utility-scale and community solar projects',
    ownerLabel: 'Ghoslar Partners',
    createdAt: now - 86_400_000 * 90,
    updatedAt: now - 86_400_000 * 5,
  },
];

export const SEED_SITES: Site[] = [
  {
    id: 'site-harbor',
    workspaceId: 'ws-coastal',
    name: 'Harbor Rooftop',
    location: 'Dar es Salaam · Ilala',
    capacityKwp: 48,
    status: 'online',
    inverterCount: 3,
    createdAt: now - 86_400_000 * 30,
    updatedAt: now,
  },
  {
    id: 'site-marina',
    workspaceId: 'ws-coastal',
    name: 'Marina Retail',
    location: 'Dar es Salaam · Kinondoni',
    capacityKwp: 120,
    status: 'degraded',
    inverterCount: 6,
    createdAt: now - 86_400_000 * 20,
    updatedAt: now,
  },
  {
    id: 'site-beach',
    workspaceId: 'ws-coastal',
    name: 'Beach Villa Array',
    location: 'Bagamoyo',
    capacityKwp: 18,
    status: 'online',
    inverterCount: 2,
    createdAt: now - 86_400_000 * 12,
    updatedAt: now,
  },
  {
    id: 'site-ridge',
    workspaceId: 'ws-inland',
    name: 'Ridge Community Solar',
    location: 'Morogoro',
    capacityKwp: 500,
    status: 'online',
    inverterCount: 12,
    createdAt: now - 86_400_000 * 60,
    updatedAt: now,
  },
  {
    id: 'site-plateau',
    workspaceId: 'ws-inland',
    name: 'Plateau Substation Feed',
    location: 'Dodoma',
    capacityKwp: 850,
    status: 'commissioning',
    inverterCount: 18,
    createdAt: now - 86_400_000 * 8,
    updatedAt: now,
  },
];

export function createWorkspace(partial: {
  name: string;
  description?: string;
  ownerLabel?: string;
}): Workspace {
  const t = Date.now();
  return {
    id: id('ws'),
    name: partial.name.trim(),
    description: partial.description?.trim() || '',
    ownerLabel: partial.ownerLabel?.trim() || 'Ghoslar',
    createdAt: t,
    updatedAt: t,
  };
}

export function createSite(partial: {
  workspaceId: string;
  name: string;
  location?: string;
  capacityKwp?: number;
  inverterCount?: number;
}): Site {
  const t = Date.now();
  return {
    id: id('site'),
    workspaceId: partial.workspaceId,
    name: partial.name.trim(),
    location: partial.location?.trim() || 'Unspecified',
    capacityKwp: partial.capacityKwp ?? 20,
    status: 'commissioning',
    inverterCount: partial.inverterCount ?? 2,
    createdAt: t,
    updatedAt: t,
  };
}
