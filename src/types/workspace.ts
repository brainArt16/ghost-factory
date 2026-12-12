/**
 * Workspace & Site (project) organization for Ghoslar
 * One workspace can contain many sites (solar projects)
 */

export type SiteStatus = 'online' | 'degraded' | 'offline' | 'commissioning';

export interface Site {
  id: string;
  workspaceId: string;
  name: string;
  location: string;
  /** WGS84 latitude */
  lat: number;
  /** WGS84 longitude */
  lng: number;
  capacityKwp: number;
  status: SiteStatus;
  inverterCount: number;
  createdAt: number;
  updatedAt: number;
}

export interface Workspace {
  id: string;
  name: string;
  description: string;
  ownerLabel: string;
  createdAt: number;
  updatedAt: number;
}

export interface WorkspaceState {
  workspaces: Workspace[];
  sites: Site[];
  activeWorkspaceId: string | null;
  activeSiteId: string | null;
}
