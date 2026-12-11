/**
 * Navbar component - Top navigation bar with branding and controls
 * Requirements: 7.1
 */

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useFactory } from '@/lib/context/FactoryContext';
import { useAuth } from '@/lib/context/AuthContext';
import {
  RiSunLine,
  RiAlertLine,
  RiArrowDownSLine,
  RiSettings3Line,
  RiLogoutBoxRLine,
} from '@/components/ui/icons';
import { WorkspaceSwitcher } from '@/components/workspace';

export function Navbar() {
  const { state } = useFactory();
  const { user, logout } = useAuth();
  const router = useRouter();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);
  
  // Count alerts (machines with health < 30% or failed status)
  const alertCount = Array.from(state.inverters.values()).filter(
    machine => machine.metrics.health < 30 || machine.status === 'offline'
  ).length;

  return (
    <nav className="h-16 bg-[#121212] border-b-2 border-[#00FFB2] flex items-center justify-between px-6">
      {/* Logo and Branding */}
      <div className="flex items-center gap-3 min-w-0">
        <RiSunLine size={28} className="shrink-0 text-[#00FFB2]" aria-hidden />
        <h1 className="text-xl font-bold text-white hidden sm:block">Ghoslar</h1>
        <WorkspaceSwitcher />
      </div>

      {/* System Status Indicator */}
      <div className="flex items-center gap-3 sm:gap-6">
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${
              state.status === 'running'
                ? 'bg-[#00FFB2] shadow-[0_0_8px_rgba(0,255,178,0.6)]'
                : state.status === 'paused'
                ? 'bg-[#ffaa00] shadow-[0_0_8px_rgba(255,170,0,0.6)]'
                : 'bg-[#666666]'
            }`}
          />
          <span className="text-sm text-[#a0a0a0] capitalize">
            {state.status}
          </span>
        </div>

        {/* Alerts Notification Area */}
        {alertCount > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#ff3366]/10 border border-[#ff3366]/30 rounded-md">
            <span className="text-[#ff3366] text-sm font-medium flex items-center gap-1.5">
              <RiAlertLine size={16} className="shrink-0" />
              {alertCount} Alert{alertCount !== 1 ? 's' : ''}
            </span>
          </div>
        )}

        {/* Account Menu */}
        {user ? (
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#2A2A2C] rounded-md hover:bg-[#333333] transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#2dd4bf] flex items-center justify-center text-white text-sm font-medium">
                {user.avatar}
              </div>
              <span className="text-sm text-white hidden sm:inline">{user.name}</span>
              <RiArrowDownSLine size={14} className="shrink-0 text-gray-400" aria-hidden />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg shadow-lg overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-gray-700">
                  <p className="text-sm text-white font-medium">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.email}</p>
                  <p className="text-xs text-[#00FFB2] mt-1">{user.role}</p>
                </div>
                <button
                  onClick={() => {
                    router.push('/settings');
                    setShowUserMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-[#2A2A2C] transition-colors flex items-center gap-2"
                >
                  <RiSettings3Line size={16} className="shrink-0" />
                  Settings
                </button>
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-[#2A2A2C] transition-colors flex items-center gap-2"
                >
                  <RiLogoutBoxRLine size={16} className="shrink-0" />
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => router.push('/login')}
            className="px-4 py-2 bg-[#00FFB2] text-black rounded-md hover:bg-[#00dd99] transition-colors text-sm font-medium"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}