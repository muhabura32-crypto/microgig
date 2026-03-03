'use client';

import { useState } from 'react';
import { RotateCcw, Gift, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SpinWheelProps {
  spinsRemaining: number;
  onSpin: () => void;
  disabled?: boolean;
}

const segments = [
  { value: 0.01, label: '$0.01', color: '#FF6B6B' },
  { value: 0.05, label: '$0.05', color: '#4ECDC4' },
  { value: 0.10, label: '$0.10', color: '#FFE66D' },
  { value: 0.25, label: '$0.25', color: '#95E1D3' },
  { value: 0.50, label: '$0.50', color: '#F38181' },
  { value: 1.00, label: '$1.00', color: '#A8D8EA' },
  { value: 2.00, label: '$2.00', color: '#FFA500' },
  { value: 0, label: 'Try Again', color: '#95A5A6' },
];

export function SpinWheel({ spinsRemaining, onSpin, disabled }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [lastResult, setLastResult] = useState<{ value: number; label: string } | null>(null);

  const handleSpin = () => {
    if (isSpinning || spinsRemaining <= 0 || disabled) return;
    
    setIsSpinning(true);
    
    // Random rotation between 5-10 full spins
    const newRotation = rotation + (1800 + Math.random() * 1800);
    setRotation(newRotation);
    
    // Calculate result after animation
    setTimeout(() => {
      const segmentIndex = Math.floor(((newRotation % 360) / 45)) % segments.length;
      const result = segments[segmentIndex];
      setLastResult(result);
      setIsSpinning(false);
      onSpin();
    }, 4000);
  };

  return (
    <div className="bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl p-6 border border-secondary/20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center">
            <Gift className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="font-bold">Spin & Win!</h3>
            <p className="text-xs text-muted-foreground">Free daily spins</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Spins left</p>
          <p className="text-2xl font-bold text-secondary">{spinsRemaining}</p>
        </div>
      </div>

      {/* Wheel */}
      <div className="relative w-64 h-64 mx-auto mb-4">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[25px] border-t-secondary" />
        </div>
        
        {/* Wheel */}
        <div 
          className="w-full h-full rounded-full border-4 border-surface overflow-hidden transition-transform ease-out"
          style={{ 
            transform: `rotate(${rotation}deg)`,
            transitionDuration: '4s'
          }}
        >
          {segments.map((segment, index) => (
            <div
              key={index}
              className="absolute w-1/2 h-1/2 origin-bottom-right"
              style={{
                backgroundColor: segment.color,
                transform: `rotate(${index * 45}deg)`,
                clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
              }}
            >
              <span 
                className="absolute bottom-2 right-2 text-xs font-bold text-black"
                style={{ transform: 'rotate(22.5deg)' }}
              >
                {segment.label}
              </span>
            </div>
          ))}
        </div>

        {/* Center */}
        <div className="absolute inset-0 m-auto w-16 h-16 bg-surface rounded-full flex items-center justify-center border-4 border-primary z-10">
          <Zap className="w-8 h-8 text-secondary" />
        </div>
      </div>

      {/* Result */}
      {lastResult && !isSpinning && (
        <div className="text-center mb-4 p-3 bg-success/20 rounded-xl animate-bounce">
          <p className="text-success font-bold">
            🎉 You won {lastResult.label}!
          </p>
        </div>
      )}

      {/* Spin Button */}
      <button
        onClick={handleSpin}
        disabled={isSpinning || spinsRemaining <= 0 || disabled}
        className={cn(
          "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all",
          isSpinning || spinsRemaining <= 0 || disabled
            ? "bg-surface text-muted-foreground cursor-not-allowed"
            : "bg-secondary hover:bg-secondary/90 text-black"
        )}
      >
        {isSpinning ? (
          <>
            <RotateCcw className="w-5 h-5 animate-spin" />
            Spinning...
          </>
        ) : (
          <>
            <Gift className="w-5 h-5" />
            {spinsRemaining > 0 ? 'Spin Now!' : 'No spins left'}
          </>
        )}
      </button>

      <p className="text-xs text-center text-muted-foreground mt-2">
        Watch an ad to get +1 spin!
      </p>
    </div>
  );
}
