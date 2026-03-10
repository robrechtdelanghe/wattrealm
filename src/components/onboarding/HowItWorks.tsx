'use client';

import { Bluetooth, Bike, Trophy } from 'lucide-react';
import { Card } from '@/components/ui/Card';

const steps = [
  {
    icon: Bluetooth,
    step: '01',
    title: 'Connect',
    description: 'Pair your smart trainer via Bluetooth in one click.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: Bike,
    step: '02',
    title: 'Ride',
    description: 'Pedal and see real-time power, cadence, and speed.',
    color: 'from-amber-400 to-orange-600',
  },
  {
    icon: Trophy,
    step: '03',
    title: 'Conquer',
    description: 'Tackle hills, track your stats, and level up your fitness.',
    color: 'from-green-400 to-green-600',
  },
];

export function HowItWorks() {
  return (
    <Card>
      <h2 className="text-lg font-game font-bold text-gray-300 text-center uppercase tracking-widest mb-5">
        How It Works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map(({ icon: Icon, step, title, description, color }) => (
          <div key={step} className="flex flex-col items-center text-center gap-3">
            <div className={`p-4 rounded-full bg-gradient-to-br ${color} shadow-game`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xs text-gray-500 font-game tracking-widest mb-0.5">
                STEP {step}
              </div>
              <div className="text-white font-game font-bold text-base">{title}</div>
              <p className="text-gray-400 text-sm font-game mt-1 leading-snug">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
