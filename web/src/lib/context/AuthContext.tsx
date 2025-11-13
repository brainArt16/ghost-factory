/**
 * AuthContext - Simple authentication management
 * Handles user login/logout with localStorage persistence
 */

'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  plan: 'starter' | 'professional' | 'enterprise';
  company?: string;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Demo users for the simulation
const DEMO_USERS = [
  {
    id: '1',
    name: 'Factory Manager',
    email: 'manager@ghostfactory.com',
    password: 'ghost123',
    role: 'Manager',
    avatar: 'FM',
    plan: 'professional' as const,
    company: 'Ghost Factory Inc.',
  },
  {
    id: '2',
    name: 'System Admin',
    email: 'admin@ghostfactory.com',
    password: 'admin123',
    role: 'Admin',
    avatar: 'SA',
    plan: 'enterprise' as const,
    company: 'Spectral Industries',
  },
  {
    id: '3',
    name: 'Operator',
    email: 'operator@ghostfactory.com',
    password: 'operator123',
    role: 'Operator',
    avatar: 'OP',
    plan: 'starter' as const,
    company: 'Haunted Manufacturing',
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('ghost-factory-user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (e) {
        console.error('Failed to load user data:', e);
        localStorage.removeItem('ghost-factory-user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Find matching user
    const matchedUser = DEMO_USERS.find(
      u => u.email === email && u.password === password
    );

    if (matchedUser) {
      const userData: User = {
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
        avatar: matchedUser.avatar,
        plan: matchedUser.plan,
        company: matchedUser.company,
      };
      
      setUser(userData);
      localStorage.setItem('ghost-factory-user', JSON.stringify(userData));
      return true;
    }

    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('ghost-factory-user');
    router.push('/login');
  }, [router]);

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
