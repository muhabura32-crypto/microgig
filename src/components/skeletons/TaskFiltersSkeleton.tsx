export function TaskFiltersSkeleton() {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6 animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div className="h-6 w-16 bg-muted rounded" />
        <div className="h-4 w-20 bg-muted rounded" />
      </div>

      <div className="space-y-6">
        {/* Search */}
        <div className="h-12 bg-muted rounded-xl" />

        {/* Country */}
        <div>
          <div className="h-4 w-20 bg-muted rounded mb-3" />
          <div className="h-12 bg-muted rounded-xl" />
        </div>

        {/* Category */}
        <div>
          <div className="h-4 w-24 bg-muted rounded mb-3" />
          <div className="h-12 bg-muted rounded-xl" />
        </div>

        {/* Type */}
        <div>
          <div className="h-4 w-16 bg-muted rounded mb-3" />
          <div className="h-12 bg-muted rounded-xl" />
        </div>

        {/* Payout */}
        <div>
          <div className="h-4 w-28 bg-muted rounded mb-3" />
          <div className="h-12 bg-muted rounded-xl" />
        </div>
      </div>
    </div>
  );
}
