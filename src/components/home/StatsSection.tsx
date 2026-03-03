import { Users, DollarSign, CheckCircle, Globe, TrendingUp } from 'lucide-react';

const stats = [
  {
    label: 'Total Users',
    value: '50,000+',
    icon: Users,
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    label: 'Tasks Completed',
    value: '2M+',
    icon: CheckCircle,
    color: 'text-secondary',
    bgColor: 'bg-secondary/10',
  },
  {
    label: 'Total Paid Out',
    value: '$1.5M+',
    icon: DollarSign,
    color: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    label: 'Countries',
    value: '13',
    icon: Globe,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
];

export function StatsSection() {
  return (
    <section className="py-16 bg-surface border-y border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`w-16 h-16 ${stat.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-success" />
              <span>Growing 20% monthly</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-primary" />
              <span>98% satisfaction rate</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-secondary" />
              <span>Available in 13 African countries</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
