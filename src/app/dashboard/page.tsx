'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TaskCard } from '@/components/tasks/TaskCard';
import { DailyRewards } from '@/components/gamification/DailyRewards';
import { SpinWheel } from '@/components/gamification/SpinWheel';
import { Leaderboard } from '@/components/gamification/Leaderboard';
import { useAuth } from '@/hooks/useAuth';
import { 
  Wallet, 
  TrendingUp, 
  Target, 
  Gift, 
  Zap, 
  Trophy,
  ChevronRight,
  Sparkles,
  Star,
  Flame,
  Crown
} from 'lucide-react';
import { calculateLevel, LEVELS, ACHIEVEMENTS } from '@/lib/gamification';
import { formatCurrency, getCountryFlag } from '@/lib/utils';

// Mock leaderboard data
const mockLeaderboard = [
  { rank: 1, id: '1', username: 'AmaraK', country: 'NG', lifetimeEarnings: 1542.50, avatar: 'AK' },
  { rank: 2, id: '2', username: 'JamesM', country: 'KE', lifetimeEarnings: 1287.25, avatar: 'JM' },
  { rank: 3, id: '3', username: 'EstherO', country: 'GH', lifetimeEarnings: 1156.00, avatar: 'EO' },
  { rank: 4, id: '4', username: 'PaulR', country: 'RW', lifetimeEarnings: 987.50, avatar: 'PR' },
  { rank: 5, id: '5', username: 'SarahT', country: 'UG', lifetimeEarnings: 856.75, avatar: 'ST' },
  { rank: 6, id: '6', username: 'JohnD', country: 'NG', lifetimeEarnings: 745.00, avatar: 'JD' },
  { rank: 7, id: '7', username: 'MaryK', country: 'KE', lifetimeEarnings: 612.25, avatar: 'MK' },
];

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const [leaderboardType, setLeaderboardType] = useState<'daily' | 'weekly' | 'monthly' | 'allTime'>('weekly');
  const [spins, setSpins] = useState(3);
  
  // Mock user stats
  const userStats = {
    balance: 45.50,
    points: 450,
    streak: 5,
    totalTasks: 127,
    lifetimeEarnings: 234.50,
  };
  
  const levelInfo = calculateLevel(userStats.points);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">
                  Welcome back{user?.username ? `, ${user.username}` : ''}! 👋
                </h1>
                <p className="text-white/80">
                  You have 12 new tasks available! Complete them to earn more.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{userStats.streak}</p>
                  <p className="text-white/80 text-sm">Day Streak 🔥</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-surface rounded-xl p-4 border border-border">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center mb-3">
                    <Wallet className="w-5 h-5 text-success" />
                  </div>
                  <p className="text-sm text-muted-foreground">Balance</p>
                  <p className="text-xl font-bold">{formatCurrency(userStats.balance)}</p>
                </div>
                <div className="bg-surface rounded-xl p-4 border border-border">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Total Earned</p>
                  <p className="text-xl font-bold">{formatCurrency(userStats.lifetimeEarnings)}</p>
                </div>
                <div className="bg-surface rounded-xl p-4 border border-border">
                  <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center mb-3">
                    <Target className="w-5 h-5 text-secondary" />
                  </div>
                  <p className="text-sm text-muted-foreground">Tasks Done</p>
                  <p className="text-xl font-bold">{userStats.totalTasks}</p>
                </div>
                <div className="bg-surface rounded-xl p-4 border border-border">
                  <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center mb-3">
                    <Star className="w-5 h-5 text-yellow-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">Points</p>
                  <p className="text-xl font-bold">{userStats.points}</p>
                </div>
              </div>

              {/* Level Progress */}
              <div className="bg-surface rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-2xl">
                      {levelInfo.badge}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-lg">{levelInfo.name}</h3>
                        <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">
                          Level {levelInfo.level}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {levelInfo.points} points • {levelInfo.progress}% to {levelInfo.nextLevel?.name}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="h-3 bg-background rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                    style={{ width: `${levelInfo.progress}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Level {levelInfo.level}</span>
                  <span>{levelInfo.nextLevel?.points} pts</span>
                </div>
              </div>

              {/* Achievements */}
              <div className="bg-surface rounded-2xl p-6 border border-border">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-500/10 rounded-xl flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-yellow-500" />
                    </div>
                    <h3 className="font-bold">Achievements</h3>
                  </div>
                  <span className="text-sm text-muted-foreground">3/14 unlocked</span>
                </div>
                <div className="grid grid-cols-4 md:grid-cols-7 gap-3">
                  {ACHIEVEMENTS.slice(0, 7).map((achievement) => (
                    <div 
                      key={achievement.id}
                      className="flex flex-col items-center p-3 rounded-xl bg-background border border-border hover:border-primary/30 transition-colors cursor-pointer"
                      title={`${achievement.name}: ${achievement.description}`}
                    >
                      <span className="text-2xl">{achievement.icon}</span>
                      <span className="text-[10px] text-muted-foreground text-center mt-1">
                        +${achievement.reward}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Tasks */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Quick Tasks</h3>
                  <a href="/tasks" className="text-primary text-sm flex items-center gap-1">
                    View All <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Rwanda Tasks Highlight */}
                  <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-4 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">🇷🇼</span>
                      <h4 className="font-semibold">Rwanda Tasks</h4>
                      <span className="px-2 py-0.5 bg-success/20 text-success text-xs rounded-full">
                        HOT
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      New MTN & Airtel Rwanda tasks available
                    </p>
                    <a href="/tasks?country=RW" className="text-primary text-sm font-medium">
                      Browse RW Tasks →
                    </a>
                  </div>

                  <div className="bg-surface rounded-xl p-4 border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-secondary" />
                      <h4 className="font-semibold">Quick Surveys</h4>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Earn $1-3 in 5 minutes
                    </p>
                    <a href="/tasks?type=SURVEY" className="text-primary text-sm font-medium">
                      Start Survey →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Daily Rewards */}
              <DailyRewards 
                currentStreak={userStats.streak}
                onClaim={() => console.log('Claimed!')}
              />

              {/* Spin Wheel */}
              <SpinWheel 
                spinsRemaining={spins}
                onSpin={() => setSpins(s => Math.max(0, s - 1))}
              />

              {/* Leaderboard */}
              <Leaderboard 
                users={mockLeaderboard}
                currentUserId="current-user"
                type={leaderboardType}
                onTypeChange={setLeaderboardType}
              />

              {/* Referral Banner */}
              <div className="bg-gradient-to-r from-secondary/20 to-primary/20 rounded-2xl p-6 border border-secondary/20">
                <div className="flex items-center gap-3 mb-3">
                  <Crown className="w-6 h-6 text-secondary" />
                  <h3 className="font-bold">Refer Friends</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Earn 5% of your referrals' lifetime earnings!
                </p>
                <div className="bg-background rounded-lg p-3 mb-3">
                  <p className="text-xs text-muted-foreground mb-1">Your referral code</p>
                  <p className="font-mono font-bold text-lg">DEMO1234</p>
                </div>
                <button className="w-full py-3 bg-secondary hover:bg-secondary/90 text-black font-bold rounded-xl transition-colors">
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
