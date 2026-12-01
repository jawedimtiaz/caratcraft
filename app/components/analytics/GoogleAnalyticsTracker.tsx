/**
 * CaratCraft Privacy-Respecting Google Analytics & Engagement Integration
 * Tracks page views on location changes and custom engagement events
 * only when user consent has been granted (or defaults to privacy-safe mode).
 */

import * as React from "react";
import { useLocation } from "react-router";

const CONSENT_STORAGE_KEY = "caratcraft_analytics_consent_v1";
const GA_MEASUREMENT_ID = "G-DEMOJAWED0"; // Fictional demonstration measurement ID

export interface AnalyticsConsentState {
  analyticsAllowed: boolean;
  isDismissed: boolean;
}

export function getStoredAnalyticsConsent(): AnalyticsConsentState {
  if (typeof window === "undefined") {
    return { analyticsAllowed: false, isDismissed: false };
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return { analyticsAllowed: false, isDismissed: false };
    return JSON.parse(raw);
  } catch {
    return { analyticsAllowed: false, isDismissed: false };
  }
}

export function setStoredAnalyticsConsent(state: AnalyticsConsentState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Component mounted in root layout to track pageviews on route navigation
 * when privacy consent is granted.
 */
export const GoogleAnalyticsTracker: React.FC = () => {
  const location = useLocation();
  const [consent, setConsent] = React.useState<AnalyticsConsentState>(getStoredAnalyticsConsent);

  // Sync consent state across tabs
  React.useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === CONSENT_STORAGE_KEY && e.newValue) {
        try {
          setConsent(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Track page views on location change if allowed
  React.useEffect(() => {
    if (!consent.analyticsAllowed || typeof window === "undefined") return;

    if (typeof window.gtag === "function") {
      window.gtag("config", GA_MEASUREMENT_ID, {
        page_path: `${location.pathname}${location.search}`,
      });
    }

    if (import.meta.env.DEV) {
      console.info(`[GoogleAnalytics] Pageview tracked: ${location.pathname}${location.search}`);
    }
  }, [location, consent.analyticsAllowed]);

  return null;
};
