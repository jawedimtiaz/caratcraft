import type { Route } from "./+types/business-hub";
import { Link } from "react-router";

export function meta() {
  return [
    { title: "Business Hub Dashboard — Jawed Jewellers POC" },
    {
      name: "description",
      content:
        "Operational Business Hub dashboard for Jawed Jewellers showroom and catalogue management.",
    },
  ];
}

export function loader() {
  return {
    metrics: {
      openEnquiries: 12,
      openEnquiriesTrend: "+4 new today",
      scheduledAppointments: 6,
      appointmentsBreakdown: "3 showroom, 3 virtual",
      activeProducts: 124,
      productsBreakdown: "98 in stock, 26 made to order",
    },
    recentLeads: [
      {
        id: "LEAD-101",
        customer: "Priya Sharma",
        interest: "Noor Diamond Band (18KT)",
        assignedTo: "Rajesh Kumar",
        status: "Contacted",
      },
      {
        id: "LEAD-102",
        customer: "Vikram Mehta",
        interest: "Gul Solitaire Pendant",
        assignedTo: "Anita Roy",
        status: "Appointment Booked",
      },
    ],
  };
}

export default function BusinessHub({ loaderData }: Route.ComponentProps) {
  const { metrics, recentLeads } = loaderData;

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
      {/* Top Bar */}
      <header className="border-b border-neutral-200 bg-neutral-900 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-4">
          <div className="flex items-center gap-2 sm:gap-4 min-w-0">
            <span className="text-base sm:text-lg font-serif font-bold tracking-tight text-amber-400 truncate">
              JAWED JEWELLERS
            </span>
            <span className="shrink-0 rounded-md bg-neutral-800 px-2.5 py-0.5 text-xs font-semibold text-neutral-300">
              Business Hub
            </span>
          </div>
          <Link
            to="/"
            className="shrink-0 text-xs text-neutral-300 hover:text-white transition-colors min-h-[44px] inline-flex items-center"
          >
            &larr; Storefront POC
          </Link>
        </div>
      </header>

      {/* Secondary Navigation Placeholder */}
      <nav aria-label="Business Hub Sections" className="border-b border-neutral-200 bg-white overflow-x-auto">
        <div className="mx-auto flex max-w-6xl space-x-6 sm:space-x-8 px-4 sm:px-6 text-xs font-medium text-neutral-600 w-max min-w-full">
          <span className="shrink-0 whitespace-nowrap border-b-2 border-amber-600 py-3 text-amber-700 font-semibold">
            Dashboard
          </span>
          <span className="shrink-0 whitespace-nowrap py-3 hover:text-neutral-900 cursor-not-allowed text-neutral-400">
            Catalogue
          </span>
          <span className="shrink-0 whitespace-nowrap py-3 hover:text-neutral-900 cursor-not-allowed text-neutral-400">
            Enquiries
          </span>
          <span className="shrink-0 whitespace-nowrap py-3 hover:text-neutral-900 cursor-not-allowed text-neutral-400">
            Appointments
          </span>
          <span className="shrink-0 whitespace-nowrap py-3 hover:text-neutral-900 cursor-not-allowed text-neutral-400">
            Showrooms
          </span>
          <span className="shrink-0 whitespace-nowrap py-3 hover:text-neutral-900 cursor-not-allowed text-neutral-400">
            Reports
          </span>
        </div>
      </nav>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1
              data-testid="hub-title"
              className="text-2xl font-bold tracking-tight text-neutral-900"
            >
              Omnichannel Operations Dashboard
            </h1>
            <p className="text-sm text-neutral-500 mt-0.5">
              Sample demonstration metrics for showroom consultations, customer leads, and inventory.
            </p>
          </div>
          <span
            data-testid="hub-demo-status"
            className="self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 border border-amber-200"
          >
            Demo Status: Simulated Data
          </span>
        </div>

        {/* 3 Metric Cards Required by Phase 4 */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 mb-8">
          {/* Metric Card 1: Open Enquiries */}
          <div
            data-testid="metric-card-enquiries"
            className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Open Enquiries
              </span>
              <span className="rounded-full bg-amber-100 p-1.5 text-amber-700">
                📋
              </span>
            </div>
            <p
              data-testid="metric-enquiries-count"
              className="mt-3 text-3xl font-bold text-neutral-900"
            >
              {metrics.openEnquiries}
            </p>
            <p className="mt-1 text-xs text-emerald-600 font-medium">
              {metrics.openEnquiriesTrend}
            </p>
          </div>

          {/* Metric Card 2: Scheduled Appointments */}
          <div
            data-testid="metric-card-appointments"
            className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Scheduled Appointments
              </span>
              <span className="rounded-full bg-blue-100 p-1.5 text-blue-700">
                📅
              </span>
            </div>
            <p
              data-testid="metric-appointments-count"
              className="mt-3 text-3xl font-bold text-neutral-900"
            >
              {metrics.scheduledAppointments}
            </p>
            <p className="mt-1 text-xs text-neutral-500 font-medium">
              {metrics.appointmentsBreakdown}
            </p>
          </div>

          {/* Metric Card 3: Active Catalogue Items */}
          <div
            data-testid="metric-card-catalogue"
            className="rounded-xl border border-neutral-200 bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Active Catalogue Items
              </span>
              <span className="rounded-full bg-purple-100 p-1.5 text-purple-700">
                💎
              </span>
            </div>
            <p
              data-testid="metric-catalogue-count"
              className="mt-3 text-3xl font-bold text-neutral-900"
            >
              {metrics.activeProducts}
            </p>
            <p className="mt-1 text-xs text-neutral-500 font-medium">
              {metrics.productsBreakdown}
            </p>
          </div>
        </div>

        {/* Synthetic Demonstration Table */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4 sm:p-6 shadow-xs overflow-hidden">
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-wider mb-4">
            Recent Enquiries (Synthetic Demo Data)
          </h2>
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 text-neutral-500">
                  <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">Lead ID</th>
                  <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">Customer</th>
                  <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">Interest</th>
                  <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">Assigned Salesperson</th>
                  <th className="py-2.5 font-semibold whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-neutral-700">
                {recentLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td className="py-3 pr-4 font-mono font-medium text-neutral-900 whitespace-nowrap">
                      {lead.id}
                    </td>
                    <td className="py-3 pr-4 whitespace-nowrap">{lead.customer}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">{lead.interest}</td>
                    <td className="py-3 pr-4 whitespace-nowrap">{lead.assignedTo}</td>
                    <td className="py-3 whitespace-nowrap">
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
