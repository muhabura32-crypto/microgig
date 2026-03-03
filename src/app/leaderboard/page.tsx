import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Leaderboard } from '@/components/gamification/Leaderboard';
import { getLeaderboard, getEarningsStats } from '@/lib/api/leaderboard';

// Mock data for server-side rendering
const mockLeaderboard = [
  { rank: 1, id: '1', username: 'AmaraK', country: 'NG', lifetimeEarnings: 1542.50, avatar: 'AK' },
  { rank: 2, id: '2', username: 'JamesM', country: 'KE', lifetimeEarnings: 1287.25, avatar: 'JM' },
  { rank: 3, id: '3', username: 'EstherO', country: 'GH', lifetimeEarnings: 1156.00, avatar: 'EO' },
  { rank: 4, id: '4', username: 'PaulR', country: 'RW', lifetimeEarnings: 987.50, avatar: 'PR' },
  { rank: 5, id: '5', username: 'SarahT', country: 'UG', lifetimeEarnings: 856.75, avatar: 'ST' },
  { rank: 6, id: '6', username: 'JohnD', country: 'NG', lifetimeEarnings: 745.00, avatar: 'JD' },
  { rank: 7, id: '7', username: 'MaryK', country: 'KE', lifetimeEarnings: 612.25, avatar: 'MK' },
  { rank: 8, id: '8', username: 'DavidL', country: 'RW', lifetimeEarnings: 598.00, avatar: 'DL' },
  { rank: 9, id: '9', username: 'GraceM', country: 'GH', lifetimeEarnings: 545.50, avatar: 'GM' },
  { rank: 10, id: '10', username: 'PeterK', country: 'TZ', lifetimeEarnings: 487.25, avatar: 'PK' },
];

export const metadata = {
  title: 'Leaderboard',
  description: 'Top earners on AfriGig. See who is making the most money.',
};

export default async function LeaderboardPage() {
  // In production, fetch from database
  // const leaderboard = await getLeaderboard('allTime');
  const leaderboard = mockLeaderboard;
  
  // Get global stats
  // const stats = await getEarningsStats();
  const stats = {
    today: 1245.50,
    week: 8932.00,
    month: 34567.89,
    total: 1500000,
    todayTasks: 456,
    totalTasks: 250000,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">
              🏆 Leaderboard
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See who's earning the most on AfriGig. Compete for top positions and win bonus prizes!
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <div className="bg-surface rounded-xl p-6 border border-border text-center">
              <p className="text-3xl font-bold text-primary">${stats.today.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Earned Today</p>
            </div>
            <div className="bg-surface rounded-xl p-6 border border-border text-center">
              <p className="text-3xl font-bold text-secondary">${stats.week.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">This Week</p>
            </div>
            <div className="bg-surface rounded-xl p-6 border border-border text-center">
              <p className="text-3xl font-bold text-success">${(stats.total / 1000000).toFixed(1)}M+</p>
              <p className="text-sm text-muted-foreground">Total Paid</p>
            </div>
            <div className="bg-surface rounded-xl p-6 border border-border text-center">
              <p className="text-3xl font-bold text-yellow-500">{(stats.totalTasks / 1000).toFixed(0)}K+</p>
              <p className="text-sm text-muted-foreground">Tasks Completed</p>
            </div>
          </div>

          {/* Country Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <button className="px-4 py-2 bg-primary text-white rounded-xl font-medium">
              All Countries
            </button>
            <button className="px-4 py-2 bg-surface border border-border hover:border-primary/30 rounded-xl font-medium">
              🇳🇬 Nigeria
            </button>
            <button className="px-4 py-2 bg-surface border border-border hover:border-primary/30 rounded-xl font-medium">
              🇰🇪 Kenya
            </button>
            <button className="px-4 py-2 bg-surface border border-border hover:border-primary/30 rounded-xl font-medium">
              🇬🇭 Ghana
            </button>
            <button className="px-4 py-2 bg-surface border border-border hover:border-primary/30 rounded-xl font-medium">
              🇷🇼 Rwanda
            </button>
          </div>

          {/* Leaderboard */}
          <div className="max-w-2xl mx-auto">
            <Leaderboard 
              users={leaderboard}
              type="allTime"
              onTypeChange={() => {}}
            />
          </div>

          {/* Prize Info */}
          <div className="mt-12 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-2xl p-8 border border-secondary/20 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-4">🏅 Weekly Contest</h2>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-background rounded-xl">
                <p className="text-3xl mb-2">🥇</p>
                <p className="font-bold">1st Place</p>
                <p className="text-primary font-bold text-xl">$50</p>
              </div>
              <div className="p-4 bg-background rounded-xl">
                <p className="text-3xl mb-2">🥈</p>
                <p className="font-bold">2nd Place</p>
                <p className="text-primary font-bold text-xl">$25</p>
              </div>
              <div className="p-4 bg-background rounded-xl">
                <p className="text-3xl mb-2">🥉</p>
                <p className="font-bold">3rd Place</p>
                <p className="text-primary font-bold text-xl">$10</p>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Contest resets every Sunday at midnight. Top earners by country also win!
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
