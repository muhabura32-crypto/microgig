'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { getCountryName, getCountryFlag } from '@/lib/utils';

interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string | null;
  color?: string | null;
}

interface TaskFiltersProps {
  categories: Category[];
  currentFilters: {
    country?: string;
    category?: string;
    type?: string;
    minPayout?: number;
  };
}

const countries = [
  { code: 'NG', name: 'Nigeria' },
  { code: 'KE', name: 'Kenya' },
  { code: 'GH', name: 'Ghana' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'RW', name: 'Rwanda' },
  { code: 'UG', name: 'Uganda' },
  { code: 'TZ', name: 'Tanzania' },
];

const taskTypes = [
  { value: 'SURVEY', label: 'Surveys' },
  { value: 'APP_INSTALL', label: 'App Installs' },
  { value: 'VIDEO', label: 'Videos' },
  { value: 'SIGNUP', label: 'Signups' },
  { value: 'SOCIAL_FOLLOW', label: 'Social Follow' },
  { value: 'REVIEW', label: 'Reviews' },
  { value: 'DATA_ENTRY', label: 'Data Entry' },
  { value: 'IMAGE_LABEL', label: 'AI Training' },
];

export function TaskFilters({ categories, currentFilters }: TaskFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const updateFilter = useCallback((key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    
    router.push(`/tasks?${params.toString()}`);
  }, [router, searchParams]);

  const clearFilters = useCallback(() => {
    router.push('/tasks');
  }, [router]);

  const hasFilters = Object.values(currentFilters).some(v => v !== undefined);

  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold">Filters</h2>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
        />
      </div>

      {/* Country Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-3">Country</h3>
        <select
          value={currentFilters.country || ''}
          onChange={(e) => updateFilter('country', e.target.value || null)}
          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">All Countries</option>
          {countries.map((country) => (
            <option key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-3">Category</h3>
        <select
          value={currentFilters.category || ''}
          onChange={(e) => updateFilter('category', e.target.value || null)}
          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Task Type Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-3">Task Type</h3>
        <select
          value={currentFilters.type || ''}
          onChange={(e) => updateFilter('type', e.target.value || null)}
          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">All Types</option>
          {taskTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      {/* Min Payout Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-3">Minimum Payout</h3>
        <select
          value={currentFilters.minPayout?.toString() || ''}
          onChange={(e) => updateFilter('minPayout', e.target.value || null)}
          className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:border-primary transition-colors"
        >
          <option value="">Any</option>
          <option value="0.1">$0.10+</option>
          <option value="0.5">$0.50+</option>
          <option value="1">$1.00+</option>
          <option value="2">$2.00+</option>
          <option value="5">$5.00+</option>
        </select>
      </div>

      {/* Active Filters */}
      {hasFilters && (
        <div className="pt-4 border-t border-border">
          <h3 className="text-sm font-medium mb-3">Active Filters</h3>
          <div className="flex flex-wrap gap-2">
            {currentFilters.country && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                {getCountryFlag(currentFilters.country)} {getCountryName(currentFilters.country)}
                <button onClick={() => updateFilter('country', null)} className="ml-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {currentFilters.category && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                {currentFilters.category}
                <button onClick={() => updateFilter('category', null)} className="ml-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
