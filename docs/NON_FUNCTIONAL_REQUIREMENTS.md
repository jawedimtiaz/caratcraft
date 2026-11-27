# CaratCraft — Non-Functional Requirements Specification
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document defines the non-functional requirements (NFRs) for CaratCraft, establishing measurable acceptance criteria for performance, accessibility, security, edge deployment, and code maintainability.

---

## 1. NFR Matrix & Measurable Acceptance Criteria

| Domain | Requirement Description | Target Metric / Benchmark | Verification Method |
|---|---|---|---|
| **Performance** | Fast edge SSR delivery and minimal client bundle overhead for image-heavy jewellery catalog. | - Largest Contentful Paint (LCP) $\le 2.0\text{s}$<br>- First Input Delay (FID) / INP $\le 100\text{ms}$<br>- Cumulative Layout Shift (CLS) $\le 0.05$<br>- Total gzipped JS bundle $\le 150\text{KB}$ | Lighthouse CI & Chrome DevTools Performance audit. |
| **Mobile-First Responsive** | Flawless rendering across smartphone, tablet, and desktop viewports without horizontal clipping. | - Viewport range: $320\text{px}$ to $2560\text{px}$<br>- Min touch target size: $44 \times 44\text{px}$<br>- Zero horizontal layout overflows | Playwright mobile viewports (iPhone 14, Pixel 7) & REA mobile scenarios. |
| **Accessibility** | Accessible luxury e-commerce adhering to international standards for visual and motor accessibility. | - **WCAG 2.1 Level AA Compliance**<br>- Color contrast ratio $\ge 4.5:1$ for normal text, $\ge 3:1$ for large headings<br>- Full keyboard navigation with visible focus rings | Automated `axe-core` accessibility test suite. |
| **SEO & Crawlability** | Server-rendered metadata and rich JSON-LD schema for luxury jewellery search engine indexing. | - Dynamic `<title>`, `<meta name="description">`<br>- OpenGraph & Twitter Card tags<br>- Schema.org `Product`, `Offer`, `BreadcrumbList`, and `JewelryStore` JSON-LD | Google Rich Results Test & SSR HTML inspection. |
| **Edge Compatibility** | Zero reliance on Node.js C++ bindings; runs strictly in Cloudflare V8 Isolate workers. | - $100\%$ Web Standards API (`fetch`, `Request`, `Response`, `Crypto`)<br>- Compatibility flag `nodejs_compat`<br>- Cold start latency $\le 50\text{ms}$ | `wrangler dev` in isolate mode & staging deployment test. |
| **Database & API** | Secure PostgREST communication over HTTPS without exhaustible TCP pool limitations. | - Query response time $\le 150\text{ms}$ for catalog queries<br>- PostgREST over HTTPS via `@supabase/supabase-js`<br>- Row Level Security (RLS) enabled on all tables | Supabase query log latency measurement. |
| **Security & Secrets** | Zero exposure of environment variables, private API tokens, or write permissions. | - Zero secrets in client-side bundles<br>- No service keys in client code<br>- Inputs sanitized against XSS/SQLi | Git pre-commit hooks & automated secret scanner (`trufflehog`/`git-secrets`). |
| **Authentication & RBAC**| Strict separation of public visitor routes from protected Business Hub staff routes. | - Role enforcement on all `/admin/*` routes<br>- SSR cookie token validation<br>- Explicit demo role switcher for presentations | Playwright auth guard tests (unauthenticated redirect to `/login`). |
| **Maintainability** | Strict TypeScript typing with automated continuous integration gates. | - TypeScript in `strict` mode with zero `any` types<br>- ESLint passing with zero warnings<br>- Prettier formatting compliance | `tsc --noEmit` and `npm run lint`. |
| **Testing Coverage** | Automated test coverage verifying primary customer and administrative journeys. | - $100\%$ coverage of pricing engine formulas<br>- Playwright E2E suites for all 9 customer journeys<br>- Automated regression run in CI pipeline | Vitest unit test suite + Playwright E2E test runner. |
| **Auditability & Logging** | Immutable activity logging for salesperson lead follow-ups and appointment modifications. | - Timestamps in ISO 8601 UTC<br>- Staff ID attribution on all lead state changes<br>- Append-only `enquiry_activities` log | Database RLS policy preventing `UPDATE`/`DELETE` on activity tables. |
| **Demo Safety Isolation**| Total isolation of demo records; zero connection to live payment gateways or live SMS APIs. | - Environment flag `VITE_DEMO_MODE=true`<br>- Mock payment gateway modal with explicit `[SIMULATED]` badges<br>- One-click demo data reset utility | Code review verifying no live Razorpay/Stripe production keys exist. |

---

## 2. Detailed Standards & Guidelines

### 2.1 WCAG 2.1 AA Accessibility Guidelines
1. **Semantic HTML5**:
   - Every page must contain exactly one `<h1>` heading.
   - All interactive controls must use native `<button>` or `<a>` elements with accessible labels (`aria-label` where text is not visually rendered, e.g. wishlist heart button).
2. **Focus Visibility**:
   - Custom Tailwind focus rings (`focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:outline-none`) must be visible on all interactive elements.
3. **Screen Reader Transparency**:
   - Multi-axis variant buttons must expose their active/pressed state via `aria-pressed="true"` or `role="radio" aria-checked="true"`.
   - Modals and drawers must trap focus and close on `Escape`.

### 2.2 SEO & Structured Data Schemas
Every PDP must inject a structured JSON-LD script into the document `<head>`:
```json
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Noor Ethereal Diamond Band",
  "image": ["https://jawedjewellers.demo/demo-assets/products/jj-rng-042-front.webp"],
  "description": "Handcrafted 18KT yellow gold diamond band with 0.85ct VVS-EF natural diamonds.",
  "sku": "JJ-RNG-042",
  "brand": {
    "@type": "Brand",
    "name": "Jawed Jewellers"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://jawedjewellers.demo/products/noor-ethereal-diamond-band",
    "priceCurrency": "INR",
    "price": "74850",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
```

### 2.3 Cloudflare Workers Runtime Isolation
1. **No Node.js Built-in Modules**: Code executing in server loaders must not import `fs`, `child_process`, or `net`.
2. **HTTP Streaming**: React Router Framework Mode renders responses as `ReadableStream`, ensuring edge TTFB (Time to First Byte) under $80\text{ms}$.
3. **Edge Asset Caching**: Static assets (fonts, WebP images, compiled CSS) must carry `Cache-Control: public, max-age=31536000, immutable` headers.
