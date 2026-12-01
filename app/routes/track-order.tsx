import type { Route } from "./+types/track-order";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { SeoHead } from "~/components/layout/SeoHead";
import { TrackOrderSection } from "~/components/home/TrackOrderSection";
import { Footer } from "~/components/layout/Footer";
import {
  buildPageMeta,
  DEFAULT_SEO_DESCRIPTION,
} from "~/utils/seo";

const TRACK_ORDER_SEO_TITLE =
  "Order Tracking & Shipment Timeline | Jawed Jewellers";

export function meta({ loaderData }: Route.MetaArgs) {
  return buildPageMeta({
    title: TRACK_ORDER_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    canonicalUrl: loaderData?.canonicalUrl,
    ogType: "website",
  });
}

export function loader({ request, params }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  const paramOrder = params.orderNumber?.trim();
  const queryOrder = reqUrl.searchParams.get("order")?.trim();
  return {
    brand: "Jawed Jewellers",
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
    initialOrderNumber: paramOrder || queryOrder || "JJ-ORD-1042",
  };
}

export default function TrackOrderRoute({ loaderData }: Route.ComponentProps) {
  return (
    <div
      data-testid="dedicated-track-order-page"
      className="min-h-screen bg-[#FAF8F5] text-neutral-900 antialiased flex flex-col"
    >
      <SeoHead
        title={TRACK_ORDER_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        siteName={loaderData.brand}
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />
      <GlobalHeader badgeText="Demonstration Platform" />
      <main className="flex-1">
        <Breadcrumbs variant="light" />
        <TrackOrderSection
          variant="page"
          initialOrderNumber={loaderData.initialOrderNumber}
        />
      </main>
      <Footer />
    </div>
  );
}
