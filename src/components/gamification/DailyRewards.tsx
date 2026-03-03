'use client';

import { useState } from 'react';
import { Gift, Check, Lock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DailyRewardsProps {
  currentStreak: number;
  lastCheckIn?: Date;
  onClaim: () => void;
}

const rewards = [
  { day: 1, amount: 0.10, claimed: false, current: false },
  { day: 2, amount: 0.15, claimed: false, current: false },
  { day: 3, amount: 0.20, claimed: false, current: false },
  { day: 4, amount: 0.25, claimed: false, current: false },
  { day: 5, amount: 0.30, claimed: false, current: false },
  { day: 6, amount: 0.40, claimed: false, current: false },
  { day: 7, amount: 1.00, claimed: false, current: true, bonus: true },
];

export function DailyRewards({ currentStreak, lastCheckIn, onClaim }: DailyRewardsProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const canClaim = lastCheckIn 
    ? new Date().getDate() !== lastCheckIn.getDate()
    : true;
    
  const currentDay = Math.min(currentStreak, 7);

  const handleClaim = () => {
    if (!canClaim) return;
    
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      onClaim();
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-6 border border-primary/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
            <Gift className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Daily Rewards</h3>
            <p className="text-sm text-muted-foreground">Day {currentDay} of 7</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Streak</p>
          <p className="text-2xl font-bold text-secondary">{currentStreak} 🔥</p>
        </div>
      </div>

      {/* Reward Grid */}
      <div className="grid grid-cols-7 gap-2 mb-6">
        {rewards.map((reward, index) => {
          const isUnlocked = index < currentDay;
          const isCurrent = index === currentDay - 1;
          
          return (
            <div
              key={reward.day}
              className={cn(
                "relative flex flex-col items-center justify-center p-2 rounded-xl transition-all",
                isUnlocked 
                  ? "bg-success/20 border-2 border-success" 
                  : isCurrent 
                    ? "bg-primary/20 border-2 border-primary animate-pulse"
                    : "bg-surface/50 border border-border"
              )}
            >
              {isUnlocked ? (
                <Check className="w-5 h-5 text-success" />
              ) : isCurrent ? (
                <Sparkles className="w-5 h-5 text-primary" />
              ) : (
                <Lock className="w-4 h-4 text-muted-foreground" />
              )}
              <span className={cn(
                "text-xs mt-1 font-medium",
                isUnlocked ? "text-success" : "text-muted-foreground"
              )}>
                ${reward.amount.toFixed(2)}
              </span>
              {reward.bonus && (
                <span className="absolute -top-1 -right-1 text-[10px] bg-secondary text-black px-1 rounded-full">
                  BONUS
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Claim Button */}
      <button
        onClick={handleClaim}
        disabled={!canClaim || isAnimating}
        className={cn(
          "w-full py-4 rounded-xl font-bold text-lg transition-all",
          canClaim
            ? "bg-primary hover:bg-primary/90 text-white"
            : "bg-surface text-muted-foreground cursor-not-allowed",
          isAnimating && "animate-bounce"
        )}
      >
        {isAnimating ? (
          <span className="flex items-center justify-center gap-2">
            <Sparkles className="w-5 h-5 animate-spin" />
            Claiming...
          </span>
        ) : canClaim ? (
          `Claim Day ${currentDay} Reward`
        ) : (
          "Come back tomorrow!"
        )}
      </button>

      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-20px',
                backgroundColor: ['#FFA500', '#008751', '#FFD700', '#00FF00'][Math.floor(Math.random() * 4)],
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
