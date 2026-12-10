/**
 * SimulationContext - Plant simulation engine lifecycle
 */

'use client';

import React, { createContext, useContext, useRef, useCallback, useEffect } from 'react';
import { SimulationEngine } from '@/lib/simulation/SimulationEngine';
import type { PlantConfig, SimulationState } from '@/types/simulation';
import type { InverterType, InverterParameters } from '@/types/machine';
import { usePlant } from './FactoryContext';
import {
  loadSimulationState,
  clearAllSessionData,
  clearStaleSessionData,
  loadSessionMetadata,
  clearLegacyGhostFactoryKeys,
} from '@/lib/utils/storage';

interface SimulationContextValue {
  engine: SimulationEngine | null;
  isRunning: boolean;
  isPaused: boolean;
  start: () => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  addInverter: (type: InverterType) => void;
  removeInverter: (id: string) => void;
  updateInverterParameters: (id: string, params: Partial<InverterParameters>) => void;
  addMachine: (type: InverterType) => void;
  removeMachine: (id: string) => void;
  updateMachineParameters: (id: string, params: Partial<InverterParameters>) => void;
  clearSession: () => void;
  newSession: () => void;
}

const SimulationContext = createContext<SimulationContextValue | undefined>(undefined);

const defaultConfig: PlantConfig = {
  initialInverters: 3,
  inverterTypes: ['string', 'hybrid', 'storage'],
  faultRate: 0.3,
  recoveryRate: 0.5,
  updateInterval: 5000,
};

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const { state, updateSimulationState } = usePlant();
  const engineRef = useRef<SimulationEngine | null>(null);

  useEffect(() => {
    if (!engineRef.current) {
      clearLegacyGhostFactoryKeys();
      clearStaleSessionData();

      const savedState = loadSimulationState();
      const sessionMetadata = loadSessionMetadata();

      if (savedState && sessionMetadata) {
        console.log('Restoring plant session:', savedState.sessionId);
        engineRef.current = new SimulationEngine(defaultConfig, (newState: SimulationState) => {
          updateSimulationState(newState);
        });
        engineRef.current.restoreState(savedState);
        updateSimulationState(savedState);
      } else {
        console.log('Creating new plant session');
        engineRef.current = new SimulationEngine(defaultConfig, (newState: SimulationState) => {
          updateSimulationState(newState);
        });
        updateSimulationState(engineRef.current.getState());
      }
    }

    return () => {
      if (engineRef.current) {
        engineRef.current.stop();
      }
    };
  }, [updateSimulationState]);

  const start = useCallback(() => {
    engineRef.current?.start();
  }, []);

  const stop = useCallback(() => {
    engineRef.current?.stop();
  }, []);

  const pause = useCallback(() => {
    engineRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    engineRef.current?.resume();
  }, []);

  const addInverter = useCallback((type: InverterType) => {
    engineRef.current?.addInverter(type);
  }, []);

  const removeInverter = useCallback((id: string) => {
    engineRef.current?.removeInverter(id);
  }, []);

  const updateInverterParameters = useCallback(
    (id: string, params: Partial<InverterParameters>) => {
      engineRef.current?.updateInverterParameters(id, params);
    },
    []
  );

  const clearSession = useCallback(() => {
    engineRef.current?.stop();
    clearAllSessionData();
    console.log('Session data cleared');
  }, []);

  const newSession = useCallback(() => {
    engineRef.current?.stop();
    clearAllSessionData();
    engineRef.current = new SimulationEngine(defaultConfig, (newState: SimulationState) => {
      updateSimulationState(newState);
    });
    updateSimulationState(engineRef.current.getState());
    console.log('New session created:', engineRef.current.getState().sessionId);
  }, [updateSimulationState]);

  const value: SimulationContextValue = {
    engine: engineRef.current,
    isRunning: state.status === 'running',
    isPaused: state.status === 'paused',
    start,
    stop,
    pause,
    resume,
    addInverter,
    removeInverter,
    updateInverterParameters,
    addMachine: addInverter,
    removeMachine: removeInverter,
    updateMachineParameters: updateInverterParameters,
    clearSession,
    newSession,
  };

  return (
    <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
  );
}

export function useSimulation(): SimulationContextValue {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
