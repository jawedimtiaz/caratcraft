import type { Route } from "./+types/orders";
import { GlobalHeader } from "~/components/navigation/global-header";
import { Breadcrumbs } from "~/components/layout/Breadcrumbs";
import { SeoHead } from "~/components/layout/SeoHead";
import { MyOrdersSection } from "~/components/home/MyOrdersSection";
import { TrackOrderSection } from "~/components/home/TrackOrderSection";
import { Footer } from "~/components/layout/Footer";
import {
  buildPageMeta,
  DEFAULT_SEO_DESCRIPTION,
} from "~/utils/seo";

const ORDERS_SEO_TITLE = "My Orders — Purchase Archive | Jawed Jewellers";

export function meta({ loaderData }: Route.MetaArgs) {
  return buildPageMeta({
    title: ORDERS_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    canonicalUrl: loaderData?.canonicalUrl,
    ogType: "website",
  });
}

export function loader({ request }: Route.LoaderArgs) {
  const reqUrl = new URL(request.url);
  return {
    brand: "Jawed Jewellers",
    canonicalUrl: `${reqUrl.origin}${reqUrl.pathname}`,
  };
}

export default function OrdersRoute({ loaderData }: Route.ComponentProps) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 antialiased flex flex-col">
      <SeoHead
        title={ORDERS_SEO_TITLE}
        description={DEFAULT_SEO_DESCRIPTION}
        siteName={loaderData.brand}
        canonicalUrl={loaderData.canonicalUrl}
        ogType="website"
      />
      <GlobalHeader badgeText="Demonstration Platform" />
      <main className="flex-1">
        <Breadcrumbs variant="light" />
        <MyOrdersSection />
        <TrackOrderSection />
      </main>
      <Footer />
    </div>
  );
}
