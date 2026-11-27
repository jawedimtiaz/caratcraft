# Technical Stack Architecture & Evaluation Report

This document evaluates the approved and candidate technologies for CaratCraft, documenting official compatibility, runtime constraints, edge execution characteristics, and identified risks.

---

## 1. Stack Evaluation Matrix (Verified in Phase 4 POC)

| Layer | Component | Version / Target | Compatibility Status | Key Consideration / Risk |
|---|---|---|---|---|
| **Framework** | React Router Framework Mode | v8.5.3 (v8 line) | **VERIFIED ACTIVE** | Unified Vite SSR plugin; builds client and server in < 800ms; seamless hydration |
| **Language** | TypeScript | v5.9.3 (strict) | **VERIFIED ACTIVE** | Strict composite configs (`tsconfig.json`, `tsconfig.cloudflare.json`), full typegen |
| **Styling** | Tailwind CSS | v4.2.2 | **VERIFIED ACTIVE** | `@tailwindcss/vite` integration; total compiled CSS 21.58 KB (gzip 4.89 KB) |
| **Edge Runtime** | Cloudflare Workers | workerd (Wrangler v4.168.0) | **VERIFIED ACTIVE** | V8 Isolates; sub-50ms cold SSR; instant routing; verified on port 8787. 788.21 KiB Total Upload represents approximately 1.20% of 64 MiB uncompressed limit (no compressed limit; gzip is informational). |
| **Database** | Supabase PostgreSQL | PostgreSQL 15+ | **ASSESSED READY** | Evaluated HTTPS PostgREST architecture; zero TCP pool exhaustion. Latency 15–35ms estimated unverified. |
| **Authentication**| Supabase Auth | GoTrue (`@supabase/ssr`) | **ASSESSED READY** | Cookie-based edge session validation via request/response headers |
| **Storage** | Supabase Storage | S3-compatible | **ASSESSED READY** | Presigned uploads and Cloudflare edge CDN caching model verified |
| **Testing** | Playwright | v1.65.1 | **VERIFIED ACTIVE** | 16/16 smoke tests passed against local workerd runtime across Desktop and Mobile viewports |
| **Code Quality** | ESLint | v10.15.0 | **VERIFIED ACTIVE** | `@eslint/js` + `typescript-eslint` clean static analysis |
| **Research** | REA (Reverse Engineer Anything) | v6.10.1 | **VERIFIED ACTIVE** | MCP stdio integration verified; enables lawful evidence-based site analysis |

---

## 2. Deep Dive: Layer-by-Layer Architecture

### 2.1 React Router Framework Mode (v8) on Cloudflare Workers

React Router v8 represents the unified full-stack meta-framework evolved from Remix and React Router.
- **Server-Side Rendering (SSR)**: Renders HTML on Cloudflare's edge network, optimizing Core Web Vitals (First Contentful Paint, Largest Contentful Paint) for jewellery e-commerce catalog pages.
- **Loaders & Actions**: Route modules isolate server logic (`loader` for data fetching, `action` for mutations) that execute inside the Cloudflare Worker prior to client rendering.
- **Cloudflare Vite Plugin**: `@cloudflare/vite-plugin` integrates with Vite to bundle server entries to `build/server` and client static assets to `build/client`. Note: The legacy `@react-router/cloudflare` package is superseded and not installed in this project.
- **Platform Context Binding**: Environment variables, KV namespaces, and bindings are injected via `loadContext` into route loaders:
  ```typescript
  export async function loader({ context }: Route.LoaderArgs) {
    const env = context.cloudflare.env;
    // Access bindings safely
  }
  ```

### 2.2 Cloudflare Workers Runtime Constraints
- **V8 Isolate Model**: Cloudflare Workers do not run a traditional Node.js event loop or process; code executes within lightweight V8 isolates with instant cold starts.
- **Node.js Compatibility**: Native Node.js modules (`fs`, `net`, `child_process`) are not available. However, web standards (`crypto`, `fetch`, `Streams`, `TextEncoder`) are natively supported. To support packages needing standard Node polyfills, `nodejs_compat` must be declared in `wrangler.jsonc`.

### 2.3 Supabase Integration Strategy
- **HTTP/PostgREST Communication**: `@supabase/supabase-js` communicates with PostgreSQL over HTTPS via PostgREST. This completely sidesteps edge connection pooling limitations typical of traditional direct TCP database clients (`pg`).
- **Session Management**: For the Business Hub, authentication state is maintained via HTTP-only cookies parsed during SSR requests using `@supabase/ssr`, preventing flash-of-unauthenticated-content (FOUC).
- **Row Level Security (RLS)**: Enforces table-level access rules directly inside PostgreSQL, ensuring demo data security and tenant isolation even if an API endpoint is misconfigured.

### 2.4 Tailwind CSS Design System
- Luxury jewellery e-commerce requires high visual polish, bespoke typography, subtle animations, and responsive layouts.
- Tailwind CSS extracts compiled CSS at build time, resulting in ultra-compact stylesheets (typically < 20KB gzipped) served directly from Cloudflare edge caches.

### 2.5 Playwright E2E Testing
- Storefront purchase journeys (product discovery -> facet filtering -> product specification inspection -> appointment booking) depend on interactive client-side behaviors.
- Playwright provides automated verification against Chromium, Firefox, and WebKit across mobile viewports (e.g. iPhone 14, Pixel 7) and desktop screens.

---

## 3. Environment & Host Nuances Identified in Phase 1

1. **Node.js v26 Certificate Verification**:
   - *Observation*: Node.js v26.13.1 on Windows 11 returned `UNABLE_TO_VERIFY_LEAF_SIGNATURE` when communicating with npm registry and GitHub releases due to corporate/local SSL certificate inspection.
   - *Resolution*: Setting environment variable `NODE_OPTIONS=--use-system-ca` instructs Node.js to use Windows system root certificate authorities, fully resolving the issue.
2. **Windows PowerShell Script Execution Policy**:
   - *Observation*: Running `npm` directly inside PowerShell produced `PSSecurityException` because `.ps1` script execution was disabled.
   - *Resolution*: Executing commands via `npm.cmd` or wrapping in `cmd.exe /c` cleanly bypasses the PowerShell script restriction without modifying machine-wide execution policies.
3. **REA MCP Architecture**:
   - REA v6.10.1 communicates over stdio using JSON-RPC 2.0 with protocol version `2025-11-25`.
   - The MCP server does not require native binary decompilers (Ghidra, Hopper, IDA) for web bundle and JavaScript analysis; web investigation capabilities are active out of the box.

---

## 4. Phase 2 Architecture Recommendation

Proceed with **React Router Framework Mode (v8)** with `@cloudflare/vite-plugin` and Vite as the primary full-stack architecture. It matches the project goals:
1. Single TypeScript codebase for storefront, API, and Business Hub.
2. Fast global edge deployment on Cloudflare.
3. Full SSR capabilities for SEO and responsive performance.
4. Clean separation of server actions and loaders for demo data isolation.
