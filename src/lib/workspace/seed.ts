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
    lat: -6.8235,
    lng: 39.2695,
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
    lat: -6.7792,
    lng: 39.2478,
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
    lat: -6.4425,
    lng: 38.9048,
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
    lat: -6.8278,
    lng: 37.6612,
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
    lat: -6.163,
    lng: 35.7516,
    capacityKwp: 850,
    status: 'commissioning',
    inverterCount: 18,
    createdAt: now - 86_400_000 * 8,
    updatedAt: now,
  },
];

/** Default pin when a new site has no coords (Dar es Salaam center). */
export const DEFAULT_SITE_COORDS = { lat: -6.7924, lng: 39.2083 };

const LOCATION_COORDS: { match: RegExp; lat: number; lng: number }[] = [
  { match: /ilala/i, lat: -6.8235, lng: 39.2695 },
  { match: /kinondoni/i, lat: -6.7792, lng: 39.2478 },
  { match: /bagamoyo/i, lat: -6.4425, lng: 38.9048 },
  { match: /morogoro/i, lat: -6.8278, lng: 37.6612 },
  { match: /dodoma/i, lat: -6.163, lng: 35.7516 },
  { match: /dar\s*es\s*salaam|dar\b/i, lat: -6.7924, lng: 39.2083 },
  { match: /arusha/i, lat: -3.3869, lng: 36.683 },
  { match: /mwanza/i, lat: -2.5164, lng: 32.917 },
];

export function resolveSiteCoords(
  location?: string,
  lat?: number,
  lng?: number
): { lat: number; lng: number } {
  if (typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng)) {
    return { lat, lng };
  }
  const text = location?.trim() ?? '';
  for (const entry of LOCATION_COORDS) {
    if (entry.match.test(text)) return { lat: entry.lat, lng: entry.lng };
  }
  // Slight jitter so stacked unknown sites remain clickable
  const jitter = () => (Math.random() - 0.5) * 0.04;
  return {
    lat: DEFAULT_SITE_COORDS.lat + jitter(),
    lng: DEFAULT_SITE_COORDS.lng + jitter(),
  };
}

/** Backfill lat/lng for sites persisted before coordinates existed. */
export function ensureSiteCoords(site: Site): Site {
  if (typeof site.lat === 'number' && typeof site.lng === 'number') return site;
  const fromSeed = SEED_SITES.find((s) => s.id === site.id);
  if (fromSeed) {
    return { ...site, lat: fromSeed.lat, lng: fromSeed.lng };
  }
  const coords = resolveSiteCoords(site.location);
  return { ...site, ...coords };
}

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
  lat?: number;
  lng?: number;
}): Site {
  const t = Date.now();
  const coords = resolveSiteCoords(partial.location, partial.lat, partial.lng);
  return {
    id: id('site'),
    workspaceId: partial.workspaceId,
    name: partial.name.trim(),
    location: partial.location?.trim() || 'Unspecified',
    lat: coords.lat,
    lng: coords.lng,
    capacityKwp: partial.capacityKwp ?? 20,
    status: 'commissioning',
    inverterCount: partial.inverterCount ?? 2,
    createdAt: t,
    updatedAt: t,
  };
}
