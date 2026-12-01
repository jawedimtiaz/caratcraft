/**
 * CaratCraft Engagement & Conversion Analytics Service
 * Tracks user engagement and conversion events ('view_product', 'add_to_cart')
 * with a clean in-memory buffer and optional console logging in development.
 */

export type ConversionEventType = "view_product" | "add_to_cart" | "wishlist_toggle" | "compare_toggle";

export interface ConversionEventPayload {
  eventType: ConversionEventType;
  productId: string;
  productTitle: string;
  price?: number;
  currency?: string;
  timestamp: string;
  path: string;
}

class EngagementAnalyticsService {
  private events: ConversionEventPayload[] = [];
  private maxStoredEvents = 100;

  public track(payload: Omit<ConversionEventPayload, "timestamp" | "path">): void {
    if (typeof window === "undefined") return;

    const event: ConversionEventPayload = {
      ...payload,
      timestamp: new Date().toISOString(),
      path: window.location.pathname,
    };

    this.events.unshift(event);
    if (this.events.length > this.maxStoredEvents) {
      this.events.pop();
    }

    if (import.meta.env.DEV) {
      console.info(`[CaratCraft Analytics] Event logged:`, event);
    }

    if (typeof window !== "undefined") {
      (window as unknown as { __CARATCRAFT_ANALYTICS_EVENTS__?: ConversionEventPayload[] }).__CARATCRAFT_ANALYTICS_EVENTS__ = this.events;
    }
  }

  public getEvents(): ConversionEventPayload[] {
    return [...this.events];
  }

  public clear(): void {
    this.events = [];
  }
}

export const analyticsService = new EngagementAnalyticsService();

import * as React from "react";

/**
 * React hook providing convenient handlers to track 'view_product' and 'add_to_cart'
 * conversion events with bound product metadata.
 */
export function useEngagementTracking() {
  const trackViewProduct = React.useCallback((product: { id: string; title: string; price?: number }) => {
    analyticsService.track({
      eventType: "view_product",
      productId: product.id,
      productTitle: product.title,
      price: product.price,
      currency: "INR",
    });
  }, []);

  const trackAddToCart = React.useCallback((product: { id: string; title: string; price?: number }) => {
    analyticsService.track({
      eventType: "add_to_cart",
      productId: product.id,
      productTitle: product.title,
      price: product.price,
      currency: "INR",
    });
  }, []);

  return {
    trackViewProduct,
    trackAddToCart,
    getRecentEvents: () => analyticsService.getEvents(),
  };
}
