/**
 * SimulationContext - Manages simulation engine lifecycle and state
 * Requirements: 3.1, 3.5, 12.1, 12.2
 */

'use client';

import React, { createContext, useContext, useRef, useCallback, useEffect } from 'react';
import { SimulationEngine } from '@/lib/simulation/SimulationEngine';
import type { FactoryConfig, SimulationState } from '@/types/simulation';
import type { MachineType, MachineParameters } from '@/types/machine';
import { useFactory } from './FactoryContext';
import { 
  loadSimulationState, 
  clearAllSessionData, 
  clearStaleSessionData,
  loadSessionMetadata 
} from '@/lib/utils/storage';

interface SimulationContextValue {
  engine: SimulationEngine | null;
  isRunning: boolean;
  isPaused: boolean;
  start: () => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  addMachine: (type: MachineType) => void;
  removeMachine: (id: string) => void;
  updateMachineParameters: (id: string, params: Partial<MachineParameters>) => void;
  clearSession: () => void;
  newSession: () => void;
}

const SimulationContext = createContext<SimulationContextValue | undefined>(undefined);

/**
 * Default factory configuration
 */
const defaultConfig: FactoryConfig = {
  initialMachines: 3,
  machineTypes: ['motor', 'conveyor', 'lamp'],
  failureRate: 0.3,
  repairRate: 0.5,
  updateInterval: 5000,
};

/**
 * SimulationProvider component
 */
export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const { state, updateSimulationState } = useFactory();
  const engineRef = useRef<SimulationEngine | null>(null);

  // Initialize simulation engine
  useEffect(() => {
    if (!engineRef.current) {
      // Clear stale session data (older than 24 hours)
      clearStaleSessionData();

      // Try to load saved state
      const savedState = loadSimulationState();
      const sessionMetadata = loadSessionMetadata();
      
      if (savedState && sessionMetadata) {
        // Restore from saved state
        console.log('Restoring simulation from saved state:', savedState.sessionId);
        console.log('Session metadata:', sessionMetadata);
        
        engineRef.current = new SimulationEngine(
          defaultConfig,
          (newState: SimulationState) => {
            updateSimulationState(newState);
          }
        );
        
        // Restore the saved state into the engine
        engineRef.current.restoreState(savedState);
        updateSimulationState(savedState);
      } else {
        // Create new simulation
        console.log('Creating new simulation session');
        engineRef.current = new SimulationEngine(
          defaultConfig,
          (newState: SimulationState) => {
            updateSimulationState(newState);
          }
        );

        // Update initial state
        updateSimulationState(engineRef.current.getState());
      }
    }

    // Cleanup on unmount
    return () => {
      if (engineRef.current) {
        engineRef.current.stop();
      }
    };
  }, [updateSimulationState]);

  const start = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.start();
    }
  }, []);

  const stop = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.stop();
    }
  }, []);

  const pause = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.pause();
    }
  }, []);

  const resume = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.resume();
    }
  }, []);

  const addMachine = useCallback((type: MachineType) => {
    if (engineRef.current) {
      engineRef.current.addMachine(type);
    }
  }, []);

  const removeMachine = useCallback((id: string) => {
    if (engineRef.current) {
      engineRef.current.removeMachine(id);
    }
  }, []);

  const updateMachineParameters = useCallback(
    (id: string, params: Partial<MachineParameters>) => {
      if (engineRef.current) {
        engineRef.current.updateMachineParameters(id, params);
      }
    },
    []
  );

  const clearSession = useCallback(() => {
    if (engineRef.current) {
      engineRef.current.stop();
    }
    clearAllSessionData();
    console.log('Session data cleared');
  }, []);

  const newSession = useCallback(() => {
    // Stop current simulation
    if (engineRef.current) {
      engineRef.current.stop();
    }

    // Clear old session data
    clearAllSessionData();

    // Create new engine
    engineRef.current = new SimulationEngine(
      defaultConfig,
      (newState: SimulationState) => {
        updateSimulationState(newState);
      }
    );

    // Update with new state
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
    addMachine,
    removeMachine,
    updateMachineParameters,
    clearSession,
    newSession,
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

/**
 * Hook to use SimulationContext
 */
export function useSimulation(): SimulationContextValue {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
