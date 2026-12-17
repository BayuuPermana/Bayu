export type WorkCategory =
  | 'web'
  | 'dashboard'
  | 'healthcare'
  | 'mobile_desktop'
  | 'creative_3d';

export type SnapshotMethod = 'captured_ui' | 'html_popup';

export interface WorkItem {
  id: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  snapshotMethod: SnapshotMethod;
  /** Filename under public/snapshots/, e.g. "barito.webp" */
  snapshotImage: string;
  /** Explicit alt text describing the visual UI shown */
  snapshotAlt: string;
  /** Concise 1-2 sentence user-facing UI description (zero backend/DB/API copy) */
  summary: string;
  /** 2-3 short UI highlight bullets shown inside the popup */
  highlights: string[];
  /** Frontend & UI technologies ONLY (no backend, DB, or server framework names) */
  techStack: string[];
  /** Public GitHub URL only when the source repository is public; omit for private/local */
  publicRepoUrl?: string;
  /** Human-readable source label */
  sourceScope: 'GitHub Public' | 'Private Project' | 'Local Studio';
  featured?: boolean;
}
