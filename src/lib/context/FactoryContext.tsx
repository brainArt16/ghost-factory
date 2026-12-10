/**
 * PlantContext - Global state for plant inverters and energy assistants
 */

'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import type { SimulationState } from '@/types/simulation';
import type { InverterType, InverterParameters } from '@/types/machine';
import { saveSimulationState, updateSessionMetadata } from '@/lib/utils/storage';

interface PlantContextValue {
  state: SimulationState;
  selectedInverterId: string | null;
  selectInverter: (id: string | null) => void;
  addInverter: (type: InverterType) => void;
  removeInverter: (id: string) => void;
  updateInverterParameters: (id: string, params: Partial<InverterParameters>) => void;
  updateSimulationState: (state: SimulationState) => void;
  /** @deprecated aliases */
  selectedMachineId: string | null;
  selectMachine: (id: string | null) => void;
  addMachine: (type: InverterType) => void;
  removeMachine: (id: string) => void;
  updateMachineParameters: (id: string, params: Partial<InverterParameters>) => void;
}

type PlantAction =
  | { type: 'SELECT_INVERTER'; payload: string | null }
  | { type: 'UPDATE_SIMULATION_STATE'; payload: SimulationState };

interface PlantState {
  simulationState: SimulationState;
  selectedInverterId: string | null;
}

const PlantContext = createContext<PlantContextValue | undefined>(undefined);

const initialState: PlantState = {
  simulationState: {
    sessionId: '',
    status: 'stopped',
    inverters: new Map(),
    assistants: new Map(),
    messages: [],
    metricsHistory: new Map(),
    startTime: null,
    elapsedTime: 0,
  },
  selectedInverterId: null,
};

function plantReducer(state: PlantState, action: PlantAction): PlantState {
  switch (action.type) {
    case 'SELECT_INVERTER':
      return { ...state, selectedInverterId: action.payload };
    case 'UPDATE_SIMULATION_STATE':
      return { ...state, simulationState: action.payload };
    default:
      return state;
  }
}

export function PlantProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(plantReducer, initialState);

  const selectInverter = useCallback((id: string | null) => {
    dispatch({ type: 'SELECT_INVERTER', payload: id });
  }, []);

  const addInverter = useCallback((_type: InverterType) => {
    // Handled by SimulationEngine via SimulationContext
  }, []);

  const removeInverter = useCallback((_id: string) => {}, []);

  const updateInverterParameters = useCallback(
    (_id: string, _params: Partial<InverterParameters>) => {},
    []
  );

  const updateSimulationState = useCallback((newState: SimulationState) => {
    dispatch({ type: 'UPDATE_SIMULATION_STATE', payload: newState });
  }, []);

  useEffect(() => {
    if (state.simulationState.sessionId) {
      const saved = saveSimulationState(state.simulationState);
      if (saved) {
        updateSessionMetadata(state.simulationState);
      } else {
        console.warn('Failed to persist simulation state to LocalStorage');
      }
    }
  }, [state.simulationState]);

  const value: PlantContextValue = {
    state: state.simulationState,
    selectedInverterId: state.selectedInverterId,
    selectInverter,
    addInverter,
    removeInverter,
    updateInverterParameters,
    updateSimulationState,
    selectedMachineId: state.selectedInverterId,
    selectMachine: selectInverter,
    addMachine: addInverter,
    removeMachine: removeInverter,
    updateMachineParameters: updateInverterParameters,
  };

  return <PlantContext.Provider value={value}>{children}</PlantContext.Provider>;
}

/** @deprecated Use PlantProvider */
export const FactoryProvider = PlantProvider;

export function usePlant(): PlantContextValue {
  const context = useContext(PlantContext);
  if (context === undefined) {
    throw new Error('usePlant must be used within a PlantProvider');
  }
  return context;
}

/** @deprecated Use usePlant */
export function useFactory(): PlantContextValue {
  return usePlant();
}
