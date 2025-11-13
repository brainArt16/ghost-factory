/**
 * FactoryContext - Global state management for factory machines and ghost agents
 * Requirements: 7.3, 7.5, 11.1, 3.5
 */

'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import type { SimulationState } from '@/types/simulation';
import type { MachineType, MachineParameters } from '@/types/machine';
import { saveSimulationState, updateSessionMetadata } from '@/lib/utils/storage';

interface FactoryContextValue {
  state: SimulationState;
  selectedMachineId: string | null;
  selectMachine: (id: string | null) => void;
  addMachine: (type: MachineType) => void;
  removeMachine: (id: string) => void;
  updateMachineParameters: (id: string, params: Partial<MachineParameters>) => void;
  updateSimulationState: (state: SimulationState) => void;
}

type FactoryAction =
  | { type: 'SELECT_MACHINE'; payload: string | null }
  | { type: 'ADD_MACHINE'; payload: MachineType }
  | { type: 'REMOVE_MACHINE'; payload: string }
  | { type: 'UPDATE_MACHINE_PARAMETERS'; payload: { id: string; params: Partial<MachineParameters> } }
  | { type: 'UPDATE_SIMULATION_STATE'; payload: SimulationState };

interface FactoryState {
  simulationState: SimulationState;
  selectedMachineId: string | null;
}

const FactoryContext = createContext<FactoryContextValue | undefined>(undefined);

/**
 * Initial factory state
 */
const initialState: FactoryState = {
  simulationState: {
    sessionId: '',
    status: 'stopped',
    machines: new Map(),
    ghostAgents: new Map(),
    messages: [],
    metricsHistory: new Map(),
    startTime: null,
    elapsedTime: 0,
  },
  selectedMachineId: null,
};

/**
 * Factory reducer to handle state updates
 */
function factoryReducer(state: FactoryState, action: FactoryAction): FactoryState {
  switch (action.type) {
    case 'SELECT_MACHINE':
      return {
        ...state,
        selectedMachineId: action.payload,
      };

    case 'UPDATE_SIMULATION_STATE':
      return {
        ...state,
        simulationState: action.payload,
      };

    case 'ADD_MACHINE':
    case 'REMOVE_MACHINE':
    case 'UPDATE_MACHINE_PARAMETERS':
      // These actions are handled by SimulationEngine
      // State will be updated via UPDATE_SIMULATION_STATE
      return state;

    default:
      return state;
  }
}

/**
 * FactoryProvider component
 */
export function FactoryProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(factoryReducer, initialState);

  const selectMachine = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_MACHINE', payload: id });
  }, []);

  const addMachine = useCallback((type: MachineType) => {
    dispatch({ type: 'ADD_MACHINE', payload: type });
  }, []);

  const removeMachine = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_MACHINE', payload: id });
  }, []);

  const updateMachineParameters = useCallback(
    (id: string, params: Partial<MachineParameters>) => {
      dispatch({
        type: 'UPDATE_MACHINE_PARAMETERS',
        payload: { id, params },
      });
    },
    []
  );

  const updateSimulationState = useCallback((newState: SimulationState) => {
    dispatch({ type: 'UPDATE_SIMULATION_STATE', payload: newState });
  }, []);

  // Save state to LocalStorage whenever simulation state changes
  useEffect(() => {
    // Only save if we have a valid session ID (simulation has been initialized)
    if (state.simulationState.sessionId) {
      const saved = saveSimulationState(state.simulationState);
      if (saved) {
        // Also update session metadata
        updateSessionMetadata(state.simulationState);
      } else {
        console.warn('Failed to persist simulation state to LocalStorage');
      }
    }
  }, [state.simulationState]);

  const value: FactoryContextValue = {
    state: state.simulationState,
    selectedMachineId: state.selectedMachineId,
    selectMachine,
    addMachine,
    removeMachine,
    updateMachineParameters,
    updateSimulationState,
  };

  return (
    <FactoryContext.Provider value={value}>
      {children}
    </FactoryContext.Provider>
  );
}

/**
 * Hook to use FactoryContext
 */
export function useFactory(): FactoryContextValue {
  const context = useContext(FactoryContext);
  if (context === undefined) {
    throw new Error('useFactory must be used within a FactoryProvider');
  }
  return context;
}
