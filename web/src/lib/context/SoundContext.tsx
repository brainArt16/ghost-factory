/**
 * SoundContext - Audio management for Ghost Factory
 * Provides sound effects for various events and actions
 */

'use client';

import React, { createContext, useContext, useCallback, useRef, useEffect, useState } from 'react';

interface SoundContextValue {
  enabled: boolean;
  volume: number;
  setEnabled: (enabled: boolean) => void;
  setVolume: (volume: number) => void;
  playMachineStart: () => void;
  playMachineStop: () => void;
  playMachineFailure: () => void;
  playMachineRepair: () => void;
  playGhostMessage: () => void;
  playButtonClick: () => void;
  playWarning: () => void;
  playSuccess: () => void;
  playAmbient: () => void;
  stopAmbient: () => void;
}

const SoundContext = createContext<SoundContextValue | undefined>(undefined);

/**
 * Sound generator using Web Audio API
 */
class SoundGenerator {
  private audioContext: AudioContext | null = null;
  private ambientOscillator: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioContext = new AudioContextClass();
    }
  }

  private getContext(): AudioContext | null {
    return this.audioContext;
  }

  // Machine start sound - rising tone
  playMachineStart(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(200, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }

  // Machine stop sound - falling tone
  playMachineStop(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(400, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(volume * 0.3, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  }

  // Machine failure sound - harsh buzzing
  playMachineFailure(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(100, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(50, ctx.currentTime + 0.5);

    gainNode.gain.setValueAtTime(volume * 0.4, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.5);
  }

  // Machine repair sound - pleasant chime
  playMachineRepair(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 chord

    frequencies.forEach((freq, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime);

      const startTime = ctx.currentTime + index * 0.05;
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.2, startTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.4);
    });
  }

  // Ghost message sound - ethereal whisper
  playGhostMessage(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.2);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume * 0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.2);
  }

  // Button click sound - short blip
  playButtonClick(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, ctx.currentTime);

    gainNode.gain.setValueAtTime(volume * 0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.05);
  }

  // Warning sound - alert beep
  playWarning(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    for (let i = 0; i < 2; i++) {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(600, ctx.currentTime);

      const startTime = ctx.currentTime + i * 0.15;
      gainNode.gain.setValueAtTime(volume * 0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.1);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.1);
    }
  }

  // Success sound - positive chime
  playSuccess(volume: number) {
    const ctx = this.getContext();
    if (!ctx) return;

    const frequencies = [523.25, 659.25]; // C5, E5

    frequencies.forEach((freq, index) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, ctx.currentTime);

      const startTime = ctx.currentTime + index * 0.08;
      gainNode.gain.setValueAtTime(volume * 0.25, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    });
  }

  // Ambient background sound - low hum
  playAmbient(volume: number) {
    const ctx = this.getContext();
    if (!ctx || this.ambientOscillator) return;

    this.ambientOscillator = ctx.createOscillator();
    this.ambientGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    this.ambientOscillator.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(ctx.destination);

    this.ambientOscillator.type = 'sine';
    this.ambientOscillator.frequency.setValueAtTime(60, ctx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, ctx.currentTime);

    this.ambientGain.gain.setValueAtTime(0, ctx.currentTime);
    this.ambientGain.gain.linearRampToValueAtTime(volume * 0.05, ctx.currentTime + 2);

    this.ambientOscillator.start(ctx.currentTime);
  }

  stopAmbient() {
    const ctx = this.getContext();
    if (!ctx || !this.ambientOscillator || !this.ambientGain) return;

    this.ambientGain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 1);
    this.ambientOscillator.stop(ctx.currentTime + 1);
    this.ambientOscillator = null;
    this.ambientGain = null;
  }
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = useState(false);
  const [volume, setVolumeState] = useState(0.5);
  const soundGeneratorRef = useRef<SoundGenerator | null>(null);

  // Initialize sound generator
  useEffect(() => {
    soundGeneratorRef.current = new SoundGenerator();
  }, []);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('ghost-factory-settings');
    if (savedSettings) {
      try {
        const settings = JSON.parse(savedSettings);
        setEnabledState(settings.soundEnabled ?? false);
        setVolumeState(settings.soundVolume ?? 0.5);
      } catch (e) {
        console.error('Failed to load sound settings:', e);
      }
    }
  }, []);

  const setEnabled = useCallback((newEnabled: boolean) => {
    setEnabledState(newEnabled);
    const savedSettings = localStorage.getItem('ghost-factory-settings');
    const settings = savedSettings ? JSON.parse(savedSettings) : {};
    settings.soundEnabled = newEnabled;
    localStorage.setItem('ghost-factory-settings', JSON.stringify(settings));
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
    const savedSettings = localStorage.getItem('ghost-factory-settings');
    const settings = savedSettings ? JSON.parse(savedSettings) : {};
    settings.soundVolume = newVolume;
    localStorage.setItem('ghost-factory-settings', JSON.stringify(settings));
  }, []);

  const playMachineStart = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playMachineStart(volume);
    }
  }, [enabled, volume]);

  const playMachineStop = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playMachineStop(volume);
    }
  }, [enabled, volume]);

  const playMachineFailure = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playMachineFailure(volume);
    }
  }, [enabled, volume]);

  const playMachineRepair = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playMachineRepair(volume);
    }
  }, [enabled, volume]);

  const playGhostMessage = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playGhostMessage(volume);
    }
  }, [enabled, volume]);

  const playButtonClick = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playButtonClick(volume);
    }
  }, [enabled, volume]);

  const playWarning = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playWarning(volume);
    }
  }, [enabled, volume]);

  const playSuccess = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playSuccess(volume);
    }
  }, [enabled, volume]);

  const playAmbient = useCallback(() => {
    if (enabled && soundGeneratorRef.current) {
      soundGeneratorRef.current.playAmbient(volume);
    }
  }, [enabled, volume]);

  const stopAmbient = useCallback(() => {
    if (soundGeneratorRef.current) {
      soundGeneratorRef.current.stopAmbient();
    }
  }, []);

  const value: SoundContextValue = {
    enabled,
    volume,
    setEnabled,
    setVolume,
    playMachineStart,
    playMachineStop,
    playMachineFailure,
    playMachineRepair,
    playGhostMessage,
    playButtonClick,
    playWarning,
    playSuccess,
    playAmbient,
    stopAmbient,
  };

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundContextValue {
  const context = useContext(SoundContext);
  if (context === undefined) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
}
