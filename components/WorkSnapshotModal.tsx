import React, { useCallback, useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Github,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import type { WorkItem } from '../types/work';

export interface WorkSnapshotModalProps {
  work: WorkItem;
  works: WorkItem[];
  onClose: () => void;
  onSelectWork: (work: WorkItem) => void;
}

const WorkSnapshotModal: React.FC<WorkSnapshotModalProps> = ({
  work,
  works,
  onClose,
  onSelectWork,
}) => {
  const [replicaHtml, setReplicaHtml] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'html' | 'snapshot'>(
    work.snapshotMethod === 'html_popup' ? 'html' : 'snapshot'
  );

  const currentIndex = works.findIndex((item) => item.id === work.id);

  const handlePrev = useCallback(() => {
    if (works.length <= 1) return;
    const prevIndex = currentIndex <= 0 ? works.length - 1 : currentIndex - 1;
    const prevWork = works[prevIndex];
    if (prevWork) {
      onSelectWork(prevWork);
    }
  }, [currentIndex, onSelectWork, works]);

  const handleNext = useCallback(() => {
    if (works.length <= 1) return;
    const nextIndex =
      currentIndex < 0 || currentIndex >= works.length - 1 ? 0 : currentIndex + 1;
    const nextWork = works[nextIndex];
    if (nextWork) {
      onSelectWork(nextWork);
    }
  }, [currentIndex, onSelectWork, works]);

  useEffect(() => {
    let active = true;

    if (work.snapshotMethod === 'html_popup') {
      setPreviewMode('html');
      setReplicaHtml(null);
      import('../data/htmlReplicas')
        .then((mod) => {
          if (!active) return;
          const loaded = mod.HTML_REPLICAS[work.id] ?? null;
          setReplicaHtml(loaded);
        })
        .catch(() => {
          if (!active) return;
          setReplicaHtml(null);
        });
    } else {
      setReplicaHtml(null);
      setPreviewMode('snapshot');
    }

    return () => {
      active = false;
    };
  }, [work.id, work.snapshotMethod]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev, onClose]);

  const showHtmlIframe =
    work.snapshotMethod === 'html_popup' &&
    previewMode === 'html' &&
    replicaHtml !== null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="snapshot-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-zinc-950/75 overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-white dark:bg-[#111113] border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-[#141416]">
          <div className="min-w-0 flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
              {work.categoryLabel}
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {work.sourceScope}
            </span>
            {works.length > 1 && currentIndex >= 0 && (
              <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                {currentIndex + 1} / {works.length}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {works.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous work"
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next work"
                  className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview modal"
              className="p-2 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Browser Frame & Preview Area */}
        <div className="p-4 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-[#09090b]">
          <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] shadow-sm">
            {/* Browser Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-zinc-100 dark:bg-[#18181b] border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>
                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 truncate ml-1">
                  {work.title}
                </span>
              </div>

              {work.snapshotMethod === 'html_popup' && replicaHtml !== null && (
                <div
                  role="tablist"
                  aria-label="Preview display mode"
                  className="inline-flex items-center rounded-lg p-0.5 bg-zinc-200 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-800"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'html'}
                    onClick={() => setPreviewMode('html')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      previewMode === 'html'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Code2 size={13} />
                    <span>HTML Popup Preview</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'snapshot'}
                    onClick={() => setPreviewMode('snapshot')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      previewMode === 'snapshot'
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-sm'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    <ImageIcon size={13} />
                    <span>Snapshot View</span>
                  </button>
                </div>
              )}
            </div>

            {showHtmlIframe ? (
              <div className="w-full h-[340px] sm:h-auto sm:aspect-[16/10] bg-white overflow-hidden">
                <iframe
                  title={`${work.title} interactive HTML preview`}
                  srcDoc={replicaHtml}
                  sandbox=""
                  className="w-full h-full border-0 bg-white"
                />
              </div>
            ) : (
              <div className="w-full aspect-[16/10] bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}snapshots/${work.snapshotImage}`}
                  alt={work.snapshotAlt}
                  width={960}
                  height={600}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>

        {/* Metadata Panel */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <h2
                id="snapshot-modal-title"
                className="text-2xl font-bold text-zinc-900 dark:text-zinc-50"
              >
                {work.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {work.summary}
              </p>
            </div>

            {work.publicRepoUrl && (
              <a
                href={work.publicRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-transform shrink-0 whitespace-nowrap"
              >
                <Github size={16} />
                <span>View Repository</span>
                <ExternalLink size={14} />
              </a>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-5 pt-2">
            <div>
              <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                Interface Highlights
              </h3>
              <ul className="space-y-2">
                {work.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <Check
                      size={16}
                      className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2.5">
                Frontend &amp; UI Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {work.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkSnapshotModal;
