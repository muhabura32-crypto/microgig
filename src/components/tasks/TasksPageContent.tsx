'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import TaskCard from './TaskCard';
import TaskFilters from './TaskFilters';

interface Task {
  id: string;
  title: string;
  description: string;
  payout: number;
  category: string;
  country: string;
  provider: string;
  difficulty: string;
  estimatedTime: string;
  requirements: string[];
}

interface TasksPageContentProps {
  country?: string;
  countryName?: string;
  category?: string;
  categoryName?: string;
}

export default function TasksPageContent({ 
  country, 
  countryName, 
  category, 
  categoryName 
}: TasksPageContentProps) {
  const searchParams = useSearchParams();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: category || searchParams.get('category') || '',
    country: country || searchParams.get('country') || '',
    minPayout: searchParams.get('minPayout') || '',
    difficulty: searchParams.get('difficulty') || '',
    sortBy: searchParams.get('sortBy') || 'payout',
  });

  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.category) params.set('category', filters.category);
        if (filters.country) params.set('country', filters.country);
        if (filters.minPayout) params.set('minPayout', filters.minPayout);
        if (filters.difficulty) params.set('difficulty', filters.difficulty);
        params.set('sortBy', filters.sortBy);

        const response = await fetch(`/api/tasks?${params.toString()}`);
        const data = await response.json();
        setTasks(data.tasks || []);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [filters]);

  const pageTitle = countryName 
    ? `Earn Money in ${countryName} - Available Tasks`
    : categoryName 
      ? `${categoryName} Tasks - Earn Money Online`
      : 'Available Tasks';

  const pageDescription = countryName
    ? `Browse and complete micro-tasks available in ${countryName}. Earn money via Mobile Money, Bank Transfer, or Crypto.`
    : categoryName
      ? `Find high-paying ${categoryName.toLowerCase()} tasks. Complete surveys, installs, and more to earn money.`
      : 'Browse available micro-tasks and earn money online.';

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{pageTitle}</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            {pageDescription}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-2xl font-bold">{tasks.length}</span>
              <span className="ml-2">Tasks Available</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <span className="text-2xl font-bold">$0.50 - $50</span>
              <span className="ml-2">Avg. Payout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-1/4">
            <TaskFilters 
              filters={filters}
              onFilterChange={setFilters}
              showCountry={!country}
              showCategory={!category}
            />
          </div>

          {/* Task List */}
          <div className="lg:w-3/4">
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="bg-white rounded-xl p-6 animate-pulse">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : tasks.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks found</h3>
                <p className="text-gray-600">Try adjusting your filters or check back later for new opportunities.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SEO Content Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to Earn Money with Tasks in {countryName || 'Africa'}
          </h2>
          <div className="prose max-w-none text-gray-700">
            <p className="mb-4">
              Welcome to AfriGig, the leading platform for earning money online in Africa. 
              {countryName && ` We offer exclusive tasks for users in ${countryName}.`}
              Our platform connects you with high-paying micro-tasks from top global providers.
            </p>
            <h3 className="text-xl font-semibold mb-2">Getting Started is Easy</h3>
            <ol className="list-decimal pl-5 space-y-2 mb-4">
              <li>Create your free AfriGig account</li>
              <li>Browse available tasks in your country</li>
              <li>Complete tasks according to requirements</li>
              <li>Submit proof and earn instant rewards</li>
              <li>Withdraw your earnings via Mobile Money or Bank Transfer</li>
            </ol>
            <h3 className="text-xl font-semibold mb-2">Why Choose AfriGig?</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Instant payments via MTN, Airtel, and M-Pesa</li>
              <li>Low minimum withdrawal ($1 for Mobile Money)</li>
              <li>Tasks available in multiple African countries</li>
              <li>24/7 customer support</li>
              <li>Daily rewards and bonuses</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
