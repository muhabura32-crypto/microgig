'use client';

import Link from 'next/link';
import { 
  Clock, 
  MapPin, 
  ArrowRight, 
  DollarSign,
  TrendingUp,
  CheckCircle,
  Star
} from 'lucide-react';
import { formatCurrency, getTaskTypeIcon } from '@/lib/utils';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    description?: string | null;
    taskType: string;
    payout: number;
    currency?: string;
    country?: string | null;
    category?: string | null;
    thumbnailUrl?: string | null;
    estimatedTime?: number | null;
    completedCount?: number;
    approvalRate?: number;
  };
}

export function TaskCard({ task }: TaskCardProps) {
  const icon = getTaskTypeIcon(task.taskType);

  return (
    <div className="task-card bg-surface border border-border rounded-2xl overflow-hidden group">
      {/* Thumbnail */}
      {task.thumbnailUrl ? (
        <div className="relative h-40 overflow-hidden">
          <img 
            src={task.thumbnailUrl} 
            alt={task.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 px-3 py-1 bg-background/80 backdrop-blur-sm rounded-full text-sm">
            {icon} {task.category || task.taskType}
          </div>
        </div>
      ) : (
        <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <span className="text-5xl">{icon}</span>
        </div>
      )}

      <div className="p-5">
        {/* Title */}
        <h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {task.title}
        </h3>

        {/* Description */}
        {task.description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Meta info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          {task.estimatedTime && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>~{task.estimatedTime} min</span>
            </div>
          )}
          {task.country && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{task.country}</span>
            </div>
          )}
          {task.completedCount !== undefined && (
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span>{task.completedCount}</span>
            </div>
          )}
        </div>

        {/* Payout and Action */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Earnings</p>
            <p className="text-xl font-bold text-primary">
              {formatCurrency(task.payout, task.currency || 'USD')}
            </p>
          </div>
          <Link
            href={`/tasks/${task.id}`}
            className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-xl transition-colors flex items-center gap-2"
          >
            Start Task
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats */}
        {task.approvalRate !== undefined && (
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
            <CheckCircle className="w-3 h-3 text-success" />
            <span>{task.approvalRate}% approval rate</span>
          </div>
        )}
      </div>
    </div>
  );
}
