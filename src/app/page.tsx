import { Suspense } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  DollarSign, 
  Shield, 
  Zap, 
  Globe, 
  Smartphone,
  Users,
  TrendingUp,
  Star,
  CheckCircle,
  Wallet,
  CreditCard,
  Gift,
  ChevronRight
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TaskCard } from '@/components/tasks/TaskCard';
import { StatsSection } from '@/components/home/StatsSection';
import { FeaturedTasksSkeleton } from '@/components/skeletons/FeaturedTasksSkeleton';
import { getTasks } from '@/lib/api/tasks';

export default async function HomePage() {
  const tasks = await getTasks({ limit: 6 });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface border border-primary/20 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
              <span className="text-sm text-muted-foreground">Now available in Nigeria, Kenya & Ghana</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display mb-6">
              <span className="gradient-text">Earn Money</span> Online
              <br />
              in Africa
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Complete surveys, install apps, and finish micro-tasks to earn real money. 
              Get paid directly to your Mobile Money or Bank Account.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link 
                href="/register" 
                className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                Start Earning Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/tasks" 
                className="w-full sm:w-auto px-8 py-4 bg-surface border border-border hover:border-primary/50 text-foreground font-semibold rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                Browse Tasks
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm">Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-secondary" />
                <span className="text-sm">Instant Payouts</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-sm">50K+ Users</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Features Section */}
      <section className="py-20 bg-surface/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Why Choose AfriGig?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We've built the most trusted micro-task platform specifically designed for African users
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">High Payouts</h3>
              <p className="text-muted-foreground text-sm">
                Earn up to $50 per task. We partner with top brands to bring you the best paying offers in Africa.
              </p>
            </div>

            <div className="p-6 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <Wallet className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Withdrawals</h3>
              <p className="text-muted-foreground text-sm">
                Withdraw to Mobile Money (MTN, Airtel), Bank Account, or Crypto. Minimum just $1!
              </p>
            </div>

            <div className="p-6 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Local Tasks</h3>
              <p className="text-muted-foreground text-sm">
                Tasks specifically available for your country. No more frustrated by unavailable offers.
              </p>
            </div>

            <div className="p-6 bg-background rounded-2xl border border-border hover:border-primary/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                <Smartphone className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Mobile First</h3>
              <p className="text-muted-foreground text-sm">
                Works perfectly on any device. Light mode for slow connections and data saving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tasks Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-2">
                Available Tasks
              </h2>
              <p className="text-muted-foreground">
                Fresh tasks updated in real-time
              </p>
            </div>
            <Link 
              href="/tasks" 
              className="hidden md:flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
            >
              View All Tasks
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <Suspense fallback={<FeaturedTasksSkeleton />}>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tasks.slice(0, 6).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </Suspense>

          <div className="mt-8 text-center md:hidden">
            <Link 
              href="/tasks" 
              className="inline-flex items-center gap-2 text-primary font-medium"
            >
              View All Tasks
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-surface/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start earning in 3 simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Create Account</h3>
              <p className="text-muted-foreground">
                Sign up for free in seconds. Just need your email and phone number.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-secondary">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Complete Tasks</h3>
              <p className="text-muted-foreground">
                Browse available tasks, complete offers, and submit your proof.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Paid</h3>
              <p className="text-muted-foreground">
                Withdraw your earnings to Mobile Money or Bank Account instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground">
              Join thousands of Africans earning money online
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-surface rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "AfriGig has been amazing! I earn about $50/month just by completing surveys during my commute. The payouts are super fast."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">AK</span>
                </div>
                <div>
                  <p className="font-medium">Amara K.</p>
                  <p className="text-sm text-muted-foreground">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "Finally a platform that works for Kenya! I use M-Pesa for withdrawals and it's so convenient. Highly recommend!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-secondary font-bold">JM</span>
                </div>
                <div>
                  <p className="font-medium">James M.</p>
                  <p className="text-sm text-muted-foreground">Nairobi, Kenya</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface rounded-2xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                "The best micro-task site for Ghana! Tasks are always available and the support team is very helpful."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">EO</span>
                </div>
                <div>
                  <p className="font-medium">Esther O.</p>
                  <p className="text-sm text-muted-foreground">Accra, Ghana</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden bg-gradient-to-r from-primary to-primary/80 rounded-3xl p-8 md:p-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">
                Ready to Start Earning?
              </h2>
              <p className="text-white/80 mb-8 text-lg">
                Join 50,000+ Africans already earning money on AfriGig. 
                It's free to join and only takes 30 seconds!
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/register" 
                  className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-semibold rounded-xl hover:bg-white/90 transition-colors"
                >
                  Create Free Account
                </Link>
                <Link 
                  href="/login" 
                  className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20"
                >
                  Sign In
                </Link>
              </div>
              <p className="text-white/60 text-sm mt-4">
                No credit card required • Instant registration
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
