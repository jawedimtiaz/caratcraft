/**
 * CaratCraft Page View Analytics Utility
 * Lightweight, SSR-safe client utility for recording document navigation events
 * without requiring external services or adding visible UI telemetry.
 */

export const PAGE_VIEW_STORAGE_KEY = "caratcraft_page_views_v1";
export const PAGE_VIEW_EVENT_NAME = "caratcraft:page-view";
const MAX_STORED_PAGE_VIEWS = 100;

export interface PageViewEvent {
  event: "page_view";
  path: string;
  search: string;
  hash: string;
  title: string;
  referrer: string;
  navigationType: string;
  timestamp: string;
}

export interface RecordPageViewInput {
  path?: string;
  search?: string;
  hash?: string;
  title?: string;
  referrer?: string;
  navigationType?: string;
}

export type PageViewListener = (event: PageViewEvent) => void;

const pageViewBuffer: PageViewEvent[] = [];
const listeners = new Set<PageViewListener>();
let hasLoadedFromSession = false;

function readSessionPageViews(): PageViewEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(PAGE_VIEW_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PageViewEvent =>
        Boolean(item) &&
        typeof item === "object" &&
        item.event === "page_view" &&
        typeof item.path === "string" &&
        typeof item.timestamp === "string",
    );
  } catch {
    return [];
  }
}

function writeSessionPageViews(events: PageViewEvent[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      PAGE_VIEW_STORAGE_KEY,
      JSON.stringify(events.slice(0, MAX_STORED_PAGE_VIEWS)),
    );
  } catch {
    // Ignore storage quota or restricted sessionStorage environments
  }
}

function ensureBufferHydrated(): void {
  if (hasLoadedFromSession || typeof window === "undefined") return;
  hasLoadedFromSession = true;
  const stored = readSessionPageViews();
  if (stored.length > 0 && pageViewBuffer.length === 0) {
    pageViewBuffer.push(...stored.slice(0, MAX_STORED_PAGE_VIEWS));
  }
}

/**
 * Records a page view analytics event for the current or provided navigation state.
 */
export function recordPageView(
  input: RecordPageViewInput = {},
): PageViewEvent | null {
  if (typeof window === "undefined") return null;

  ensureBufferHydrated();

  const event: PageViewEvent = {
    event: "page_view",
    path: input.path ?? window.location.pathname,
    search: input.search ?? window.location.search,
    hash: input.hash ?? window.location.hash,
    title: input.title ?? (typeof document !== "undefined" ? document.title : ""),
    referrer:
      input.referrer ??
      (typeof document !== "undefined" ? document.referrer : ""),
    navigationType: input.navigationType ?? "LOAD",
    timestamp: new Date().toISOString(),
  };

  pageViewBuffer.unshift(event);
  if (pageViewBuffer.length > MAX_STORED_PAGE_VIEWS) {
    pageViewBuffer.length = MAX_STORED_PAGE_VIEWS;
  }

  writeSessionPageViews(pageViewBuffer);

  for (const listener of listeners) {
    try {
      listener(event);
    } catch {
      // Isolate subscriber errors from navigation flow
    }
  }

  try {
    window.dispatchEvent(
      new CustomEvent<PageViewEvent>(PAGE_VIEW_EVENT_NAME, { detail: event }),
    );
  } catch {
    // Ignore environments without CustomEvent support
  }

  if (import.meta.env.DEV) {
    console.info("[CaratCraft PageView]", event);
  }

  return event;
}

/**
 * Returns recorded page view events ordered from most recent to oldest.
 */
export function getRecordedPageViews(): PageViewEvent[] {
  ensureBufferHydrated();
  return [...pageViewBuffer];
}

/**
 * Clears all recorded page views from memory and sessionStorage.
 */
export function clearRecordedPageViews(): void {
  pageViewBuffer.length = 0;
  hasLoadedFromSession = true;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(PAGE_VIEW_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

/**
 * Subscribes to live page view events and returns an unsubscribe callback.
 */
export function subscribeToPageViews(listener: PageViewListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
