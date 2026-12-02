import { Link } from "react-router";
import { ContactForm } from "~/components/forms/ContactForm";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { Container } from "~/components/layout/container";
import { Footer } from "~/components/layout/Footer";
import { Navbar } from "~/components/layout/Navbar";
import { SeoHead } from "~/components/layout/SeoHead";
import { GlobalHeader } from "~/components/navigation/global-header";
import { buildPageMeta } from "~/utils/seo";

const CONTACT_SEO_TITLE = "Contact & Private Client Inquiries — Jawed Jewellers";
const CONTACT_SEO_DESCRIPTION =
  "Reach Jawed Jewellers client advisors for bespoke jewellery commissions, certified diamond consultations, bridal styling appointments, and order support.";

export function meta({
  loaderData,
}: {
  loaderData?: { canonicalUrl?: string };
}) {
  return buildPageMeta({
    title: CONTACT_SEO_TITLE,
    description: CONTACT_SEO_DESCRIPTION,
    canonicalUrl: loaderData?.canonicalUrl,
    ogType: "website",
  });
}

export function loader({ request }: { request: Request }) {
  const reqUrl = new URL(request.url);
  return {
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

const DEMO_BOUTIQUES = [
  {
    city: "Mumbai Flagship",
    address: "14 Kala Ghoda Heritage Arcade, Fort, Mumbai 400001",
    hours: "Mon – Sun · 10:30 AM – 8:00 PM",
    phone: "+91 22 4018 2200",
  },
  {
    city: "New Delhi Atelier",
    address: "28 Mehrauli Design Courtyard, New Delhi 110030",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
    phone: "+91 11 4289 3100",
  },
  {
    city: "Bengaluru Salon",
    address: "9 Lavelle Road Promenade, Bengaluru 560001",
    hours: "Mon – Sun · 10:30 AM – 7:30 PM",
    phone: "+91 80 4172 1900",
  },
] as const;

export default function ContactRoute({
  loaderData,
}: {
  loaderData: { canonicalUrl: string };
}) {
  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#0F172A] antialiased flex flex-col selection:bg-amber-200 selection:text-neutral-900">
      <SeoHead
        title={CONTACT_SEO_TITLE}
        description={CONTACT_SEO_DESCRIPTION}
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />

      <GlobalHeader badgeText="Client Concierge" />

      <main className="flex-1">
        <Navbar />
        <Breadcrumbs />

        <section className="py-10 sm:py-16">
          <Container size="lg">
            <div className="mb-10 border-b border-neutral-200 pb-6">
              <p className="text-xs font-medium text-[#B45309]">
                Jawed Jewellers · Private Client Advisory
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-normal text-[#0F172A] tracking-tight text-balance">
                Contact Our Atelier
              </h1>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                Send an inquiry about custom settings, BIS hallmarked purity, diamond grading certificates, or private showroom viewings.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <aside className="lg:col-span-5 space-y-8">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#0F172A]">
                    Demonstration Showrooms
                  </h2>
                  <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
                    Fictional boutique directory for demonstration previews.
                  </p>

                  <div className="mt-6 divide-y divide-neutral-200 border-t border-b border-neutral-200">
                    {DEMO_BOUTIQUES.map((boutique) => (
                      <div key={boutique.city} className="py-4 space-y-1">
                        <h3 className="font-serif text-lg font-semibold text-[#0F172A]">
                          {boutique.city}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {boutique.address}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 pt-1">
                          <span>{boutique.hours}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums text-[#064E3B] font-medium">
                            {boutique.phone}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-neutral-600">
                  <p className="font-medium text-[#0F172A]">
                    Direct Advisory Desk
                  </p>
                  <p>
                    concierge@jawedjewellers.demo · Typical response within 1 business day
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold">
                    <Link
                      to="/catalogue"
                      className="text-[#064E3B] hover:text-[#B45309] underline underline-offset-4 transition-colors"
                    >
                      Explore Fine Jewellery
                    </Link>
                    <Link
                      to="/track-order"
                      className="text-[#064E3B] hover:text-[#B45309] underline underline-offset-4 transition-colors"
                    >
                      Track an Existing Order
                    </Link>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-7">
                <ContactForm
                  title="Send Us an Inquiry"
                  subtitle="Complete the form below and our demonstration advisor workflow will validate and summarize your inquiry."
                  testId="contact-page-form"
                />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
