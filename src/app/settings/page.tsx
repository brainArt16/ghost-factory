/**
 * Settings Page - Application Configuration & Preferences
 * Requirements: 10.2
 */

'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import Button from '@/components/ui/Button';
import { useSimulation } from '@/lib/context/SimulationContext';
import { useFactory } from '@/lib/context/FactoryContext';
import { useSound } from '@/lib/context/SoundContext';
import type { RemixIcon } from '@/components/ui/icons';
import {
  RiSettings3Line,
  RiUserLine,
  RiPaletteLine,
  RiBankCardLine,
  RiBox3Line,
  RiSaveLine,
  RiInformationLine,
  RiLockLine,
  RiShieldKeyholeLine,
  RiSmartphoneLine,
  RiAlertLine,
  RiVolumeUpLine,
  RiSparklingLine,
  RiDeleteBinLine,
  RiAddLine,
  RiLightbulbLine,
  RiPhoneLine,
  RiCheckLine,
  RiCloseLine,
} from '@/components/ui/icons';

type SettingsCategory = 'account' | 'simulation' | 'visual' | 'billing' | 'plans' | 'session' | 'about';

export default function SettingsPage() {
  const { clearSession, newSession, isRunning } = useSimulation();
  const { state } = useFactory();
  const { enabled: soundEnabled, volume: soundVolume, setEnabled: setSoundEnabled, setVolume: setSoundVolume, playSuccess, playButtonClick } = useSound();
  
  const [activeCategory, setActiveCategory] = useState<SettingsCategory>('account');
  const [updateInterval, setUpdateInterval] = useState(5);
  const [failureRate, setFailureRate] = useState(30);
  const [repairRate, setRepairRate] = useState(50);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('ghoslar-settings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        setUpdateInterval(settings.updateInterval ?? 5);
        setFailureRate(settings.failureRate ?? 30);
        setRepairRate(settings.repairRate ?? 50);
        setAnimationsEnabled(settings.animationsEnabled ?? true);
      } catch (e) {
        console.error('Failed to load settings:', e);
      }
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    const settings = {
      updateInterval,
      failureRate,
      repairRate,
      animationsEnabled,
    };
    localStorage.setItem('ghoslar-settings', JSON.stringify(settings));
  };

  useEffect(() => {
    saveSettings();
  }, [updateInterval, failureRate, repairRate, animationsEnabled]);

  const handleClearSession = () => {
    clearSession();
    setShowConfirmClear(false);
  };

  const handleNewSession = () => {
    newSession();
  };

  const categories: { id: SettingsCategory; label: string; icon: RemixIcon }[] = [
    { id: 'account', label: 'Account', icon: RiUserLine },
    { id: 'simulation', label: 'Simulation', icon: RiSettings3Line },
    { id: 'visual', label: 'Visual', icon: RiPaletteLine },
    { id: 'billing', label: 'Billing', icon: RiBankCardLine },
    { id: 'plans', label: 'Plans', icon: RiBox3Line },
    { id: 'session', label: 'Session', icon: RiSaveLine },
    { id: 'about', label: 'About', icon: RiInformationLine },
  ];

  return (
    <MainLayout>
      <div className="min-h-screen bg-gradient-to-b from-[#111111] to-[#0B0B0C] text-gray-200 p-4 md:p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-outfit)] flex items-center gap-2">
            <RiSettings3Line size={28} className="shrink-0" aria-hidden />
            Settings & Configuration
          </h1>
          <p className="text-gray-400 text-sm">
            Customize your Ghoslar plant portal
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Category Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            {/* Account Settings */}
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-4 mb-4">
              <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                <RiUserLine size={16} className="shrink-0" aria-hidden />
                Account
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('account')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'account'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiUserLine size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Profile & Security
                </button>
              </div>
            </div>

            {/* App Settings */}
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-4 mb-4">
              <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                <RiSettings3Line size={16} className="shrink-0" aria-hidden />
                Application
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('simulation')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'simulation'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiSettings3Line size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Simulation
                </button>
                <button
                  onClick={() => setActiveCategory('visual')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'visual'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiPaletteLine size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Visual & Sound
                </button>
                <button
                  onClick={() => setActiveCategory('session')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'session'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiSaveLine size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Session Data
                </button>
              </div>
            </div>

            {/* Billing & Plans */}
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-4 mb-4">
              <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                <RiBankCardLine size={16} className="shrink-0" aria-hidden />
                Billing
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('billing')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'billing'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiBankCardLine size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Invoices & Usage
                </button>
                <button
                  onClick={() => setActiveCategory('plans')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'plans'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiBox3Line size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  Plans & Pricing
                </button>
              </div>
            </div>

            {/* About */}
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-4">
              <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                <RiInformationLine size={16} className="shrink-0" aria-hidden />
                Information
              </h2>
              <div className="space-y-2">
                <button
                  onClick={() => setActiveCategory('about')}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                    activeCategory === 'about'
                      ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                      : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                  }`}
                >
                  <RiInformationLine size={18} className="shrink-0 mr-2 inline" aria-hidden />
                  About
                </button>
              </div>
            </div>
          </motion.div>

          {/* Settings Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-6">
              {/* Account Settings */}
              {activeCategory === 'account' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Account Settings</h2>
                  
                  {/* Profile Information */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Profile Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          defaultValue="Factory Manager"
                          className="w-full px-4 py-2 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00FFB2] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          defaultValue="owner@ghoslar.com"
                          className="w-full px-4 py-2 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00FFB2] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          defaultValue="Ghoslar Energy"
                          className="w-full px-4 py-2 bg-[#0a0a0a] border border-gray-700 rounded-lg text-white focus:outline-none focus:border-[#00FFB2] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Security
                    </h3>
                    <div className="space-y-3">
                      <Button variant="secondary" className="w-full">
                        <span className="flex items-center justify-center gap-2">
                          <RiLockLine size={18} className="shrink-0" aria-hidden />
                          Change Password
                        </span>
                      </Button>
                      <Button variant="secondary" className="w-full">
                        <span className="flex items-center justify-center gap-2">
                          <RiShieldKeyholeLine size={18} className="shrink-0" aria-hidden />
                          Enable Two-Factor Authentication
                        </span>
                      </Button>
                      <Button variant="secondary" className="w-full">
                        <span className="flex items-center justify-center gap-2">
                          <RiSmartphoneLine size={18} className="shrink-0" aria-hidden />
                          Manage Connected Devices
                        </span>
                      </Button>
                    </div>
                  </div>

                  {/* Notifications */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Notifications
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-gray-300">Email Notifications</div>
                          <div className="text-xs text-gray-500">Receive updates via email</div>
                        </div>
                        <button className="relative w-14 h-7 rounded-full bg-[#00FFB2]">
                          <span className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full transition-transform translate-x-0" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-gray-300">Inverter Alerts</div>
                          <div className="text-xs text-gray-500">Get notified of faults</div>
                        </div>
                        <button className="relative w-14 h-7 rounded-full bg-[#00FFB2]">
                          <span className="absolute top-1 right-1 w-5 h-5 bg-white rounded-full transition-transform translate-x-0" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <Button variant="primary" className="w-full">
                    <span className="flex items-center justify-center gap-2">
                      <RiSaveLine size={18} className="shrink-0" aria-hidden />
                      Save Changes
                    </span>
                  </Button>
                </div>
              )}

              {/* Simulation Settings */}
              {activeCategory === 'simulation' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Simulation Parameters</h2>
                  
                  {/* Update Interval */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Update Interval: {updateInterval}s
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      step="1"
                      value={updateInterval}
                      onChange={(e) => setUpdateInterval(Number(e.target.value))}
                      className="w-full h-2 bg-[#0F0F0F] rounded-lg appearance-none cursor-pointer accent-[#00FFB2]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      How often the simulation updates (1-10 seconds)
                    </p>
                  </div>

                  {/* Failure Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Inverter Fault Rate: {failureRate}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={failureRate}
                      onChange={(e) => setFailureRate(Number(e.target.value))}
                      className="w-full h-2 bg-[#0F0F0F] rounded-lg appearance-none cursor-pointer accent-[#FF6B6B]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Probability of inverter faults occurring in simulation
                    </p>
                  </div>

                  {/* Repair Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Recovery Rate: {repairRate}%
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      value={repairRate}
                      onChange={(e) => setRepairRate(Number(e.target.value))}
                      className="w-full h-2 bg-[#0F0F0F] rounded-lg appearance-none cursor-pointer accent-[#00FFB2]"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      How effectively energy assistants recover from faults
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-sm text-yellow-400 flex items-center gap-2">
                      <RiAlertLine size={18} className="shrink-0" aria-hidden />
                      Note: Changes will apply to new sessions
                    </p>
                  </div>
                </div>
              )}

              {/* Visual Settings */}
              {activeCategory === 'visual' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Visual Preferences</h2>
                  
                  {/* Animations Toggle */}
                  <div className="flex items-center justify-between p-4 bg-[#0F0F0F] rounded-lg">
                    <div>
                      <h3 className="text-sm font-medium text-gray-300">Enable Animations</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Smooth transitions and motion effects
                      </p>
                    </div>
                    <button
                      onClick={() => setAnimationsEnabled(!animationsEnabled)}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        animationsEnabled ? 'bg-[#00FFB2]' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          animationsEnabled ? 'translate-x-7' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Sound Toggle */}
                  <div className="flex items-center justify-between p-4 bg-[#0F0F0F] rounded-lg">
                    <div>
                      <h3 className="text-sm font-medium text-gray-300">Enable Sound Effects</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        Audio feedback for events and actions
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setSoundEnabled(!soundEnabled);
                        if (!soundEnabled) {
                          playSuccess();
                        }
                      }}
                      className={`relative w-14 h-7 rounded-full transition-colors ${
                        soundEnabled ? 'bg-[#00FFB2]' : 'bg-gray-600'
                      }`}
                    >
                      <span
                        className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                          soundEnabled ? 'translate-x-7' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Sound Volume */}
                  {soundEnabled && (
                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Volume: {Math.round(soundVolume * 100)}%
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="5"
                        value={soundVolume * 100}
                        onChange={(e) => setSoundVolume(Number(e.target.value) / 100)}
                        className="w-full h-2 bg-[#0F0F0F] rounded-lg appearance-none cursor-pointer accent-[#00FFB2]"
                      />
                      <div className="flex gap-2 mt-3">
                        <Button
                          onClick={playButtonClick}
                          variant="secondary"
                          className="text-xs"
                        >
                          <span className="flex items-center gap-1.5">
                            <RiVolumeUpLine size={16} className="shrink-0" aria-hidden />
                            Test Click
                          </span>
                        </Button>
                        <Button
                          onClick={playSuccess}
                          variant="secondary"
                          className="text-xs"
                        >
                          <span className="flex items-center gap-1.5">
                            <RiSparklingLine size={16} className="shrink-0" aria-hidden />
                            Test Success
                          </span>
                        </Button>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-gray-700">
                    <h3 className="text-sm font-medium text-gray-300 mb-2">Theme</h3>
                    <p className="text-xs text-gray-500">
                      Dark industrial theme (default)
                    </p>
                  </div>
                </div>
              )}

              {/* Session Management */}
              {activeCategory === 'session' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Session Management</h2>
                  
                  {/* Current Session Info */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/20">
                    <h3 className="text-sm font-medium text-gray-300 mb-3">Current Session</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Session ID:</span>
                        <span className="text-gray-300 font-mono text-xs">
                          {state.sessionId || 'None'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <span className={`font-medium ${
                          isRunning ? 'text-green-400' : 'text-gray-400'
                        }`}>
                          {state.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Inverters:</span>
                        <span className="text-gray-300">{state.inverters.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Energy Assistants:</span>
                        <span className="text-gray-300">{state.assistants.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Messages:</span>
                        <span className="text-gray-300">{state.messages.length}</span>
                      </div>
                    </div>
                  </div>

                  {/* Session Actions */}
                  <div className="space-y-3">
                    <Button
                      onClick={handleNewSession}
                      variant="primary"
                      className="w-full"
                    >
                      <span className="flex items-center justify-center gap-2">
                        <RiAddLine size={18} className="shrink-0" aria-hidden />
                        Start New Session
                      </span>
                    </Button>
                    
                    {!showConfirmClear ? (
                      <Button
                        onClick={() => setShowConfirmClear(true)}
                        variant="secondary"
                        className="w-full"
                      >
                        <span className="flex items-center justify-center gap-2">
                          <RiDeleteBinLine size={18} className="shrink-0" aria-hidden />
                          Clear Session Data
                        </span>
                      </Button>
                    ) : (
                      <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                        <p className="text-sm text-red-400 mb-3">
                          Are you sure? This will delete all session data permanently.
                        </p>
                        <div className="flex gap-2">
                          <Button
                            onClick={handleClearSession}
                            variant="primary"
                            className="flex-1 bg-red-600 hover:bg-red-700"
                          >
                            Confirm Delete
                          </Button>
                          <Button
                            onClick={() => setShowConfirmClear(false)}
                            variant="secondary"
                            className="flex-1"
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-xs text-gray-500">
                      Session data is automatically saved to browser localStorage
                    </p>
                  </div>
                </div>
              )}

              {/* Billing */}
              {activeCategory === 'billing' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Billing & Invoices</h2>
                  
                  {/* Current Plan */}
                  <div className="p-4 bg-gradient-to-br from-[#00FFB2]/10 to-transparent border border-[#00FFB2]/30 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">Professional Plan</h3>
                        <p className="text-sm text-gray-400">Billed monthly</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-[#00FFB2]">$49</div>
                        <div className="text-xs text-gray-400">/month</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="primary" className="flex-1">
                        <span className="flex items-center justify-center gap-2">
                          <RiBankCardLine size={18} className="shrink-0" aria-hidden />
                          Update Payment Method
                        </span>
                      </Button>
                      <Button variant="secondary" className="flex-1">
                        <span className="flex items-center justify-center gap-2">
                          <RiBox3Line size={18} className="shrink-0" aria-hidden />
                          Change Plan
                        </span>
                      </Button>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Payment Method
                    </h3>
                    <div className="flex items-center gap-4 p-3 bg-[#1A1A1A] rounded-lg">
                      <RiBankCardLine size={32} className="shrink-0 text-[#00FFB2]" aria-hidden />
                      <div className="flex-1">
                        <div className="text-sm text-white font-medium">Visa ending in 4242</div>
                        <div className="text-xs text-gray-400">Expires 12/2025</div>
                      </div>
                      <Button variant="secondary" className="text-xs">
                        Edit
                      </Button>
                    </div>
                  </div>

                  {/* Billing History */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Recent Invoices
                    </h3>
                    <div className="space-y-2">
                      {[
                        { date: 'Dec 1, 2024', amount: '$49.00', status: 'Paid' },
                        { date: 'Nov 1, 2024', amount: '$49.00', status: 'Paid' },
                        { date: 'Oct 1, 2024', amount: '$49.00', status: 'Paid' },
                      ].map((invoice, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-[#1A1A1A] rounded-lg">
                          <div>
                            <div className="text-sm text-white">{invoice.date}</div>
                            <div className="text-xs text-gray-400">{invoice.amount}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-green-400">{invoice.status}</span>
                            <button className="text-xs text-[#00FFB2] hover:underline">
                              Download
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Usage Stats */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
                      Current Usage
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">Machines</span>
                          <span className="text-white">5 / 50</span>
                        </div>
                        <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                          <div className="h-full bg-[#00FFB2]" style={{ width: '10%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-300">API Calls</span>
                          <span className="text-white">1,234 / 10,000</span>
                        </div>
                        <div className="w-full h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                          <div className="h-full bg-[#00FFB2]" style={{ width: '12%' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Plans */}
              {activeCategory === 'plans' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">Subscription Plans</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Starter Plan */}
                    <div className="bg-[#0F0F0F] border border-gray-700 rounded-lg p-6">
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                        <div className="text-3xl font-bold text-gray-400 mb-1">$19</div>
                        <div className="text-xs text-gray-500">/month</div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Up to 10 machines
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> 2 energy assistants
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Basic analytics
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Email support
                        </li>
                        <li className="text-sm text-gray-500 flex items-center gap-2">
                          <RiCloseLine size={16} className="shrink-0 text-gray-600" aria-hidden /> AI assistant
                        </li>
                      </ul>
                      <Button variant="secondary" className="w-full">
                        Current Plan
                      </Button>
                    </div>

                    {/* Professional Plan */}
                    <div className="bg-gradient-to-br from-[#00FFB2]/20 to-[#0F0F0F] border-2 border-[#00FFB2] rounded-lg p-6 relative">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#00FFB2] text-black text-xs font-bold px-3 py-1 rounded-full">
                        CURRENT
                      </div>
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">Professional</h3>
                        <div className="text-3xl font-bold text-[#00FFB2] mb-1">$49</div>
                        <div className="text-xs text-gray-400">/month</div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Up to 50 machines
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> 5 energy assistants
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Advanced analytics
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Priority support
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> AI assistant
                        </li>
                      </ul>
                      <Button variant="primary" className="w-full" disabled>
                        Current Plan
                      </Button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="bg-[#0F0F0F] border border-gray-700 rounded-lg p-6">
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">Enterprise</h3>
                        <div className="text-3xl font-bold text-gray-400 mb-1">$199</div>
                        <div className="text-xs text-gray-500">/month</div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Unlimited machines
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Unlimited agents
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Custom analytics
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> 24/7 support
                        </li>
                        <li className="text-sm text-gray-300 flex items-center gap-2">
                          <RiCheckLine size={16} className="shrink-0 text-green-400" aria-hidden /> Advanced AI
                        </li>
                      </ul>
                      <Button variant="primary" className="w-full">
                        Upgrade
                      </Button>
                    </div>
                  </div>

                  {/* Plan Comparison */}
                  <div className="p-4 bg-[#0F0F0F] rounded-lg border border-[#00FFB2]/10">
                    <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-2">
                      <RiLightbulbLine size={16} className="shrink-0" aria-hidden />
                      Need Help Choosing?
                    </h3>
                    <p className="text-sm text-gray-300 mb-3">
                      Not sure which plan is right for you? Our team can help you find the perfect fit for your factory needs.
                    </p>
                    <Button variant="secondary" className="w-full">
                      <span className="flex items-center justify-center gap-2">
                        <RiPhoneLine size={18} className="shrink-0" aria-hidden />
                        Contact Sales
                      </span>
                    </Button>
                  </div>
                </div>
              )}

              {/* About */}
              {activeCategory === 'about' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">About Ghoslar</h2>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Version</h3>
                      <p className="text-gray-400">1.0.0</p>
                    </div>

                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Description</h3>
                      <p className="text-gray-400 text-sm">
                        Ghoslar is a solar plant monitoring portal for live inverter telemetry,
                        fault tracking, and AI-assisted recovery. Simulate plant behavior and
                        tune fault and recovery rates to match your site.
                      </p>
                    </div>

                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Technology Stack</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {['Next.js 16', 'React 19', 'TypeScript 5', 'Tailwind CSS 4', 'Framer Motion 12'].map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-[#00FFB2]/10 border border-[#00FFB2]/30 rounded-full text-xs text-[#00FFB2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Features</h3>
                      <ul className="text-sm text-gray-400 space-y-1 list-disc list-inside">
                        <li>Real-time inverter monitoring</li>
                        <li>Autonomous energy assistant alerts</li>
                        <li>Plant map and output controls</li>
                        <li>Performance analytics & graphs</li>
                        <li>Dark industrial aesthetic</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
