'use client';

import { Chrome, Lock, Cpu } from 'lucide-react';

const requirements = [
  {
    icon: Chrome,
    label: 'Chrome, Edge, or Opera',
    detail: 'Web Bluetooth API required',
  },
  {
    icon: Lock,
    label: 'HTTPS or localhost',
    detail: 'Secure context needed',
  },
  {
    icon: Cpu,
    label: 'Smart Trainer with FTMS',
    detail: 'Elite, Wahoo, Tacx, and more',
  },
];

export function RequirementsNotice() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {requirements.map(({ icon: Icon, label, detail }) => (
        <div
          key={label}
          className="flex items-center gap-2 bg-game-panel/60 border border-game-border rounded-game px-3 py-2"
        >
          <Icon className="w-4 h-4 text-amber-400 flex-shrink-0" />
          <div>
            <div className="text-xs font-game text-white leading-tight">{label}</div>
            <div className="text-xs font-game text-gray-500 leading-tight">{detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
