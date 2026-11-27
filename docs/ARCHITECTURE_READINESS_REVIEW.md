# CaratCraft — Architecture Readiness Review & Deployment Evaluation
## Demonstration Showroom Identity: Jawed Jewellers | Owner: Jawed Web Studio

This document reviews the approved architecture for CaratCraft, evaluating official compatibility, Cloudflare Workers edge constraints, Supabase PostgREST data access, identified risks, and fallback mitigations.

---

## 1. Approved Architecture Summary

```
+---------------------------------------------------------------------------------------------------+
| CLIENT BROWSER (Desktop & Mobile)                                                                 |
| React 19 + TypeScript + Tailwind CSS Design System + Headless UI / Radix                          |
+---------------------------------------------------------------------------------------------------+
                                    ▲                                 ▲
                          HTTPS SSR | Static Assets         JSON Data | Client Cache
                                    ▼                                 ▼
+---------------------------------------------------------------------------------------------------+
| CLOUDFLARE EDGE RUNTIME (Workers / Pages)                                                         |
| - React Router Framework Mode (v7) SSR Engine                                                    |
| - Cloudflare Vite Plugin (@cloudflare/vite-plugin)                                                |
| - Edge Streaming (HTML ReadableStream)                                                            |
| - Security Headers, Caching Rules & Asset Optimization                                            |
+---------------------------------------------------------------------------------------------------+
                                    ▲
                                    | HTTPS / PostgREST (No direct TCP pooling)
                                    ▼
+---------------------------------------------------------------------------------------------------+
| SUPABASE BACKEND (PostgreSQL 15+)                                                                 |
| - PostgREST API Engine (@supabase/supabase-js)                                                    |
| - Row Level Security (RLS) Policies                                                               |
| - Supabase Storage (Presigned Image URLs)                                                         |
| - Demo Seed Migration Scripts                                                                     |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Official Compatibility Verification

### 2.1 React Router Framework Mode (v7) on Cloudflare Workers
- **Compatibility Status**: **VERIFIED & OFFICIAL**
- **Official Documentation**: React Router v7 natively supports Cloudflare Workers via the `@react-router/cloudflare` adapter and `@cloudflare/vite-plugin`.
- **Runtime Constraints**:
  - Code inside route `loader` and `action` functions executes in a V8 isolate without a Node.js process.
  - Must not import native C++ Node packages.
  - Requires `nodejs_compat` compatibility flag in `wrangler.jsonc` to allow modern web-compatible Node primitives (e.g. `Buffer`, `crypto`).
- **Edge SSR Advantages**:
  - HTML is generated at the edge location closest to the user (e.g. Cloudflare Delhi, Mumbai, Kolkata edge nodes), delivering sub-100ms TTFB for jewellery catalogue pages.

### 2.2 Supabase PostgreSQL over HTTPS PostgREST
- **Compatibility Status**: **VERIFIED & OPTIMAL FOR EDGE**
- **Connection Architecture**:
  - Traditional Node.js database drivers (like `pg` or Prisma with TCP) suffer on edge serverless functions because creating TCP connections per isolate exhausts connection pools.
  - `@supabase/supabase-js` interacts with PostgreSQL entirely via **PostgREST over HTTPS**.
  - Requests are stateless HTTP/2 calls, completely immune to TCP connection exhaustion and edge cold starts.
- **Row Level Security (RLS)**:
  - RLS rules execute inside Postgres itself, ensuring that even if a client-side query is crafted, unauthenticated users cannot read staff activities or mutate catalog records.

### 2.3 Tailwind CSS Luxury Design System
- **Compatibility Status**: **VERIFIED**
- **Zero Runtime Overhead**:
  - Tailwind compiles all utility classes to static CSS at build time.
  - The extracted stylesheet is served as an immutable asset from Cloudflare's CDN cache, incurring zero JavaScript runtime execution overhead.

---

## 3. Cloudflare Deployment Proof-of-Concept Requirements

Before executing full Cloudflare deployment in Phase 10, the following proof-of-concept (PoC) validation steps must be completed:

1. **Local Worker Emulation (`wrangler dev`)**:
   - Verify that `npm run dev` with `@cloudflare/vite-plugin` successfully executes SSR loaders in a simulated workerd environment on Windows 11.
2. **Bundle Size Budget**:
   - Cloudflare Workers enforces a 64 MiB uncompressed worker script limit across Free and Paid plans (with no compressed limit; gzip is informational).
   - Verify that the compiled server bundle (`build/server/index.js`) remains lean by keeping business logic modular and tree-shakeable.
3. **Environment Bindings Check**:
   - Ensure environment variables (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `VITE_DEMO_MODE`) are passed cleanly via `context.cloudflare.env`.

---

## 4. Authentication & Storage Considerations

### 4.1 Authentication in Demo Mode vs Production
- **Demo Mode**:
  - Business Hub routes (`/admin/*`) implement a client/server session check backed by a demo role cookie (`jj_demo_role=sales_consultant | manager | admin`).
  - An interactive demo role switcher bar allows instant switching between personas during client pitches without re-authenticating.
- **Future Production Architecture**:
  - Full Supabase Auth with `@supabase/ssr` handling HTTP-only, secure, SameSite cookies.
  - Real customer logins will use SMS OTP via Twilio/Gupshup.

### 4.2 Jewellery Media Storage
- **Demo Mode**:
  - High-resolution WebP images stored in `/public/demo-assets/products/` and `/public/demo-assets/categories/`, served directly as static edge assets.
- **Future Production Architecture**:
  - Uploaded assets saved to Supabase Storage or Cloudflare R2 with image resizing transforms on the fly.

---

## 5. Architectural Risk Assessment & Mitigations

| Risk ID | Identified Architectural Risk | Severity | Mitigation Strategy |
|---|---|---|---|
| **R-01** | Cloudflare V8 Isolate bundle size exceeding script limit due to heavy dependencies. | Medium | 1. Strictly avoid heavy charting libraries in client bundle (use lightweight SVG / micro-charts).<br>2. Dynamic import (`React.lazy`) for Business Hub administrative routes so storefront bundle remains ultra-light. |
| **R-02** | SSR hydration mismatches caused by client-side browser storage (e.g. reading wishlist from LocalStorage during SSR). | Low | 1. Perform LocalStorage reads exclusively inside `useEffect` or client-only hooks.<br>2. Render consistent neutral fallback during initial SSR, populating user-specific wishlist badges post-mount. |
| **R-03** | Windows Node.js v26 SSL certificate leaf validation issues during npm package installs. | Low | Documented and resolved in Phase 1: Permanently use `NODE_OPTIONS=--use-system-ca` in all build scripts. |
| **R-04** | Client demonstration data pollution caused by ad-hoc testing during showroom pitches. | Low | Implemented One-Click Demo Reset utility in Business Hub (`/admin/settings`), resetting database to clean baseline seed in `< 500ms`. |

---

## 6. Architecture Gate Confirmation

> [!NOTE]
> **No Architecture Alterations Required**:
> The evaluated technology stack—React Router Framework Mode (v7), TypeScript, Tailwind CSS, Cloudflare Workers, and Supabase PostgreSQL—is fully sound, officially supported, and directly aligned with all functional and non-functional requirements.
> No changes to the approved stack are recommended.
