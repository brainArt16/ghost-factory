/**
 * Sidebar component - Collapsible navigation menu with machine list
 * Requirements: 7.2, 7.4, 10.1, 10.2, 10.3, 10.4, 10.5
 */

'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useFactory } from '@/lib/context/FactoryContext';
import { useAuth } from '@/lib/context/AuthContext';
import type { MachineStatus } from '@/types/machine';
import type { RemixIcon } from '@/components/ui/icons';
import {
  RiDashboardLine,
  RiMap2Line,
  RiFlowChart,
  RiBrainLine,
  RiLineChartLine,
  RiSettings3Line,
  RiLogoutBoxRLine,
  RiArrowLeftSLine,
  RiArrowRightSLine,
  RiFolder3Line,
} from '@/components/ui/icons';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

interface NavItem {
  label: string;
  href: string;
  icon: RemixIcon;
}

const navItems: NavItem[] = [
  { label: 'Workspaces', href: '/workspaces', icon: RiFolder3Line },
  { label: 'Overview', href: '/', icon: RiDashboardLine },
  { label: 'Plant Map', href: '/plant', icon: RiMap2Line },
  { label: 'Energy Flow', href: '/flow', icon: RiFlowChart },
  { label: 'Energy Assistant', href: '/assistant', icon: RiBrainLine },
  { label: 'Analytics', href: '/analytics', icon: RiLineChartLine },
  { label: 'Settings', href: '/settings', icon: RiSettings3Line },
];

function getStatusColor(status: MachineStatus): string {
  switch (status) {
    case 'online':
      return 'bg-[#00FFB2]';
    case 'idle':
      return 'bg-[#666666]';
    case 'fault':
      return 'bg-[#ffaa00]';
    case 'offline':
      return 'bg-[#ff3366]';
    default:
      return 'bg-[#666666]';
  }
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const { state, selectedMachineId, selectMachine } = useFactory();
  const { logout } = useAuth();
  
  const machines = Array.from(state.inverters.values());

  return (
    <aside
      className={`h-full bg-[#1C1C1E] border-r border-[#00FFB2]/20 transition-all duration-300 flex flex-col ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Toggle Button */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-[#00FFB2]/20">
        {!collapsed && (
          <span className="text-sm font-medium text-[#a0a0a0]">Navigation</span>
        )}
        <button
          onClick={onToggle}
          className="p-2 hover:bg-[#2A2A2C] rounded-md transition-colors text-[#a0a0a0] hover:text-[#00FFB2]"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <RiArrowRightSLine size={18} aria-hidden />
          ) : (
            <RiArrowLeftSLine size={18} aria-hidden />
          )}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={true}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-all ${
                    isActive
                      ? 'bg-[#00FFB2]/10 text-[#00FFB2] shadow-[0_0_10px_rgba(0,255,178,0.2)]'
                      : 'text-[#a0a0a0] hover:bg-[#2A2A2C] hover:text-[#00FFB2]'
                  }`}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={18} className="shrink-0" aria-hidden />
                  {!collapsed && (
                    <span className="text-sm font-medium">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
          
          {/* Logout Button */}
          <li>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-[#a0a0a0] hover:bg-[#2A2A2C] hover:text-[#ff3366]"
              title={collapsed ? 'Logout' : undefined}
            >
              <RiLogoutBoxRLine size={18} className="shrink-0" aria-hidden />
              {!collapsed && (
                <span className="text-sm font-medium">Logout</span>
              )}
            </button>
          </li>
        </ul>

        {/* Machine List Section */}
        {!collapsed && machines.length > 0 && (
          <div className="mt-6 px-2">
            <div className="px-3 py-2">
              <h3 className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
                Inverters
              </h3>
            </div>
            <ul className="space-y-1">
              {machines.map((machine) => (
                <li key={machine.id}>
                  <button
                    onClick={() => selectMachine(machine.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-left ${
                      selectedMachineId === machine.id
                        ? 'bg-[#2A2A2C] text-white'
                        : 'text-[#a0a0a0] hover:bg-[#2A2A2C] hover:text-[#00FFB2]'
                    }`}
                  >
                    {/* Status Badge */}
                    <div
                      className={`w-2 h-2 rounded-full ${getStatusColor(
                        machine.status
                      )} ${
                        machine.status === 'online'
                          ? 'shadow-[0_0_6px_rgba(0,255,178,0.6)]'
                          : ''
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {machine.name}
                      </div>
                      <div className="text-xs text-[#666666] capitalize">
                        {machine.type}
                      </div>
                    </div>
                    {/* Health indicator */}
                    <div className="text-xs text-[#666666]">
                      {Math.round(machine.metrics.health)}%
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </aside>
  );
}