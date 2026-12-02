/**
 * CaratCraft GA4 (Google Analytics 4) Privacy-Respecting Integration
 * Dynamically injects the GA4 script and tracks page views on router location changes
 * only after explicit user consent is configured.
 */

import * as React from "react";
import { useLocation } from "react-router";

const CONSENT_STORAGE_KEY = "caratcraft_ga4_consent_v1";
const GA_MEASUREMENT_ID = "G-DEMOJAWED4"; // Fictional GA4 demo measurement ID

export interface GA4ConsentState {
  analyticsAllowed: boolean;
  isConfigured: boolean;
}

export function getStoredGA4Consent(): GA4ConsentState {
  if (typeof window === "undefined") {
    return { analyticsAllowed: false, isConfigured: false };
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return { analyticsAllowed: false, isConfigured: false };
    return JSON.parse(raw);
  } catch {
    return { analyticsAllowed: false, isConfigured: false };
  }
}

export function setStoredGA4Consent(state: GA4ConsentState): void {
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

export const GA4Tracker: React.FC = () => {
  const location = useLocation();
  const [consent, setConsent] = React.useState<GA4ConsentState>({
    analyticsAllowed: false,
    isConfigured: false,
  });

  // Hydrate consent state on client mount and sync across tabs
  React.useEffect(() => {
    setConsent(getStoredGA4Consent());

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

  // Dynamically inject GA4 script once consent is granted
  React.useEffect(() => {
    if (!consent.analyticsAllowed || typeof document === "undefined") return;

    if (!document.getElementById("ga4-script")) {
      const script = document.createElement("script");
      script.id = "ga4-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      }
      window.gtag = gtag;
      gtag("js", new Date());
      gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });

      if (import.meta.env.DEV) {
        console.info("[GA4Tracker] Script injected with privacy consent granted.");
      }
    }
  }, [consent.analyticsAllowed]);

  // Track page views on route changes
  React.useEffect(() => {
    if (!consent.analyticsAllowed || typeof window === "undefined") return;

    if (typeof window.gtag === "function") {
      window.gtag("config", GA_MEASUREMENT_ID, {
        page_path: `${location.pathname}${location.search}`,
      });
    }
  }, [location, consent.analyticsAllowed]);

  return null;
};
