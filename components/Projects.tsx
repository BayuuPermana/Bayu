import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { WORKS } from '../data/works';
import type { WorkCategory, WorkItem } from '../types/work';
import WorkCard from './WorkCard';

const WorkSnapshotModal = React.lazy(() => import('./WorkSnapshotModal'));

type CategoryFilter = 'all' | WorkCategory;

const CATEGORY_TABS: ReadonlyArray<{ id: CategoryFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'dashboard', label: 'Dashboards' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'mobile_desktop', label: 'Mobile & Desktop' },
  { id: 'creative_3d', label: '3D & Creative' },
];

const Projects: React.FC = () => {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: WORKS.length,
      web: 0,
      dashboard: 0,
      healthcare: 0,
      mobile_desktop: 0,
      creative_3d: 0,
    };

    for (const work of WORKS) {
      counts[work.category] = (counts[work.category] ?? 0) + 1;
    }

    return counts;
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = category === 'all' && normalizedQuery === '';

  const filteredWorks = useMemo(() => {
    return WORKS.filter((work) => {
      if (category !== 'all' && work.category !== category) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return (
        work.title.toLowerCase().includes(normalizedQuery) ||
        work.summary.toLowerCase().includes(normalizedQuery) ||
        work.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        work.techStack.some((tech) => tech.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [category, normalizedQuery]);

  const visibleWorks = useMemo(() => {
    if (isDefaultView && !showAll) {
      return filteredWorks.filter((work) => work.featured);
    }
    return filteredWorks;
  }, [filteredWorks, isDefaultView, showAll]);

  return (
    <section
      id="projects"
      className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0c0c0e] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 text-zinc-900 dark:text-zinc-50">
              Visual Works &amp; Snapshots
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Selected web applications, clinical portals, analytical dashboards, and interactive interfaces with captured UI snapshots and HTML popup previews.
            </p>
          </div>

          <a
            href="https://github.com/BayuuPermana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 inline-flex items-center gap-1.5 font-medium shrink-0 whitespace-nowrap"
          >
            <span>View Public GitHub</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        {/* Discoverability Controls: Category Filter Pills & Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div
            role="group"
            aria-label="Filter visual works by category"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = category === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer border active:scale-[0.98] whitespace-nowrap ${
                    isActive
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 border-zinc-900 dark:border-zinc-100'
                      : 'bg-[#fafafa] dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
              size={17}
            />
            <input
              type="text"
              aria-label="Search visual works"
              placeholder="Search works or UI stack..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#fafafa] dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 focus:border-emerald-600 dark:focus:border-emerald-400 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-500 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search query"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-zinc-200/70 dark:hover:bg-zinc-800 text-zinc-500 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Works Grid or Empty State */}
        {visibleWorks.length === 0 ? (
          <div className="p-12 text-center border border-dashed border-zinc-300 dark:border-zinc-700 rounded-xl bg-[#fafafa] dark:bg-[#111113]">
            <p className="text-zinc-600 dark:text-zinc-400 mb-4">
              No visual works match the current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg text-sm font-medium bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-transform cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleWorks.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                onSelect={(selected) => setSelectedWork(selected)}
              />
            ))}
          </div>
        )}

        {/* Expand / Collapse All Works Toggle */}
        {isDefaultView && filteredWorks.length > 8 && (
          <div className="mt-10 flex justify-center">
            {!showAll ? (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="px-6 py-3 rounded-lg text-sm font-semibold bg-[#fafafa] dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
              >
                Show All {WORKS.length} Visual Works
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowAll(false)}
                className="px-6 py-3 rounded-lg text-sm font-semibold bg-[#fafafa] dark:bg-[#111113] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
              >
                Show Featured Only
              </button>
            )}
          </div>
        )}
      </div>

      {hasMounted && selectedWork !== null && (
        <Suspense fallback={null}>
          <WorkSnapshotModal
            work={selectedWork}
            works={visibleWorks}
            onClose={() => setSelectedWork(null)}
            onSelectWork={(nextWork) => setSelectedWork(nextWork)}
          />
        </Suspense>
      )}
    </section>
  );
};

export default Projects;
