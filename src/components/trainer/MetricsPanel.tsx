'use client';

import { Zap, Gauge, MapPin, Heart, Lock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { MetricDisplay } from '@/components/ui/MetricDisplay';
import { useTrainer } from '@/hooks/useTrainer';

const metricPreviews = [
  { icon: Zap, label: 'Power', unit: 'W', color: 'from-yellow-400 to-orange-600' },
  { icon: Gauge, label: 'Cadence', unit: 'RPM', color: 'from-blue-400 to-blue-600' },
  { icon: MapPin, label: 'Speed', unit: 'km/h', color: 'from-green-400 to-green-600' },
  { icon: Heart, label: 'Distance', unit: 'km', color: 'from-amber-400 to-orange-600' },
];

export function MetricsPanel() {
  const { currentMetrics, isConnected } = useTrainer();

  if (!isConnected) {
    return (
      <Card className="relative overflow-hidden">
        <h2 className="text-2xl font-game font-bold text-white mb-4 text-center opacity-40">
          ⚔️ Rider Stats ⚔️
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 opacity-30 pointer-events-none select-none">
          {metricPreviews.map(({ icon: Icon, label, unit, color }) => (
            <div
              key={label}
              className="bg-game-panel/50 rounded-game p-4 border border-game-border"
            >
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-full bg-gradient-to-br ${color}`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-gray-400 font-game uppercase tracking-wider">{label}</div>
                  <div className="flex items-baseline gap-1">
                    <div className="text-3xl font-game font-bold text-white">—</div>
                    <div className="text-sm text-gray-400 font-game">{unit}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Lock overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-game-bg/30 backdrop-blur-[2px] rounded-game-lg">
          <Lock className="w-7 h-7 text-amber-400" />
          <p className="text-sm font-game text-gray-300">Connect to unlock rider stats</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-2xl font-game font-bold text-white mb-4 text-center">
        ⚔️ Rider Stats ⚔️
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MetricDisplay
          icon={Zap}
          label="Power"
          value={currentMetrics.power || 0}
          unit="W"
          color="from-yellow-400 to-orange-600"
        />
        <MetricDisplay
          icon={Gauge}
          label="Cadence"
          value={currentMetrics.cadence || 0}
          unit="RPM"
          color="from-blue-400 to-blue-600"
        />
        <MetricDisplay
          icon={MapPin}
          label="Speed"
          value={currentMetrics.speed || 0}
          unit="km/h"
          color="from-green-400 to-green-600"
        />
        <MetricDisplay
          icon={Heart}
          label="Distance"
          value={(currentMetrics.distance || 0) / 1000}
          unit="km"
          color="from-amber-400 to-orange-600"
        />
      </div>
    </Card>
  );
}