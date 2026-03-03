export function FeaturedTasksSkeleton() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div 
          key={i} 
          className="bg-surface border border-border rounded-2xl overflow-hidden"
        >
          <div className="h-40 bg-muted animate-pulse" />
          <div className="p-5 space-y-3">
            <div className="h-5 bg-muted animate-pulse rounded w-3/4" />
            <div className="h-4 bg-muted animate-pulse rounded w-full" />
            <div className="flex gap-4">
              <div className="h-3 bg-muted animate-pulse rounded w-16" />
              <div className="h-3 bg-muted animate-pulse rounded w-16" />
            </div>
            <div className="pt-4 border-t border-border flex justify-between">
              <div className="h-6 bg-muted animate-pulse rounded w-20" />
              <div className="h-10 bg-muted animate-pulse rounded-xl w-28" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
