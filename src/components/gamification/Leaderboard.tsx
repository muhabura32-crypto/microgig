'use client';

import { useState } from 'react';
import { Trophy, Medal, Crown, TrendingUp, Users, DollarSign } from 'lucide-react';
import { cn, formatCurrency, getCountryFlag } from '@/lib/utils';

interface LeaderboardUser {
  rank: number;
  id: string;
  username: string;
  country: string;
  lifetimeEarnings: number;
  avatar: string;
}

interface LeaderboardProps {
  users: LeaderboardUser[];
  currentUserId?: string;
  type: 'daily' | 'weekly' | 'monthly' | 'allTime';
  onTypeChange: (type: 'daily' | 'weekly' | 'monthly' | 'allTime') => void;
}

export function Leaderboard({ users, currentUserId, type, onTypeChange }: LeaderboardProps) {
  const types = [
    { key: 'daily', label: 'Today' },
    { key: 'weekly', label: 'This Week' },
    { key: 'monthly', label: 'This Month' },
    { key: 'allTime', label: 'All Time' },
  ] as const;

  return (
    <div className="bg-surface rounded-2xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-secondary/20 rounded-xl flex items-center justify-center">
            <Trophy className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <h3 className="font-bold">Leaderboard</h3>
            <p className="text-xs text-muted-foreground">Top earners</p>
          </div>
        </div>
      </div>

      {/* Type Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {types.map((t) => (
          <button
            key={t.key}
            onClick={() => onTypeChange(t.key)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              type === t.key
                ? "bg-primary text-white"
                : "bg-background text-muted-foreground hover:bg-primary/10"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Top 3 */}
      <div className="flex justify-center gap-4 mb-6">
        {users.slice(0, 3).map((user, index) => (
          <div
            key={user.id}
            className={cn(
              "flex flex-col items-center p-4 rounded-xl",
              index === 0 && "bg-gradient-to-b from-yellow-500/20 to-transparent border border-yellow-500/30",
              index === 1 && "bg-gradient-to-b from-gray-400/20 to-transparent border border-gray-400/30",
              index === 2 && "bg-gradient-to-b from-amber-600/20 to-transparent border border-amber-600/30"
            )}
          >
            {index === 0 && <Crown className="w-6 h-6 text-yellow-500 mb-2" />}
            {index === 1 && <Medal className="w-6 h-6 text-gray-400 mb-2" />}
            {index === 2 && <Medal className="w-6 h-6 text-amber-600 mb-2" />}
            
            <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mb-2">
              <span className="text-xl font-bold">{user.avatar}</span>
            </div>
            
            <p className="font-bold text-sm">{user.username}</p>
            <p className="text-xs text-muted-foreground">{getCountryFlag(user.country)}</p>
            <p className="font-bold text-secondary mt-2">
              {formatCurrency(user.lifetimeEarnings)}
            </p>
          </div>
        ))}
      </div>

      {/* Rest of the list */}
      <div className="space-y-2">
        {users.slice(3).map((user) => (
          <div
            key={user.id}
            className={cn(
              "flex items-center gap-3 p-3 rounded-xl transition-colors",
              user.id === currentUserId && "bg-primary/10 border border-primary/30",
              user.id !== currentUserId && "hover:bg-background"
            )}
          >
            <span className="w-6 text-center font-bold text-muted-foreground">
              {user.rank}
            </span>
            
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="font-bold text-sm">{user.avatar}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">
                {user.username}
                {user.id === currentUserId && <span className="text-xs text-primary ml-2">(You)</span>}
              </p>
              <p className="text-xs text-muted-foreground">{getCountryFlag(user.country)}</p>
            </div>
            
            <p className="font-bold text-secondary">
              {formatCurrency(user.lifetimeEarnings)}
            </p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
        <div className="text-center">
          <p className="text-2xl font-bold text-primary">50K+</p>
          <p className="text-xs text-muted-foreground">Total Users</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-secondary">$1.5M+</p>
          <p className="text-xs text-muted-foreground">Paid Out</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-success">98%</p>
          <p className="text-xs text-muted-foreground">Satisfaction</p>
        </div>
      </div>
    </div>
  );
}
