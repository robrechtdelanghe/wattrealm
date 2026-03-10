import { useCallback, useEffect } from 'react';
import { useTrainerStore } from '@/stores/trainerStore';
import { ConnectionState } from '@/lib/bluetooth/types';
import {
  connectToTrainer,
  requestControl,
  subscribeToMetrics,
  setResistance,
  setTargetPower,
  disconnectTrainer,
  startWorkout,
  stopWorkout,
  resetTrainer,
} from '@/lib/bluetooth/ftms';

export function useTrainer() {
  const {
    connectionState,
    trainer,
    error,
    currentMetrics,
    targetResistance,
    isWorkoutActive,
    setConnectionState,
    setTrainer,
    setError,
    updateMetrics,
    setTargetResistance,
    setWorkoutActive,
    reset,
  } = useTrainerStore();

  // Connect to trainer
  const connect = useCallback(async () => {
    try {
      setConnectionState(ConnectionState.CONNECTING);
      setError(null);

      const newTrainer = await connectToTrainer();
      setTrainer(newTrainer);

      // Request control of the trainer (required before sending control commands)
      console.log('all good until here');
      await requestControl(newTrainer);
      setConnectionState(ConnectionState.CONNECTED);

      // Set resistance to lowest value after connecting
      await setResistance(newTrainer, 0);
      setTargetResistance(0);

      // Subscribe to metrics
      await subscribeToMetrics(newTrainer, (metrics) => {
        updateMetrics(metrics);
      });

      // Handle disconnection
      newTrainer.device.addEventListener('gattserverdisconnected', () => {
        setConnectionState(ConnectionState.DISCONNECTED);
        setTrainer(null);
        setError('Trainer disconnected');
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect';
      setError(errorMessage);
      setConnectionState(ConnectionState.ERROR);
      console.error('Connection error:', err);
    }
  }, [setConnectionState, setTrainer, setError, updateMetrics, setTargetResistance]);

  // Disconnect from trainer
  const disconnect = useCallback(async () => {
    if (trainer) {
      await setResistance(trainer, 0);
      disconnectTrainer(trainer);
      reset();
    }
  }, [trainer, reset]);

  // Change resistance
  const changeResistance = useCallback(
    async (resistance: number) => {
      if (!trainer) return;

      try {
        setTargetResistance(resistance);
        await setResistance(trainer, resistance);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to set resistance';
        setError(errorMessage);
        console.error('Resistance error:', err);
      }
    },
    [trainer, setTargetResistance, setError]
  );

  // Change target power (ERG mode)
  const changePower = useCallback(
    async (watts: number) => {
      if (!trainer) return;

      try {
        await setTargetPower(trainer, watts);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to set power';
        setError(errorMessage);
        console.error('Power error:', err);
      }
    },
    [trainer, setError]
  );

  // Start workout
  const start = useCallback(async () => {
    if (!trainer) return;

    try {
      await startWorkout(trainer);
      setWorkoutActive(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to start workout';
      setError(errorMessage);
      console.error('Start error:', err);
    }
  }, [trainer, setWorkoutActive, setError]);

  // Stop workout
  const stop = useCallback(
    async (pause: boolean = false) => {
      if (!trainer) return;

      try {
        await stopWorkout(trainer, pause);
        setWorkoutActive(false);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to stop workout';
        setError(errorMessage);
        console.error('Stop error:', err);
      }
    },
    [trainer, setWorkoutActive, setError]
  );

  // Reset trainer
  const resetDevice = useCallback(async () => {
    if (!trainer) return;

    try {
      await resetTrainer(trainer);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to reset trainer';
      setError(errorMessage);
      console.error('Reset error:', err);
    }
  }, [trainer, setError]);

  // Check if Bluetooth is available
  const isBluetoothAvailable = typeof navigator !== 'undefined' && 'bluetooth' in navigator;

  return {
    // State
    connectionState,
    isConnected: connectionState === ConnectionState.CONNECTED,
    isConnecting: connectionState === ConnectionState.CONNECTING,
    error,
    currentMetrics,
    targetResistance,
    isWorkoutActive,
    isBluetoothAvailable,

    // Actions
    connect,
    disconnect,
    changeResistance,
    changePower,
    start,
    stop,
    reset: resetDevice,
  };
}