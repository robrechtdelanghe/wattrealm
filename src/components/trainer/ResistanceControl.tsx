'use client';

import { useState, useEffect } from 'react';
import { Mountain, Lock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useTrainer } from '@/hooks/useTrainer';

export function ResistanceControl() {
  const { isConnected, targetResistance, changeResistance } = useTrainer();
  const [localValue, setLocalValue] = useState(targetResistance);

  useEffect(() => {
    setLocalValue(targetResistance);
  }, [targetResistance]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    setLocalValue(value);
  };

  const handleChangeComplete = () => {
    if (localValue !== targetResistance) {
      changeResistance(localValue);
    }
  };

  if (!isConnected) {
    return (
      <Card className="relative overflow-hidden">
        <div className="opacity-30 pointer-events-none select-none">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-game font-bold text-white flex items-center gap-2">
              <Mountain className="w-6 h-6 text-amber-400" />
              Hill Steepness
            </h2>
            <div className="text-3xl font-game font-bold text-amber-400">0%</div>
          </div>
          <div className="space-y-4">
            <div className="w-full h-3 bg-game-bg rounded-full" />
            <div className="flex justify-between text-sm text-gray-400 font-game">
              <span>Flat</span>
              <span>Steep Climb</span>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-game-bg/30 backdrop-blur-[2px] rounded-game-lg">
          <Lock className="w-7 h-7 text-amber-400" />
          <p className="text-sm font-game text-gray-300">Connect to control resistance</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-game font-bold text-white flex items-center gap-2">
          <Mountain className="w-6 h-6 text-amber-400" />
          Hill Steepness
        </h2>
        <div className="text-3xl font-game font-bold text-amber-400">
          {localValue}%
        </div>
      </div>

      <div className="space-y-4">
        <input
          type="range"
          min="0"
          max="100"
          value={localValue}
          onChange={handleChange}
          onMouseUp={handleChangeComplete}
          onTouchEnd={handleChangeComplete}
          className="w-full h-3 bg-game-bg rounded-full appearance-none cursor-pointer
                     [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:w-6
                     [&::-webkit-slider-thumb]:h-6
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:bg-gradient-to-br
                     [&::-webkit-slider-thumb]:from-amber-400
                     [&::-webkit-slider-thumb]:to-orange-600
                     [&::-webkit-slider-thumb]:shadow-game
                     [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-webkit-slider-thumb]:transition-transform
                     [&::-webkit-slider-thumb]:hover:scale-110
                     [&::-moz-range-thumb]:w-6
                     [&::-moz-range-thumb]:h-6
                     [&::-moz-range-thumb]:rounded-full
                     [&::-moz-range-thumb]:bg-gradient-to-br
                     [&::-moz-range-thumb]:from-amber-400
                     [&::-moz-range-thumb]:to-orange-600
                     [&::-moz-range-thumb]:border-0
                     [&::-moz-range-thumb]:shadow-game
                     [&::-moz-range-thumb]:cursor-pointer
                     [&::-moz-range-thumb]:transition-transform
                     [&::-moz-range-thumb]:hover:scale-110"
        />

        <div className="flex justify-between text-sm text-gray-400 font-game">
          <span>Flat</span>
          <span>Steep Climb</span>
        </div>
      </div>

      <p className="text-xs text-gray-400 mt-4 text-center font-game">
        Adjust the hill steepness to change resistance
      </p>
    </Card>
  );
}