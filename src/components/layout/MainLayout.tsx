/**
 * MainLayout component - Wraps pages with Navbar and Sidebar
 * Requirements: 7.1, 7.2
 */

'use client';

import { useState, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { FloatingAIChat } from '@/components/ai-chat';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  return (
    <ProtectedRoute>
      <div className="h-screen flex flex-col bg-[#0a0a0a]">
        {/* Navbar */}
        <Navbar />

        {/* Main content area with sidebar */}
        <div className="flex-1 flex overflow-hidden">
          {/* Sidebar */}
          <Sidebar collapsed={sidebarCollapsed} onToggle={handleToggleSidebar} />

          {/* Main content */}
          <main className="flex-1 overflow-auto relative">
            {children}
          </main>
        </div>

        {/* Floating AI Chat - Available on all pages */}
        <FloatingAIChat />
      </div>
    </ProtectedRoute>
  );
}
