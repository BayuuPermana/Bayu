import React from 'react';
import { Eye, Github } from 'lucide-react';
import type { WorkItem } from '../types/work';

export interface WorkCardProps {
  work: WorkItem;
  onSelect: (work: WorkItem) => void;
}

const WorkCard: React.FC<WorkCardProps> = ({ work, onSelect }) => {
  const visibleStack = work.techStack.slice(0, 4);
  const overflowCount = work.techStack.length - visibleStack.length;

  return (
    <article className="group bg-[#fafafa] dark:bg-[#111113] rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200 overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(work)}
        aria-label={`Preview ${work.title}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
      >
        <img
          src={`${import.meta.env.BASE_URL}snapshots/${work.snapshotImage}`}
          alt={work.snapshotAlt}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <span className="sr-only">Open {work.title} preview</span>
      </button>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800">
            {work.categoryLabel}
          </span>
          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
            {work.sourceScope}
          </span>
        </div>

        <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2 leading-snug">
          {work.title}
        </h3>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2 mb-4">
          {work.summary}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-xs font-medium bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            >
              {tech}
            </span>
          ))}
          {overflowCount > 0 && (
            <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
              +{overflowCount}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3.5 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(work)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-transform cursor-pointer whitespace-nowrap"
          >
            <Eye size={15} />
            <span>Preview</span>
          </button>

          {work.publicRepoUrl && (
            <a
              href={work.publicRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors whitespace-nowrap"
            >
              <Github size={15} />
              <span>Repo</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default WorkCard;
