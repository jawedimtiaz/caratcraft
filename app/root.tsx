import { useEffect, useRef } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useMatches,
  useNavigationType,
} from "react-router";

import type { Route } from "./+types/root";
import { MiniCartDrawer } from "~/components/cart/mini-cart-drawer";
import { ProductCompareDrawer } from "~/components/compare/ProductCompareDrawer";
import { NewsletterSignupModal } from "~/components/home/NewsletterSignupModal";
import { BackToTopButton } from "~/components/layout/BackToTopButton";
import { ChatWithUsWidget } from "~/components/layout/ChatWithUsWidget";
import {
  DEFAULT_ROOT_META_CONFIG,
  RootMetaTags,
  type RootMetaTagsProps,
} from "~/components/layout/root-meta-tags";
import { CartProvider } from "~/context/cart-context";
import { CartUIProvider } from "~/context/cart-ui-context";
import { CompareProvider } from "~/context/compare-context";
import { WishlistProvider } from "~/context/wishlist-context";
import { recordPageView } from "~/utils/page-view-analytics";
import "./app.css";

const BASE_URL = import.meta.env.BASE_URL || "/";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: `${BASE_URL}favicon.ico` },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

type MetaDescriptor = Record<string, unknown>;

interface RouteModuleWithMeta {
  meta?:
    | MetaDescriptor[]
    | ((args: {
        loaderData: unknown;
        data: unknown;
        params: Record<string, string | undefined>;
        location: ReturnType<typeof useLocation>;
        matches: unknown[];
      }) => MetaDescriptor[]);
}

