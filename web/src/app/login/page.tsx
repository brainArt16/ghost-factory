/**
 * Login Page - User authentication
 */

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { useAuth } from '@/lib/context/AuthContext';
import { useSound } from '@/lib/context/SoundContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const { playSuccess, playWarning } = useSound();
  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      
      if (success) {
        playSuccess();
        router.push('/');
      } else {
        playWarning();
        setError('Invalid email or password');
      }
    } catch {
      playWarning();
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoAccounts = [
    { email: 'manager@ghostfactory.com', password: 'ghost123', role: 'Manager' },
    { email: 'admin@ghostfactory.com', password: 'admin123', role: 'Admin' },
    { email: 'operator@ghostfactory.com', password: 'operator123', role: 'Operator' },
  ];

  const fillDemoAccount = (email: string, password: string) => {
    setEmail(email);
    setPassword(password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#111111] to-[#0B0B0C] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="text-6xl mb-4"
          >
            👻
          </motion.div>
          <h1 className="text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
            Ghost Factory
          </h1>
          <p className="text-gray-400 text-sm">
            Haunted Industrial Simulation System
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-6 shadow-[0_0_30px_rgba(0,255,178,0.1)]">
          <h2 className="text-xl font-semibold text-white mb-6">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#2A2A2A] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] transition-colors"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-[#0F0F0F] border border-[#2A2A2A] rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-[#00FFB2] transition-colors"
              />
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-900/20 border border-red-500/30 rounded-lg text-red-400 text-sm"
              >
                ⚠️ {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              disabled={isLoading}
              className="w-full"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Demo Accounts */}
          <div className="mt-6 pt-6 border-t border-gray-700">
            <p className="text-xs text-gray-500 mb-3 text-center">
              Demo Accounts (Click to fill)
            </p>
            <div className="space-y-2">
              {demoAccounts.map((account) => (
                <button
                  key={account.email}
                  onClick={() => fillDemoAccount(account.email, account.password)}
                  className="w-full text-left px-3 py-2 bg-[#0F0F0F] border border-[#2A2A2A] rounded-lg hover:border-[#00FFB2]/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-300">{account.email}</div>
                      <div className="text-xs text-gray-500">{account.role}</div>
                    </div>
                    <div className="text-xs text-gray-600 font-mono">
                      {account.password}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-600">
          <p>Ghost Factory Simulator v1.0.0</p>
          <p className="mt-1">Supernatural Industrial Management System</p>
        </div>
      </motion.div>
    </div>
  );
}
