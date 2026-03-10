import { create } from 'zustand';
import {
  ConnectionState,
  TrainerMetrics,
  BluetoothTrainer,
} from '@/lib/bluetooth/types';

interface TrainerState {
  // Connection
  connectionState: ConnectionState;
  trainer: BluetoothTrainer | null;
  error: string | null;

  // Metrics
  currentMetrics: Partial<TrainerMetrics>;
  metricsHistory: Partial<TrainerMetrics>[];

  // Control
  targetResistance: number;
  isWorkoutActive: boolean;

  // Actions
  setConnectionState: (state: ConnectionState) => void;
  setTrainer: (trainer: BluetoothTrainer | null) => void;
  setError: (error: string | null) => void;
  updateMetrics: (metrics: Partial<TrainerMetrics>) => void;
  setTargetResistance: (resistance: number) => void;
  setWorkoutActive: (active: boolean) => void;
  reset: () => void;
}

const initialState = {
  connectionState: ConnectionState.DISCONNECTED,
  trainer: null,
  error: null,
  currentMetrics: {
    speed: 0,
    cadence: 0,
    power: 0,
    distance: 0,
    timestamp: Date.now(),
  },
  metricsHistory: [],
  targetResistance: 0,
  isWorkoutActive: false,
};

export const useTrainerStore = create<TrainerState>((set) => ({
  ...initialState,

  setConnectionState: (connectionState) => set({ connectionState }),

  setTrainer: (trainer) => set({ trainer }),

  setError: (error) => set({ error }),

  updateMetrics: (metrics) =>
    set((state) => {
      const newMetrics = {
        ...state.currentMetrics,
        ...metrics,
        timestamp: Date.now(),
      };

      // Keep last 1000 data points (about 16 minutes at 1Hz)
      const newHistory = [...state.metricsHistory, newMetrics].slice(-1000);

      return {
        currentMetrics: newMetrics,
        metricsHistory: newHistory,
      };
    }),

  setTargetResistance: (targetResistance) => set({ targetResistance }),

  setWorkoutActive: (isWorkoutActive) => set({ isWorkoutActive }),

  reset: () => set(initialState),
}));