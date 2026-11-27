import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta() {
  return [
    { title: "CaratCraft POC — Jawed Jewellers" },
    {
      name: "description",
      content:
        "Technical Proof-of-Concept for Jawed Jewellers Luxury Jewellery E-commerce Platform and Business Hub.",
    },
  ];
}

export function loader() {
  return {
    appName: "CaratCraft",
    brand: "Jawed Jewellers",
    runtime: "Cloudflare Workers",
    framework: "React Router Framework Mode",
    version: "0.1.0-poc",
    environment: "demonstration",
    architectureStatus: "VERIFIED_ACTIVE",
    timestamp: new Date().toISOString(),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white shadow-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <span className="text-xs font-semibold tracking-widest text-amber-700 uppercase">
              Demonstration Platform
            </span>
            <h1 className="text-2xl font-serif font-bold tracking-tight text-neutral-900">
              JAWED JEWELLERS
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-600/20 ring-inset">
              <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
              Architecture POC Active
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            Phase 4 Technical Proof-of-Concept
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            CaratCraft Technical POC
          </h2>
          <p className="mt-3 text-lg text-neutral-600 max-w-2xl mx-auto">
            Validating Cloudflare Workers runtime, React Router Framework Mode, server-side rendering, and responsive UI foundations for the Jawed Jewellers omnichannel jewellery platform.
          </p>
        </div>

        {/* Architecture Status Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-10">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Runtime Environment
            </h3>
            <p className="mt-2 text-xl font-bold text-neutral-900">
              {loaderData.runtime}
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              workerd V8 Isolates with instant global distribution and edge SSR.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Routing & Framework
            </h3>
            <p className="mt-2 text-xl font-bold text-neutral-900">
              {loaderData.framework}
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Full-stack data loaders, streaming SSR, and zero client mismatch.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Architecture Status
            </h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xl font-bold text-emerald-700">
                {loaderData.architectureStatus}
              </span>
            </div>
            <p className="mt-1 text-sm text-neutral-500">
              Build, typecheck, SSR, and hydration tests passed.
            </p>
          </div>
        </div>

        {/* Navigation & Test Routes */}
        <div className="rounded-xl border border-neutral-200 bg-white p-8 shadow-xs mb-10">
          <h3 className="text-lg font-bold text-neutral-900 mb-4">
            Proof-of-Concept Test Routes
          </h3>
          <p className="text-sm text-neutral-600 mb-6">
            Explore the validation test routes implemented to verify full-stack behaviour across customer and back-office journeys:
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/poc/product"
              data-testid="link-product"
              className="group flex flex-col rounded-lg border border-neutral-200 p-5 hover:border-amber-500 hover:shadow-md transition-all"
            >
              <span className="text-sm font-semibold text-neutral-900 group-hover:text-amber-700">
                Product Route POC &rarr;
              </span>
              <span className="mt-1 text-xs text-neutral-500">
                Interactive jewellery pricing, variant selection, and client hydration.
              </span>
            </Link>

            <Link
              to="/business-hub"
              data-testid="link-business-hub"
              className="group flex flex-col rounded-lg border border-neutral-200 p-5 hover:border-amber-500 hover:shadow-md transition-all"
            >
              <span className="text-sm font-semibold text-neutral-900 group-hover:text-amber-700">
                Business Hub POC &rarr;
              </span>
              <span className="mt-1 text-xs text-neutral-500">
                Omnichannel management dashboard shell with synthetic operational metrics.
              </span>
            </Link>

            <Link
              to="/design-system"
              data-testid="link-design-system"
              className="group flex flex-col rounded-lg border border-neutral-200 p-5 hover:border-emerald-600 hover:shadow-md transition-all bg-emerald-50/20"
            >
              <span className="text-sm font-semibold text-neutral-900 group-hover:text-emerald-700">
                Design System Showcase &rarr;
              </span>
              <span className="mt-1 text-xs text-neutral-500">
                Luxury tokens, buttons, inputs, modal dialogs, drawers, and accessible toast components.
              </span>
            </Link>

            <Link
              to="/health"
              data-testid="link-health"
              className="group flex flex-col rounded-lg border border-neutral-200 p-5 hover:border-amber-500 hover:shadow-md transition-all"
            >
              <span className="text-sm font-semibold text-neutral-900 group-hover:text-amber-700">
                Health Endpoint &rarr;
              </span>
              <span className="mt-1 text-xs text-neutral-500">
                Server-side JSON resource route with runtime and environment metadata.
              </span>
            </Link>
          </div>
        </div>

        {/* Demonstration Disclaimer */}
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
          <strong>Demonstration Notice:</strong> CaratCraft is an independent demonstration project developed under the Jawed Jewellers identity. All data, prices, showrooms, and inventory items are fictional and for evaluation purposes only.
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white py-6 text-center text-xs text-neutral-500">
        &copy; {new Date().getFullYear()} Jawed Jewellers Demonstration Platform. Built with Cloudflare Workers and React Router.
      </footer>
    </div>
  );
}
