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

type SettingsCategory = 'simulation' | 'visual' | 'session' | 'about';

export default function SettingsPage() {
  const { clearSession, newSession, isRunning } = useSimulation();
  const { state } = useFactory();
  const { enabled: soundEnabled, volume: soundVolume, setEnabled: setSoundEnabled, setVolume: setSoundVolume, playSuccess, playButtonClick } = useSound();
  
  const [activeCategory, setActiveCategory] = useState<SettingsCategory>('simulation');
  const [updateInterval, setUpdateInterval] = useState(5);
  const [failureRate, setFailureRate] = useState(30);
  const [repairRate, setRepairRate] = useState(50);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('ghost-factory-settings');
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
    localStorage.setItem('ghost-factory-settings', JSON.stringify(settings));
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

  const categories = [
    { id: 'simulation' as const, label: '⚙️ Simulation', icon: '⚙️' },
    { id: 'visual' as const, label: '🎨 Visual', icon: '🎨' },
    { id: 'session' as const, label: '💾 Session', icon: '💾' },
    { id: 'about' as const, label: 'ℹ️ About', icon: 'ℹ️' },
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
          <h1 className="text-2xl md:text-3xl font-bold text-[#00FFB2] mb-2 font-[family-name:var(--font-orbitron)]">
            ⚙️ Settings & Configuration
          </h1>
          <p className="text-gray-400 text-sm">
            Customize your Ghost Factory experience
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
            <div className="bg-[#1A1A1A] border border-[#00FFB2]/20 rounded-lg p-4">
              <h2 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                Categories
              </h2>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      activeCategory === cat.id
                        ? 'bg-[#00FFB2]/10 border border-[#00FFB2]/30 text-[#00FFB2]'
                        : 'bg-[#0F0F0F] border border-transparent text-gray-400 hover:bg-[#151515] hover:text-gray-300'
                    }`}
                  >
                    <span className="text-lg mr-2">{cat.icon}</span>
                    {cat.label.split(' ')[1]}
                  </button>
                ))}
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
                      Machine Failure Rate: {failureRate}%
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
                      Probability of machine failures occurring
                    </p>
                  </div>

                  {/* Repair Rate */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Ghost Repair Rate: {repairRate}%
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
                      How effectively ghost agents repair machines
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-sm text-yellow-400">
                      ⚠️ Note: Changes will apply to new sessions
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
                          🔊 Test Click
                        </Button>
                        <Button
                          onClick={playSuccess}
                          variant="secondary"
                          className="text-xs"
                        >
                          ✨ Test Success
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
                        <span className="text-gray-400">Machines:</span>
                        <span className="text-gray-300">{state.machines.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Ghost Agents:</span>
                        <span className="text-gray-300">{state.ghostAgents.size}</span>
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
                      🆕 Start New Session
                    </Button>
                    
                    {!showConfirmClear ? (
                      <Button
                        onClick={() => setShowConfirmClear(true)}
                        variant="secondary"
                        className="w-full"
                      >
                        🗑️ Clear Session Data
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

              {/* About */}
              {activeCategory === 'about' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-[#00FFB2] mb-4">About Ghost Factory</h2>
                  
                  <div className="space-y-4">
                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Version</h3>
                      <p className="text-gray-400">1.0.0</p>
                    </div>

                    <div className="p-4 bg-[#0F0F0F] rounded-lg">
                      <h3 className="text-sm font-medium text-gray-300 mb-2">Description</h3>
                      <p className="text-gray-400 text-sm">
                        A haunted virtual factory dashboard where AI ghost agents autonomously 
                        manage erratic simulated machines. Experience supernatural industrial 
                        management with personality-driven assistance.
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
                        <li>Real-time machine monitoring</li>
                        <li>Autonomous ghost agent management</li>
                        <li>Interactive simulation controls</li>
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
