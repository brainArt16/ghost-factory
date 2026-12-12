'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Map as LeafletMap, Marker as LeafletMarker } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Site, SiteStatus, Workspace } from '@/types/workspace';
import { RiMap2Line, RiMapPinLine } from '@/components/ui/icons';

const STATUS_COLOR: Record<SiteStatus, string> = {
  online: '#00FFB2',
  degraded: '#F5A524',
  offline: '#ff3366',
  commissioning: '#5B8CFF',
};

function statusLabel(status: SiteStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

interface SitesMapProps {
  sites: Site[];
  workspaces: Workspace[];
  activeSiteId?: string | null;
  onSelectSite?: (siteId: string) => void;
  heightClassName?: string;
}

export function SitesMap({
  sites,
  workspaces,
  activeSiteId,
  onSelectSite,
  heightClassName = 'h-[320px] md:h-[380px]',
}: SitesMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markersRef = useRef<Map<string, LeafletMarker>>(new Map());
  const [mapReady, setMapReady] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const workspaceName = useMemo(() => {
    const map = new Map(workspaces.map((w) => [w.id, w.name]));
    return (workspaceId: string) => map.get(workspaceId) ?? 'Workspace';
  }, [workspaces]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    let cancelled = false;

    (async () => {
      const L = await import('leaflet');
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: true,
        attributionControl: true,
        scrollWheelZoom: false,
      }).setView([-6.3, 36.8], 6);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      mapRef.current = map;
      setMapReady(true);

      requestAnimationFrame(() => map.invalidateSize());
    })();

    return () => {
      cancelled = true;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current.clear();
      mapRef.current?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, []);

  const sitesSignature = useMemo(
    () => sites.map((s) => `${s.id}:${s.lat}:${s.lng}:${s.status}`).join('|'),
    [sites]
  );

  useEffect(() => {
    if (!mapReady || !mapRef.current) return;
    let cancelled = false;

    (async () => {
      const L = await import('leaflet');
      if (cancelled || !mapRef.current) return;
      const map = mapRef.current;

      const keep = new Set(sites.map((s) => s.id));
      markersRef.current.forEach((marker, id) => {
        if (!keep.has(id)) {
          marker.remove();
          markersRef.current.delete(id);
        }
      });

      sites.forEach((site) => {
        const color = STATUS_COLOR[site.status];
        const isActive = site.id === activeSiteId;
        const html = `
          <div style="
            width:${isActive ? 18 : 14}px;
            height:${isActive ? 18 : 14}px;
            border-radius:9999px;
            background:${color};
            border:2px solid ${isActive ? '#fff' : 'rgba(11,11,12,0.9)'};
            box-shadow:0 0 0 ${isActive ? 4 : 2}px ${color}55, 0 2px 8px rgba(0,0,0,0.45);
          "></div>
        `;
        const icon = L.divIcon({
          className: 'ghoslar-site-marker',
          html,
          iconSize: [isActive ? 18 : 14, isActive ? 18 : 14],
          iconAnchor: [isActive ? 9 : 7, isActive ? 9 : 7],
        });

        let marker = markersRef.current.get(site.id);
        if (!marker) {
          marker = L.marker([site.lat, site.lng], { icon }).addTo(map);
          marker.on('click', () => onSelectSite?.(site.id));
          markersRef.current.set(site.id, marker);
        } else {
          marker.setLatLng([site.lat, site.lng]);
          marker.setIcon(icon);
          marker.off('click');
          marker.on('click', () => onSelectSite?.(site.id));
        }

        marker.bindTooltip(
          `<strong>${site.name}</strong><br/>${site.location}<br/>${site.capacityKwp} kWp · ${statusLabel(site.status)}`,
          { direction: 'top', offset: [0, -10], opacity: 0.95 }
        );
      });

      requestAnimationFrame(() => map.invalidateSize());
    })();

    return () => {
      cancelled = true;
    };
  }, [sites, sitesSignature, activeSiteId, mapReady, onSelectSite]);

  useEffect(() => {
    if (!mapReady || !mapRef.current || sites.length === 0) return;
    let cancelled = false;

    (async () => {
      const L = await import('leaflet');
      if (cancelled || !mapRef.current) return;
      const map = mapRef.current;
      if (sites.length === 1) {
        map.setView([sites[0].lat, sites[0].lng], 10, { animate: true });
      } else {
        const bounds = L.latLngBounds(sites.map((s) => [s.lat, s.lng] as [number, number]));
        map.fitBounds(bounds.pad(0.25), { animate: true, maxZoom: 11 });
      }
    })();

    return () => {
      cancelled = true;
    };
    // Fit once when site set / coordinates change — not on active selection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, sitesSignature]);

  return (
    <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <RiMap2Line size={18} className="shrink-0 text-[#00FFB2]" aria-hidden />
          <div>
            <h2 className="text-base md:text-lg font-semibold text-white font-[family-name:var(--font-outfit)]">
              Site Map
            </h2>
            <p className="text-xs text-gray-500">
              {sites.length} site{sites.length === 1 ? '' : 's'} across all workspaces
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px] text-gray-400">
          {(Object.keys(STATUS_COLOR) as SiteStatus[]).map((status) => (
            <span key={status} className="inline-flex items-center gap-1.5">
              <span
                className="inline-block size-2 rounded-full"
                style={{ background: STATUS_COLOR[status] }}
              />
              {statusLabel(status)}
            </span>
          ))}
        </div>
      </div>

      <div className={`grid grid-cols-1 lg:grid-cols-[1fr_240px] ${heightClassName}`}>
        <div className="relative min-h-[240px]">
          <div ref={containerRef} className="absolute inset-0 z-0 bg-[#0B0B0C]" />
          {sites.length === 0 && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#0B0B0C]/80 pointer-events-none">
              <p className="text-sm text-gray-400">No sites to display</p>
            </div>
          )}
        </div>

        <div className="border-t lg:border-t-0 lg:border-l border-white/5 overflow-y-auto custom-scrollbar bg-[#141414]">
          <ul className="divide-y divide-white/5">
            {sites.length === 0 ? (
              <li className="p-4 text-sm text-gray-500">Add sites in Workspaces to plot them here.</li>
            ) : (
              sites.map((site) => {
                const active = site.id === activeSiteId;
                const hovered = site.id === hoveredId;
                return (
                  <li key={site.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSite?.(site.id)}
                      onMouseEnter={() => setHoveredId(site.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`w-full text-left px-3 py-3 transition-colors ${
                        active
                          ? 'bg-[#00FFB2]/10'
                          : hovered
                            ? 'bg-white/5'
                            : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <RiMapPinLine
                          size={16}
                          className="mt-0.5 shrink-0"
                          style={{ color: STATUS_COLOR[site.status] }}
                          aria-hidden
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{site.name}</p>
                          <p className="text-xs text-gray-500 truncate">{site.location}</p>
                          <p className="text-[11px] text-gray-600 mt-0.5 truncate">
                            {workspaceName(site.workspaceId)} · {site.capacityKwp} kWp
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