function upsertHeadMeta(
  attr: "name" | "property",
  key: string,
  content: string,
): void {
  const selector = `meta[${attr}="${CSS.escape(key)}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function ClientDocumentSync() {
  const location = useLocation();
  const matches = useMatches();
  const navigationType = useNavigationType();
  const isFirstRenderRef = useRef(true);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (location.hash) {
      const targetId = location.hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0 });
    }

    try {
      const routeModules = (
        window as unknown as {
          __reactRouterRouteModules?: Record<string, RouteModuleWithMeta>;
        }
      ).__reactRouterRouteModules;
      if (!routeModules) return;

      let activeMeta: MetaDescriptor[] = [];
      const builtMatches: Array<Record<string, unknown>> = [];

      for (const match of matches) {
        const mod = routeModules[match.id];
        const entry: Record<string, unknown> = {
          id: match.id,
          loaderData: match.loaderData,
          data: match.loaderData,
          params: match.params,
          pathname: match.pathname,
          handle: match.handle,
          meta: [],
        };
        builtMatches.push(entry);

        if (mod?.meta) {
          const result =
            typeof mod.meta === "function"
              ? mod.meta({
                  loaderData: match.loaderData,
                  data: match.loaderData,
                  params: match.params,
                  location,
                  matches: builtMatches,
                })
              : mod.meta;
          if (Array.isArray(result)) {
            entry.meta = result;
            activeMeta = result;
          }
        }
      }

      for (const item of activeMeta) {
        if (!item || typeof item !== "object") continue;
        if (typeof item.title === "string") {
          document.title = item.title;
        } else if (
          typeof item.name === "string" &&
          typeof item.content === "string"
        ) {
          upsertHeadMeta("name", item.name, item.content);
        } else if (
          typeof item.property === "string" &&
          typeof item.content === "string"
        ) {
          upsertHeadMeta("property", item.property, item.content);
        } else if (
          item.tagName === "link" &&
          item.rel === "canonical" &&
          typeof item.href === "string"
        ) {
          let linkEl = document.head.querySelector<HTMLLinkElement>(
            'link[rel="canonical"]',
          );
          if (!linkEl) {
            linkEl = document.createElement("link");
            linkEl.setAttribute("rel", "canonical");
            document.head.appendChild(linkEl);
          }
          linkEl.setAttribute("href", item.href);
        }
      }
    } catch {
      // Keep current document metadata intact if a route has no custom meta
    }
  }, [location, matches, navigationType]);

  return null;
}

export function Layout({
  children,
  metaProps,
}: {
  children: React.ReactNode;
  metaProps?: RootMetaTagsProps;
}) {
  const isMountedInAppContainer =
    typeof document !== "undefined" &&
    Boolean(document.getElementById("caratcraft-app"));

  const resolvedRootMeta: RootMetaTagsProps = {
    ...DEFAULT_ROOT_META_CONFIG,
    ...metaProps,
  };

  if (isMountedInAppContainer) {
    return (
      <>
        <RootMetaTags {...resolvedRootMeta} mode="client" />
        <ClientDocumentSync />
        {children}
      </>
    );
  }

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <RootMetaTags {...resolvedRootMeta} mode="head" />
        <Meta />
        <Links />
      </head>
      <body>
        <div id="caratcraft-app" className="contents">
          <ClientDocumentSync />
          {children}
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

import { GA4Tracker } from "~/components/analytics/GA4Tracker";
import { SEOManager } from "~/components/layout/SEOManager";
import { PageTransition } from "~/components/layout/PageTransition";
import { ToastProvider } from "~/context/toast-context";

function PageViewTracker() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    const fullPath = `${location.pathname}${location.search}${location.hash}`;
    const isInitialLoad = previousPathRef.current === null;
    const referrer = isInitialLoad
      ? document.referrer
      : previousPathRef.current ?? "";

    const timerId = window.setTimeout(() => {
      recordPageView({
        path: location.pathname,
        search: location.search,
        hash: location.hash,
        title: document.title,
        referrer,
        navigationType: isInitialLoad ? "LOAD" : navigationType,
      });
      previousPathRef.current = fullPath;
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [location.pathname, location.search, location.hash, navigationType]);

  return null;
}

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <CartUIProvider>
          <CompareProvider>
            <ToastProvider>
              <SEOManager>
                <PageViewTracker />
                <GA4Tracker />
                <PageTransition>
                  <Outlet />
                </PageTransition>
                <MiniCartDrawer />
                <ProductCompareDrawer />
                <BackToTopButton />
                <ChatWithUsWidget />
                <NewsletterSignupModal />
              </SEOManager>
            </ToastProvider>
          </CompareProvider>
        </CartUIProvider>
      </CartProvider>
    </WishlistProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;
  let isNotFound = false;

  if (isRouteErrorResponse(error)) {
    isNotFound = error.status === 404;
    message = isNotFound ? "404" : "Error";
    details = isNotFound
      ? "The requested page could not be found."
      : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <div
      data-testid="branded-error-page"
      className="min-h-screen flex flex-col bg-[#FCFBF9] text-[#0F172A] antialiased"
    >
      <header className="border-b border-neutral-200 bg-white">
        <div className="bg-[#064e3b] text-white text-[11px] py-1.5 px-4 text-center tracking-wider font-medium">
          Explore Our Collections &bull; Crafted for Every Occasion &bull; Personal Showroom Assistance
        </div>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold tracking-widest text-[#b45309] uppercase">
              Demonstration Platform
            </span>
            <Link
              to="/"
              className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#0f172a] hover:text-[#064e3b] transition-colors"
            >
              JAWED JEWELLERS
            </Link>
          </div>
          <Link
            to="/catalogue"
            className="min-h-[44px] inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 py-2 text-xs font-semibold text-[#064e3b] hover:bg-neutral-100 transition-colors"
          >
            Browse Catalogue
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="max-w-lg w-full rounded-2xl border border-neutral-200 bg-white p-8 sm:p-10 shadow-xs">
          <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#b45309]">
            {isNotFound ? "Page Not Found" : "Application Error"}
          </span>
          <h1
            data-testid="error-status-heading"
            className="mt-4 font-serif text-5xl sm:text-6xl font-bold text-[#064e3b]"
          >
            {message}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
            {details}
          </p>
          <p className="mt-2 text-xs text-neutral-500">
            The jewellery piece or demonstration page you are looking for may have moved. Use the links below to continue exploring Jawed Jewellers.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              data-testid="error-home-link"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#064e3b] hover:bg-[#043327] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-xs transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/catalogue"
              data-testid="error-catalogue-link"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center rounded-lg border border-neutral-300 bg-white hover:bg-neutral-50 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0f172a] transition-colors"
            >
              Explore Catalogue
            </Link>
          </div>
          {stack && (
            <pre className="mt-6 w-full p-4 overflow-x-auto text-left text-[11px] rounded-lg bg-neutral-100 text-neutral-700">
              <code>{stack}</code>
            </pre>
          )}
        </div>
      </main>

      <footer className="border-t border-neutral-200 bg-neutral-900 text-neutral-400 py-5 px-4 text-center text-xs">
        Jawed Jewellers &bull; Independent Luxury Jewellery Demonstration Platform
      </footer>
    </div>
  );
}
