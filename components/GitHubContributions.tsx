import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Camera, X } from 'lucide-react';
import { GITHUB_CONTRIBUTIONS, type ContributionDay } from '../data/githubContributions';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVEL_STYLES: Record<ContributionDay['level'], string> = {
  0: 'bg-zinc-100 dark:bg-zinc-800/80 border-zinc-200/80 dark:border-zinc-700/60',
  1: 'bg-emerald-200 dark:bg-emerald-950 border-emerald-300/70 dark:border-emerald-800',
  2: 'bg-emerald-400 dark:bg-emerald-800 border-emerald-500/60 dark:border-emerald-700',
  3: 'bg-emerald-600 dark:bg-emerald-600 border-emerald-700/60 dark:border-emerald-500',
  4: 'bg-emerald-800 dark:bg-emerald-400 border-emerald-900/60 dark:border-emerald-300',
};

function formatDateLabel(isoDate: string): string {
  const [year, month, day] = isoDate.split('-');
  const monthLabel = MONTH_NAMES[Number(month) - 1] ?? month;
  return `${monthLabel} ${Number(day)}, ${year}`;
}

const GitHubContributions: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [isSnapshotOpen, setIsSnapshotOpen] = useState(false);

  const monthMarkers = useMemo(() => {
    const markers: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;

    GITHUB_CONTRIBUTIONS.weeks.forEach((week, index) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const monthIdx = Number(firstDay.date.slice(5, 7)) - 1;
      if (monthIdx !== lastMonth) {
        markers.push({ weekIndex: index, label: MONTH_NAMES[monthIdx] ?? '' });
        lastMonth = monthIdx;
      }
    });

    return markers;
  }, []);

  useEffect(() => {
    if (!isSnapshotOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsSnapshotOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSnapshotOpen]);

  const recentMonths = GITHUB_CONTRIBUTIONS.monthlyTotals.slice(-6);
  const maxMonthTotal = Math.max(...recentMonths.map((item) => item.total), 1);

  return (
    <section
      id="contributions"
      className="py-20 border-t border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#09090b] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mb-3">
              GitHub Contributions
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
              Verified 53-week commit and repository activity across public and private engineering workspaces ({GITHUB_CONTRIBUTIONS.dateRangeLabel}).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSnapshotOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-[#111113] text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <Camera size={16} aria-hidden="true" />
              <span>View Snapshot</span>
            </button>
            <a
              href={GITHUB_CONTRIBUTIONS.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-transform whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <span>@{GITHUB_CONTRIBUTIONS.username}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Total Contributions
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              {GITHUB_CONTRIBUTIONS.totalContributions.toLocaleString('en-US')}
            </div>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Active Days
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              {GITHUB_CONTRIBUTIONS.activeDays}
            </div>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Longest Streak
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-zinc-900 dark:text-zinc-50">
              {GITHUB_CONTRIBUTIONS.longestStreak} days
            </div>
          </div>

          <div className="bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1">
              Peak Single Day
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
              {GITHUB_CONTRIBUTIONS.maxDayCount}
            </div>
          </div>
        </div>

        {/* Interactive 53-Week Heatmap + Monthly Cadence */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-9 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                53-Week Activity Heatmap
              </div>
              <div
                aria-live="polite"
                className="text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400 min-h-[1.25rem]"
              >
                {hoveredDay
                  ? `${hoveredDay.count} contributions on ${formatDateLabel(hoveredDay.date)}`
                  : `Peak day: ${GITHUB_CONTRIBUTIONS.maxDayCount} contributions on ${formatDateLabel(GITHUB_CONTRIBUTIONS.maxDayDate)}`}
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="inline-block min-w-[740px]">
                <div
                  className="grid gap-[3px] pl-8 mb-1.5 text-[11px] text-zinc-500 dark:text-zinc-400"
                  style={{
                    gridTemplateColumns: `repeat(${GITHUB_CONTRIBUTIONS.weeks.length}, minmax(0, 12px))`,
                  }}
                >
                  {monthMarkers.map((marker) => (
                    <span
                      key={`${marker.label}-${marker.weekIndex}`}
                      style={{ gridColumnStart: marker.weekIndex + 1 }}
                      className="whitespace-nowrap"
                    >
                      {marker.label}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 items-start">
                  <div className="flex flex-col justify-between h-[102px] py-3 text-[11px] text-zinc-500 dark:text-zinc-400 w-6 shrink-0">
                    <span>Mon</span>
                    <span>Wed</span>
                    <span>Fri</span>
                  </div>

                  <div
                    role="grid"
                    aria-label="53-week GitHub contribution calendar"
                    className="flex gap-[3px]"
                  >
                    {GITHUB_CONTRIBUTIONS.weeks.map((week, weekIdx) => (
                      <div key={weekIdx} className="flex flex-col gap-[3px]">
                        {Array.from({ length: 7 }, (_, dayIdx) => {
                          const day = week[dayIdx];
                          if (!day) {
                            return (
                              <span
                                key={`empty-${weekIdx}-${dayIdx}`}
                                className="w-3 h-3 block"
                                aria-hidden="true"
                              />
                            );
                          }
                          return (
                            <button
                              key={day.date}
                              type="button"
                              onMouseEnter={() => setHoveredDay(day)}
                              onFocus={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              aria-label={`${day.count} contributions on ${formatDateLabel(day.date)}`}
                              className={`w-3 h-3 rounded-[2px] border transition-colors cursor-default focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-600 ${LEVEL_STYLES[day.level]}`}
                            />
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Includes public and private repository commits</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span
                    key={level}
                    className={`w-3 h-3 rounded-[2px] border ${LEVEL_STYLES[level]}`}
                    aria-hidden="true"
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          {/* 6-Month Output Cadence */}
          <div className="xl:col-span-3 bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1">
                Recent 6-Month Cadence
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-5">
                Monthly contribution volume across active product builds.
              </p>
            </div>

            <div className="space-y-3">
              {recentMonths.map((item) => {
                const widthPercent = Math.max(8, Math.round((item.total / maxMonthTotal) * 100));
                return (
                  <div key={item.month} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-600 dark:text-zinc-400">{item.month}</span>
                      <span className="font-mono tabular-nums font-medium text-zinc-900 dark:text-zinc-100">
                        {item.total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-sm overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 dark:bg-emerald-400 rounded-sm"
                        style={{ width: `${widthPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightweight Snapshot Popup */}
      {isSnapshotOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="github-snapshot-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsSnapshotOpen(false);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75"
        >
          <div className="w-full max-w-4xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <h3
                  id="github-snapshot-title"
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-50"
                >
                  GitHub Contributions Snapshot
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  @{GITHUB_CONTRIBUTIONS.username} ({GITHUB_CONTRIBUTIONS.totalContributions.toLocaleString('en-US')} total)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSnapshotOpen(false)}
                aria-label="Close contributions snapshot"
                className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-zinc-100 dark:bg-zinc-950">
              <div className="rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white">
                <img
                  src={`${import.meta.env.BASE_URL}snapshots/github-contributions.webp`}
                  alt="GitHub contribution heatmap snapshot showing 2,981 contributions across 53 weeks for BayuuPermana"
                  width={960}
                  height={600}
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GitHubContributions;
