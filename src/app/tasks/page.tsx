import { Suspense } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { FeaturedTasksSkeleton } from '@/components/skeletons/FeaturedTasksSkeleton';
import { getTasks, getTaskCategories } from '@/lib/api/tasks';
import { TaskFiltersSkeleton } from '@/components/skeletons/TaskFiltersSkeleton';

export const metadata = {
  title: 'Browse Tasks',
  description: available 'Find micro-tasks, surveys, and offers. Filter by country, category, and payout to find the best tasks for you.',
};

export default async function TasksPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const country = typeof searchParams.country === 'string' ? searchParams.country : undefined;
  const category = typeof searchParams.category === 'string' ? searchParams.category : undefined;
  const type = typeof searchParams.type === 'string' ? searchParams.type : undefined;
  const minPayout = typeof searchParams.minPayout === 'string' ? parseFloat(searchParams.minPayout) : undefined;

  const tasks = await getTasks({
    country,
    category,
    taskType: type,
    minPayout,
    limit: 24,
  });

  const categories = await getTaskCategories();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">
              Available Tasks
            </h1>
            <p className="text-muted-foreground">
              Browse {tasks.length} available tasks. Filter by country, category, and payout.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="w-full lg:w-72 flex-shrink-0">
              <Suspense fallback={<TaskFiltersSkeleton />}>
                <TaskFilters 
                  categories={categories} 
                  currentFilters={{
                    country,
                    category,
                    type,
                    minPayout,
                  }}
                />
              </Suspense>
            </aside>

            {/* Tasks Grid */}
            <div className="flex-1">
              {tasks.length === 0 ? (
                <div className="text-center py-16 bg-surface rounded-2xl">
                  <p className="text-muted-foreground mb-4">No tasks found matching your criteria</p>
                  <p className="text-sm text-muted-foreground">
                    Try adjusting your filters or check back later for new tasks.
                  </p>
                </div>
              ) : (
                <Suspense fallback={<FeaturedTasksSkeleton />}>
                  <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {tasks.map((task) => (
                      <TaskCard key={task.id} task={task} />
                    ))}
                  </div>
                </Suspense>
              )}

              {/* Load More */}
              {tasks.length >= 24 && (
                <div className="text-center mt-8">
                  <button className="px-8 py-3 bg-surface border border-border hover:border-primary/30 rounded-xl font-medium transition-colors">
                    Load More Tasks
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
