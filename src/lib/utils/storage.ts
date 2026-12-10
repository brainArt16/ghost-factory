/**
 * Storage utility functions for Ghoslar
 * Requirements: 3.5
 */

import type { SimulationState } from '@/types';

const STORAGE_KEY = 'ghoslar-simulation-state';
const STORAGE_VERSION = '2.0';

/**
 * Serializable version of SimulationState (Maps converted to objects)
 */
interface SerializableState {
  version: string;
  sessionId: string;
  status: string;
  machines: Record<string, any>;
  assistants: Record<string, any>;
  messages: any[];
  metricsHistory: Record<string, any[]>;
  startTime: number | null;
  elapsedTime: number;
  savedAt: number;
}

/**
 * Converts a Map to a plain object for JSON serialization
 */
function mapToObject<K extends string | number, V>(map: Map<K, V>): Record<string, V> {
  const obj: Record<string, V> = {};
  map.forEach((value, key) => {
    obj[String(key)] = value;
  });
  return obj;
}

/**
 * Converts a plain object back to a Map
 */
function objectToMap<K extends string, V>(obj: Record<string, V>): Map<K, V> {
  const map = new Map<K, V>();
  Object.entries(obj).forEach(([key, value]) => {
    map.set(key as K, value);
  });
  return map;
}

/**
 * Serializes SimulationState to a JSON-compatible format
 */
function serializeState(state: SimulationState): SerializableState {
  return {
    version: STORAGE_VERSION,
    sessionId: state.sessionId,
    status: state.status,
    machines: mapToObject(state.inverters),
    assistants: mapToObject(state.assistants),
    messages: state.messages,
    metricsHistory: mapToObject(state.metricsHistory),
    startTime: state.startTime,
    elapsedTime: state.elapsedTime,
    savedAt: Date.now(),
  };
}

/**
 * Deserializes a SerializableState back to SimulationState
 */
function deserializeState(
  serialized: SerializableState & {
    inverters?: Record<string, unknown>;
    ghostAgents?: Record<string, unknown>;
  }
): SimulationState {
  const inverterRecord = serialized.machines ?? serialized.inverters ?? {};
  const assistantRecord = serialized.assistants ?? serialized.ghostAgents ?? {};
  return {
    sessionId: serialized.sessionId,
    status: serialized.status as SimulationState['status'],
    inverters: objectToMap(inverterRecord as Record<string, import('@/types/machine').Inverter>),
    assistants: objectToMap(assistantRecord as Record<string, import('@/types/ghost').EnergyAssistant>),
    messages: serialized.messages,
    metricsHistory: objectToMap(serialized.metricsHistory),
    startTime: serialized.startTime,
    elapsedTime: serialized.elapsedTime,
  };
}

/**
 * Checks if LocalStorage is available
 */
function isStorageAvailable(): boolean {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Saves simulation state to LocalStorage
 * @returns true if successful, false otherwise
 */
export function saveSimulationState(state: SimulationState): boolean {
  if (!isStorageAvailable()) {
    console.warn('LocalStorage is not available');
    return false;
  }

  try {
    const serialized = serializeState(state);
    const json = JSON.stringify(serialized);
    localStorage.setItem(STORAGE_KEY, json);
    return true;
  } catch (error) {
    if (error instanceof Error && error.name === 'QuotaExceededError') {
      console.error('LocalStorage quota exceeded. Attempting to clear old data...');
      // Try to clear and save again
      clearSimulationState();
      try {
        const serialized = serializeState(state);
        const json = JSON.stringify(serialized);
        localStorage.setItem(STORAGE_KEY, json);
        return true;
      } catch (retryError) {
        console.error('Failed to save after clearing:', retryError);
        return false;
      }
    }
    console.error('Failed to save simulation state:', error);
    return false;
  }
}

/**
 * Loads simulation state from LocalStorage
 * @returns SimulationState if found and valid, null otherwise
 */
export function loadSimulationState(): SimulationState | null {
  if (!isStorageAvailable()) {
    console.warn('LocalStorage is not available');
    return null;
  }

  try {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) {
      return null;
    }

    const serialized = JSON.parse(json) as SerializableState;
    
    // Check version compatibility
    if (serialized.version !== STORAGE_VERSION) {
      console.warn('Incompatible storage version, clearing old data');
      clearSimulationState();
      return null;
    }

    return deserializeState(serialized);
  } catch (error) {
    console.error('Failed to load simulation state:', error);
    // Clear corrupted data
    clearSimulationState();
    return null;
  }
}

/**
 * Clears simulation state from LocalStorage
 */
export function clearSimulationState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear simulation state:', error);
  }
}

/**
 * Gets the size of stored data in bytes (approximate)
 */
export function getStorageSize(): number {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) return 0;
    return new Blob([json]).size;
  } catch (error) {
    console.error('Failed to get storage size:', error);
    return 0;
  }
}

/**
 * Checks if stored data exists
 */
