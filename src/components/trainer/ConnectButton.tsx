'use client';

import { Bluetooth, BluetoothOff } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useTrainer } from '@/hooks/useTrainer';

export function ConnectButton() {
  const { isConnected, isConnecting, isBluetoothAvailable, connect, disconnect } = useTrainer();

  if (!isBluetoothAvailable) {
    return (
      <div className="text-center">
        <BluetoothOff className="w-8 h-8 mx-auto mb-2 text-red-400" />
        <p className="text-white font-game">Web Bluetooth not available</p>
        <p className="text-sm text-gray-400 mt-1">
          Please use Chrome, Edge, or Opera browser
        </p>
      </div>
    );
  }

  return (
    <Button
      size="lg"
      variant={isConnected ? 'danger' : 'primary'}
      onClick={isConnected ? disconnect : connect}
      disabled={isConnecting}
      className="w-full"
    >
      <div className="flex items-center justify-center gap-2">
        <Bluetooth className="w-5 h-5" />
        {isConnecting ? 'Connecting...' : isConnected ? 'Disconnect Trainer' : 'Connect Trainer'}
      </div>
    </Button>
  );
}