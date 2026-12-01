import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import { MiniCartDrawer } from "~/components/cart/mini-cart-drawer";
import { CartProvider } from "~/context/cart-context";
import { CartUIProvider } from "~/context/cart-ui-context";
import { WishlistProvider } from "~/context/wishlist-context";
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

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body suppressHydrationWarning>
        <div id="caratcraft-app" className="contents">
          {children}
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <CartUIProvider>
          <Outlet />
          <MiniCartDrawer />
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
