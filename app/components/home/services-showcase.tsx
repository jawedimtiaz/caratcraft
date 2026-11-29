import * as React from "react";
import { Container } from "~/components/layout/container";
import { Modal } from "~/components/ui/modal";
import { SHOWROOM_SERVICES } from "~/data/homepage";
import type { ShowroomService } from "~/types/homepage";

export const ServicesShowcase: React.FC = () => {
  const [activeDialogService, setActiveDialogService] = React.useState<ShowroomService | null>(null);

  return (
    <section
      aria-label="Omnichannel Showroom Services"
      className="py-16 bg-white border-b border-neutral-200"
      data-testid="services-showcase"
    >
      <Container size="lg">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#b45309]">
            Omnichannel Showroom Experience
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#064e3b] mt-1">
            Personal Showroom Services
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl mx-auto">
            Experience the warmth of bespoke luxury guidance through our network of demonstration showrooms across Mumbai, Delhi, and Bengaluru.
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SHOWROOM_SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-[#fffbeb]/40 p-6 shadow-xs hover:border-amber-300 hover:shadow-md transition-all duration-300"
              data-testid={`service-card-${service.id}`}
            >
              <div>
                {/* Service Icon */}
                <div
                  className="w-14 h-14 rounded-full bg-white border border-amber-200 flex items-center justify-center text-3xl shadow-xs mb-4"
                  aria-hidden="true"
                >
                  {service.icon}
                </div>

                {/* Titles */}
                <h3 className="font-serif text-xl font-bold text-[#0f172a]">
                  {service.title}
                </h3>
                <p className="text-xs font-semibold text-[#b45309] mt-0.5 font-serif">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="text-xs text-neutral-600 mt-3 leading-relaxed">
                  {service.description}
                </p>

                {/* Perks Checklist */}
                <ul className="mt-5 space-y-2 border-t border-amber-200/50 pt-4 text-xs text-neutral-700">
                  {service.perks.map((perk, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-[#064e3b] font-bold" aria-hidden="true">✓</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-amber-200/50">
                <button
                  type="button"
                  onClick={() => setActiveDialogService(service)}
                  className="inline-flex items-center justify-center w-full min-h-[44px] rounded-sm bg-white hover:bg-amber-50 text-[#064e3b] border border-neutral-300 text-xs font-semibold uppercase tracking-wider transition-colors shadow-xs focus:outline-none focus:ring-2 focus:ring-[#b45309]"
                  data-testid={`btn-service-${service.id}`}
                >
                  {service.ctaLabel}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Fictional Demonstration Notice */}
        <div className="mt-8 text-center text-[11px] text-neutral-400">
          Demonstration notice: Showroom appointments and virtual consultations shown here are simulated interactive previews with no live booking or external video integration.
        </div>
      </Container>

      {/* Honest Service Simulation Modal */}
      {activeDialogService && (
        <Modal
          isOpen={true}
          onClose={() => setActiveDialogService(null)}
          title={activeDialogService.dialogTitle}
          description="Simulated Omnichannel Workflow"
          maxWidth="md"
        >
          <div className="space-y-4 text-xs text-neutral-600">
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 font-medium">
              Service: <strong>{activeDialogService.title}</strong>
            </div>

            <p>{activeDialogService.dialogDescription}</p>

            <div className="rounded border border-neutral-200 bg-neutral-50 p-3">
              <span className="font-semibold text-neutral-800 block mb-1">
                Planned Demonstration Showrooms:
              </span>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-neutral-600">
                <li>Bandra West Flagship Showroom — Mumbai</li>
                <li>Connaught Place Showroom — New Delhi</li>
                <li>Indiranagar Jewellery Studio — Bengaluru</li>
              </ul>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDialogService(null)}
                className="min-h-[44px] px-5 rounded-sm bg-[#064e3b] text-white hover:bg-[#043327] font-semibold text-xs uppercase tracking-wider"
              >
                Close Preview
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
