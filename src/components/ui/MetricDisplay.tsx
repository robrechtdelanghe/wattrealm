
'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface MetricDisplayProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  color?: string;
}

export function MetricDisplay({
                                icon: Icon,
                                label,
                                value,
                                unit,
                                color = 'from-amber-400 to-orange-600'
                              }: MetricDisplayProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative"
    >
      <div className="bg-game-panel/50 rounded-game p-4 border border-game-border hover:border-game-accent transition-colors">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-full bg-gradient-to-br ${color}`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <div className="text-xs text-gray-400 font-game uppercase tracking-wider">
              {label}
            </div>
            <div className="flex items-baseline gap-1">
              <motion.div
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl font-game font-bold text-white"
              >
                {value.toFixed(0)}
              </motion.div>
              <div className="text-sm text-gray-400 font-game">
                {unit}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}