export function hasStoredState(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    return false;
  }
}

/**
 * Gets metadata about stored state without loading full state
 */
export function getStorageMetadata(): {
  exists: boolean;
  size: number;
  savedAt: number | null;
  sessionId: string | null;
} {
  try {
    const json = localStorage.getItem(STORAGE_KEY);
    if (!json) {
      return { exists: false, size: 0, savedAt: null, sessionId: null };
    }

    const serialized = JSON.parse(json) as SerializableState;
    return {
      exists: true,
      size: new Blob([json]).size,
      savedAt: serialized.savedAt,
      sessionId: serialized.sessionId,
    };
  } catch (error) {
    console.error('Failed to get storage metadata:', error);
    return { exists: false, size: 0, savedAt: null, sessionId: null };
  }
}

/**
 * Exports simulation state as a downloadable JSON file
 */
export function exportSimulationState(state: SimulationState): string {
  const serialized = serializeState(state);
  return JSON.stringify(serialized, null, 2);
}

/**
 * Imports simulation state from JSON string
 */
export function importSimulationState(json: string): SimulationState | null {
  try {
    const serialized = JSON.parse(json) as SerializableState;
    return deserializeState(serialized);
  } catch (error) {
    console.error('Failed to import simulation state:', error);
    return null;
  }
}

/**
 * Session Management
 * Requirements: 3.1, 3.5
 */

const SESSION_METADATA_KEY = 'ghoslar-session-metadata';

export interface SessionMetadata {
  sessionId: string;
  startTime: number;
  lastSaved: number;
  elapsedTime: number;
  machineCount: number;
  inverterCount: number;
  status: string;
}

/**
 * Generate a unique session ID
 */
export function generateSessionId(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 11);
  return `session-${timestamp}-${random}`;
}

/**
 * Save session metadata
 */
export function saveSessionMetadata(metadata: SessionMetadata): boolean {
  if (!isStorageAvailable()) {
    console.warn('LocalStorage is not available');
    return false;
  }

  try {
    const json = JSON.stringify(metadata);
    localStorage.setItem(SESSION_METADATA_KEY, json);
    return true;
  } catch (error) {
    console.error('Failed to save session metadata:', error);
    return false;
  }
}

/**
 * Load session metadata
 */
export function loadSessionMetadata(): SessionMetadata | null {
  if (!isStorageAvailable()) {
    console.warn('LocalStorage is not available');
    return null;
  }

  try {
    const json = localStorage.getItem(SESSION_METADATA_KEY);
    if (!json) {
      return null;
    }

    return JSON.parse(json) as SessionMetadata;
  } catch (error) {
    console.error('Failed to load session metadata:', error);
    return null;
  }
}

/**
 * Update session metadata from simulation state
 */
export function updateSessionMetadata(state: SimulationState): boolean {
  const metadata: SessionMetadata = {
    sessionId: state.sessionId,
    startTime: state.startTime || Date.now(),
    lastSaved: Date.now(),
    elapsedTime: state.elapsedTime,
    machineCount: state.inverters.size,
    inverterCount: state.inverters.size,
    status: state.status,
  };

  return saveSessionMetadata(metadata);
}

/**
 * Clear session metadata
 */
export function clearSessionMetadata(): void {
  try {
    localStorage.removeItem(SESSION_METADATA_KEY);
  } catch (error) {
    console.error('Failed to clear session metadata:', error);
  }
}

/**
 * Clear all session data (state + metadata)
 */
export function clearAllSessionData(): void {
  clearSimulationState();
  clearSessionMetadata();
}

/**
 * Get all session IDs from storage (for future multi-session support)
 */
export function getAllSessionIds(): string[] {
  const metadata = loadSessionMetadata();
  if (!metadata) {
    return [];
  }
  return [metadata.sessionId];
}

/**
 * Check if a session is stale (not updated in over 24 hours)
 */
export function isSessionStale(metadata: SessionMetadata): boolean {
  const ONE_DAY = 24 * 60 * 60 * 1000;
  const timeSinceLastSave = Date.now() - metadata.lastSaved;
  return timeSinceLastSave > ONE_DAY;
}

/**
 * Clear old/stale session data
 */
export function clearStaleSessionData(): boolean {
  const metadata = loadSessionMetadata();
  if (!metadata) {
    return false;
  }

  if (isSessionStale(metadata)) {
    console.log('Clearing stale session data:', metadata.sessionId);
    clearAllSessionData();
    return true;
  }

  return false;
}


/**
 * Clear legacy Ghost Factory localStorage keys so haunted state does not leak
 */
export function clearLegacyGhostFactoryKeys(): void {
  try {
    const legacy = [
      'ghost-factory-simulation-state',
      'ghost-factory-session-metadata',
      'ghost-factory-settings',
      'ghost-factory-user',
    ];
    for (const key of legacy) {
      localStorage.removeItem(key);
    }
  } catch (error) {
    console.error('Failed to clear legacy keys:', error);
  }
}
