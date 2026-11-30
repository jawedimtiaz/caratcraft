# Deployment Runbook & Environment Operations

This document establishes the deployment strategy, environment separation, safety guardrails, and demo reset procedures for CaratCraft.

> [!WARNING]
> **Governance & Pre-Release Safeguard**: No deployment to Cloudflare or production hosting is authorised at this stage (Phase 6.5.4 accepted implementation checkpoint: commit `bb0c75f6b4952424ccebae17722a25424981983c`; Phase 6.5.3 accepted checkpoint: commit `f0f78d3b7362512ac82471639da689419629213b`; Phase 6.5.2 documentation checkpoint: `635e1214f0037fd76f58e3932106838a2dc21d55`). All implementation work remains local only. No remote push to GitHub and no deployment to Cloudflare have occurred. No production activation, live payment gateway, or external CRM integrations are enabled. This document serves as the operational runbook for the planned Phase 10 demo deployment.

---

## 1. Deployment Architecture

```mermaid
flowchart TD
    UserBrowser["Shopper & Staff Browsers"] --> CFEdge["Cloudflare Global Anycast Edge"]
    subgraph CloudflareWorker["Cloudflare Worker Runtime (V8 Isolate)"]
        RequestHandler["React Router Server Request Handler"]
        StaticAssets["Static Asset Pipeline (/build/client)"]
    end
    CFEdge --> RequestHandler
    CFEdge --> StaticAssets
    RequestHandler --> PostgREST["HTTPS PostgREST API"]
    subgraph SupabasePlatform["Supabase Managed Platform"]
        PostgREST --> PostgresDB["PostgreSQL Database (RLS Enforced)"]
        SupabaseAuth["Supabase GoTrue Auth"]
        SupabaseStorage["Supabase Media Storage"]
    end
    RequestHandler --> SupabaseAuth
    StaticAssets -.-> SupabaseStorage
```

---

## 2. Non-Production Demo Safeguards

To prevent accidental confusion with a production e-commerce store:
1. **Persistent Visual Demo Watermark**: A floating top banner and footer note declaring:
   `"DEMO ENVIRONMENT — Jawed Jewellers Demonstration Platform by Jawed Web Studio. Fictional demo records only. No real orders are fulfilled."`
2. **Simulated Payment Gateways Only**: Payment gateways remain in mock mode. Clicking "Pay" triggers an interactive demo confirmation modal rather than reaching external payment provider checkout screens.
3. **Simulated Communication**: Form submissions and WhatsApp actions display in-app toast notifications simulating message dispatch; no live SMS or WhatsApp messages are transmitted.
4. **Isolated Database Tenancy**: Demo data operates on a standalone demo database containing synthetic records with no real client customer data.

---

## 3. Demo Data Reset Runbook

During client presentations, prospective clients or evaluators may create test enquiries, schedule appointments, or add items to cart. To restore CaratCraft to pristine demonstration condition:

### Procedure:
1. Access the Business Hub at `/admin` using demonstration credentials.
2. Navigate to **Settings > Demo Controls**.
3. Click **Reset Demonstration Data**.
4. The server action executes the database reset transaction:
   - Purges all records from `appointments`, `enquiries`, `enquiry_activities`, `demo_order_items`, and `demo_orders`.
   - Re-inserts the default demonstration seed dataset (8 pre-configured enquiries, 4 upcoming showroom appointments, 5 sample completed orders).
   - Preserves core catalog products and category structures.

---

## 4. Phase 10 Deployment Execution Checklist

When authorized to deploy the demo in Phase 10:
- [ ] Verify `npm.cmd run typecheck` and `npm.cmd run lint` pass with zero errors.
- [ ] Run Playwright smoke tests against local preview server (`npm.cmd run test:e2e`).
- [ ] Confirm environment variables in Cloudflare dashboard (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `DEMO_WATERMARK=true`).
- [ ] Deploy worker bundle via `npx.cmd wrangler deploy`.
- [ ] Validate live demo URL on mobile and desktop viewports.
- [ ] Verify rollback command: `npx.cmd wrangler rollback <deployment-id>`.

---

## 5. Cloudflare Workers Configuration & Local Execution

### 5.1 Wrangler Configuration (`wrangler.jsonc`)
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "caratcraft",
  "compatibility_date": "2026-11-23",
  "main": "./workers/app.ts",
  "vars": {
    "VALUE_FROM_CLOUDFLARE": "Hello from Cloudflare"
  },
  "observability": {
    "enabled": true
  },
  "upload_source_maps": true
}
```

### 5.2 Local Execution & Build Commands
- **Local Dev Server**: `npm.cmd run dev` (runs `react-router dev` with Hot Module Replacement and Cloudflare Vite plugin; diagnostic telemetry enabled for interactive development).
- **Local workerd Runtime Preview**: `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1` (serves the built worker locally in exact Cloudflare edge environment).
- **Playwright Test Runner**: Playwright's `webServer` automatically invokes `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1`. The test build must be generated prior to Playwright test execution.
- **Type Generation**: `npm.cmd run cf-typegen` (generates `worker-configuration.d.ts` matching bindings in `wrangler.jsonc`).
- **Production Asset Compilation**: `npm run build` (`react-router build`; compiles production bundles with `__CARATCRAFT_TEST_TELEMETRY__ = false`; diagnostic globals `__CARATCRAFT_CART__` and `__CARATCRAFT_WISHLIST__` are statically dead-code eliminated from client and server bundles; verified 0 occurrences across 26 JS files).
- **Test-Mode Asset Compilation**: `npm run build:test` (`CARATCRAFT_TEST_BUILD='true' npx react-router build`; compiles test bundles with `__CARATCRAFT_TEST_TELEMETRY__ = true`, exposing diagnostic globals strictly for automated test harness evaluation).

### 5.3 Phase 6.5.5 Acceptance & Governance Record
- **Governance Status**: **ACCEPTED — OWNER APPROVED** by Jawed Web Studio.
- **Accepted Scope**: Shared `CartUIProvider`, accessible `MiniCartDrawer` slide-in drawer, catalogue in-place `QuickConfigModal`, PDP Add to Bag auto-open, dedicated `/bag` route with asymmetric 2-column layout, quantity steppers (1-5 limit), line removal, Clear All, price drift alerts, unavailable product badges, simulated aggregate 3% GST, demo-only checkout confirmation dialog, canonical `ProductDetail.isRing` validation (Follow-Up 1 resolved), and compile-time telemetry dead-code elimination (Follow-Up 2 resolved).
- **Full Regression Verification**: 386 total tests, 368 passed, 18 skipped (intentional responsive viewport exclusions: 12 catalogue, 4 navigation, 2 cart-ui), 0 failed (duration: 9.2m). Transparently records initial cold-start attempt (367 passed, 18 skipped, 1 failed due to 30s timeout on initial worker JIT compilation; remediated via `/health` and `/` pre-warming).
- **Quality Checks**: TypeScript (0 errors), ESLint (0 errors, 0 warnings), production build (0 telemetry occurrences).
- **Deployment Boundaries**: Strictly local demonstration environment. Zero remote push to GitHub. Zero deployment to Cloudflare Workers. No production activation, live checkout, real payment gateway, or external CRM integrations.

### 5.4 Phase 6.5.6 Implementation & Governance Record
- **Governance Status**: **IMPLEMENTED — AWAITING OWNER REVIEW** by Jawed Web Studio.
- **Implemented Scope**: Wishlist-to-bag direct transfer with dual card actions, wishlist item retention (Owner Decision 1), contextual inline success feedback ("Added to Bag ✓") without drawer auto-open (Owner Decision 2), catalogue unavailability detection with disabled Add to Bag (Owner Decision 4), authoritative canonical ring validation (`ProductDetail.isRing`) routing unsized rings to `QuickConfigModal` (Owner Decision 5), and mobile touch target compliance ($\ge 44\times44\text{px}$) across stepper buttons, wishlist remove buttons, card actions, and Clear All buttons, plus mobile safe-area drawer padding (Owner Decision 6).
- **Full Regression Verification**: 404 total tests, 386 passed, 18 skipped (intentional responsive viewport exclusions: 12 catalogue, 4 navigation, 2 cart-ui), 0 failed (duration: 9.3m). Targeted wishlist tests: 50/50 passed (100%).
- **Quality Checks**: TypeScript (0 errors via `npm run typecheck`), ESLint (0 errors, 0 warnings via `npm run lint`), production build (0 telemetry occurrences of `__CARATCRAFT_CART__` or `__CARATCRAFT_WISHLIST__` across 26 JS files via `npm run build`).
- **Next Planned Phase**: Phase 6.5.7 — Storefront Commerce E2E Verification (Status: **PLANNED — NOT STARTED — OWNER APPROVAL REQUIRED**).
- **Deployment Boundaries**: Strictly local demonstration environment. Zero remote push to GitHub. Zero deployment to Cloudflare Workers. No production activation, live checkout, real payment gateway, or external CRM integrations.

### 5.5 Public Demonstration Deployment Assessment — `lab.jawed.co.in/jawedjewellers` (2026-11-29)
- **Primary Continuation Handover**: See `docs/CARATCRAFT_CURRENT_STATUS.md` for full project status and pending owner decisions.
- **Updated Project Priority**: CaratCraft is now prioritised as a working, visually polished public jewellery showroom **demonstration** for prospective clients (not a production commercial platform).
- **Target Public Demo URL**: `https://lab.jawed.co.in/jawedjewellers` (HTTP redirected to HTTPS)
- **Current Deployment Status**: **NOT DEPLOYED**
- **Verified Live Probe Evidence (Reported — 29 Nov 2026)**:
  - Probing `https://lab.jawed.co.in/jawedjewellers` returned `HTTP/2 200` (`cf-cache-status: HIT`) serving `<title>Jawed Imtiaz | IT Support & Workplace Technology</title>` with a strict Content Security Policy (`font-src 'self'; style-src 'self' 'unsafe-inline'`).
- **Four Verified Deployment Blockers**:
  1. **No Cloudflare Authentication in GAIS**: `npx wrangler whoami` reports `You are not authenticated`; no Cloudflare API tokens exist in the workspace.
  2. **Existing Live Site & CSP Conflict**: `lab.jawed.co.in` serves an active Jawed Imtiaz website whose CSP would block Google Fonts unless cleanly isolated.
  3. **Subpath Routing Unconfigured**: `vite.config.ts` (`base`), `react-router.config.ts` (`basename`), `wrangler.jsonc` (`routes`), and asset paths currently assume root `/` hosting rather than `/jawedjewellers`.
  4. **Internal Technical Controls Visible**: The internal POC verification panel (`app/routes/home.tsx`, lines 92–146) and `Business Hub ->` header link (`app/components/navigation/global-header.tsx`) remain publicly visible.
- **Two Routing Options for Owner Selection** *(do not silently change the owner's requested URL)*:
  - **Option A — Requested Subpath (`https://lab.jawed.co.in/jawedjewellers`)**: Provision an independent Cloudflare Worker route (`lab.jawed.co.in/jawedjewellers*`), configure subpath `base`/`basename` and static asset paths, verify CSP headers for Google Fonts, and confirm zero impact on the existing `lab.jawed.co.in` site.
  - **Option B — Dedicated Demo Subdomain (e.g., `jawedjewellers.lab.jawed.co.in` or `jawedjewellers.jawed.co.in`)**: Serve CaratCraft at root `/` on an isolated subdomain, avoiding subpath rewriting and any CSP/route overlap with `lab.jawed.co.in`.
- **Mandatory Demo Presentation Safeguards**:
  - Display **Jawed Jewellers** branding clearly.
  - Hide the internal POC verification panel (`app/routes/home.tsx`) and hide/gate `Business Hub ->` (`app/components/navigation/global-header.tsx`) unless explicitly approved for public display.
  - **Never** share Google AI Studio / Gemini preview URLs with prospective clients.
  - Keep all catalog items, pricing, and customer records fictional; make no claims of unimplemented integrations.
- **Cross-Platform Test Runner Update**: As of 29 November 2026 (DEF-01 & DEF-02), `playwright.config.ts` automatically selects `call npx.cmd` on Windows and `npx` on Linux/macOS and chains `react-router build` under `CARATCRAFT_TEST_BUILD="true"` prior to starting `wrangler dev --port 8787 --ip 127.0.0.1` (superseding the Windows-only manual pre-build note in Section 5.2).

### 5.6 Phase 6.5.7 Subpath Deployment Architecture & Cloudflare Runbook (`https://lab.jawed.co.in/jawedjewellers`)
- **Governance Status**: **IMPLEMENTED LOCALLY — AWAITING CHATGPT REVIEW & OWNER APPROVAL** (No deployment executed; zero Cloudflare modifications made).
- **Owner-Approved Visibility Supersession**: The prior "Blocker 4" recommendation in Section 5.5 to hide or gate the homepage POC verification panel (`app/routes/home.tsx`) and `Business Hub` navigation (`app/components/navigation/global-header.tsx`, `mobile-nav-drawer.tsx`) is **formally superseded**. By explicit owner instruction, the homepage POC verification panel, `/poc/product`, `/business-hub`, `/design-system`, `/health`, and Business Hub navigation remain **visibly retained** for showroom and architecture demonstrations.
- **Implemented Subpath Architecture (`/jawedjewellers`)**:
  - `vite.config.ts`: Sets `base` from `CARATCRAFT_BASE_PATH` (defaulting to `"/jawedjewellers/"`) and adds a dev-only middleware redirecting `/` and `/jawedjewellers` to `/jawedjewellers/` for local preview compatibility.
  - `react-router.config.ts`: Sets `basename` to `"/jawedjewellers/"` (matching Vite `base` as required by React Router Framework Mode v8).
  - `wrangler.jsonc`: Configures `"assets": { "binding": "ASSETS" }` and `"vars": { "CARATCRAFT_BASE_PATH": "/jawedjewellers" }`. Intended exact Cloudflare routes remain commented until live Cloudflare zone verification and owner deployment approval.
  - `workers/app.ts`:
    - Enforces strict subpath scoping: only `/jawedjewellers` and `/jawedjewellers/*` are handled by CaratCraft; outside paths (including `/other-project` and `/jawedjewellers-other`) return `404 Not Found` without interfering with unrelated `lab.jawed.co.in` applications.
    - Normalizes exact `/jawedjewellers` (no trailing slash) internally so both `/jawedjewellers` and `/jawedjewellers/` return HTTP 200.
    - Rewrites `/jawedjewellers/assets/*` and `/jawedjewellers/favicon.ico` against `env.ASSETS` with `Cache-Control: public, max-age=31536000, immutable` for hashed bundles and `public, max-age=86400` for favicon.
    - Emits `Cache-Control: public, max-age=0, must-revalidate` for SSR HTML, `Cache-Control: no-store` for `/jawedjewellers/health`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a CaratCraft-compatible `Content-Security-Policy` allowing `'self'`, `'unsafe-inline'`, `https://fonts.googleapis.com`, and `https://fonts.gstatic.com`.
- **Public Asset Hygiene Safeguard (`F-01`)**:
  - Deleted `public/assets/aistudio/` reference screenshots. Only `public/favicon.ico` remains in `public/`.
  - Automated `scripts/verify-public-assets.mjs` runs via `npm run verify:assets`, `prebuild` (`--public-only`), and `postbuild` (full `public/` + `build/client/` scan) to fail builds if prohibited paths (`assets/aistudio`, `caratlane`, `aistudio`, `.env`) or unapproved raster images exist.
- **Intended Exact Cloudflare Routes (DO NOT Configure Unsafe Wildcard)**:
  ```jsonc
  "routes": [
    { "pattern": "lab.jawed.co.in/jawedjewellers", "zone_name": "jawed.co.in" },
    { "pattern": "lab.jawed.co.in/jawedjewellers/*", "zone_name": "jawed.co.in" }
  ]
  ```
  - **Prohibited Pattern**: Never configure `lab.jawed.co.in/jawedjewellers*`, which could capture unrelated sibling paths such as `/jawedjewellers-other`.
- **Cloudflare Verification Checklist (Owner Action Required Before Live Deploy)**:
  1. Authenticate Wrangler in an owner-authorised environment (`npx wrangler whoami`).
  2. Inspect existing `jawed.co.in` / `lab.jawed.co.in` Cloudflare Worker routes, Pages projects, and Transform Rules to confirm no conflicting rule overrides CaratCraft's `Content-Security-Policy` (`fonts.googleapis.com` / `fonts.gstatic.com`) or caches SSR HTML aggressively.
  3. Confirm no existing route on `lab.jawed.co.in` serves `/jawedjewellers` or `/jawedjewellers/*` intentionally.
  4. Uncomment only the two exact route patterns in `wrangler.jsonc`, run `npm run typecheck && npm run lint && npm run build`, and execute `npx wrangler deploy` only after explicit owner approval.
  5. Post-deploy live check: verify HTTP 200 on `https://lab.jawed.co.in/` (existing site unchanged), `https://lab.jawed.co.in/jawedjewellers`, `https://lab.jawed.co.in/jawedjewellers/catalogue`, `https://lab.jawed.co.in/jawedjewellers/health`, zero 404s on `/jawedjewellers/assets/*`, and HTTP 404 on `/jawedjewellers/non-existent`.
- **Rollback Procedure**:
  - Immediate Worker version rollback: `npx wrangler rollback` (or `npx wrangler rollback <version-id>`).
  - Immediate route detachment (restores `lab.jawed.co.in` to pre-deploy state with zero downtime to the existing site): remove the two exact Worker routes `lab.jawed.co.in/jawedjewellers` and `lab.jawed.co.in/jawedjewellers/*` in the Cloudflare Dashboard or redeploy with routes detached.





---

## 5.7 Release Configuration Reconciliation — 30 November 2026

This section supersedes conflicting older statements in Sections 5.5 and 5.6.

### Verified source configuration on GitHub `main`
- Worker name: `caratcraft`
- Worker entry: `./workers/app.ts`
- Base path variable: `CARATCRAFT_BASE_PATH=/jawedjewellers`
- Static assets binding: `ASSETS`
- Vite base and React Router basename are derived from the same base-path environment variable, defaulting to `/jawedjewellers/`.
- Worker path guard accepts the exact base path and descendants only. Static asset paths under the base are rewritten to the Assets binding.
- The two exact route patterns remain commented in `wrangler.jsonc`; they have not been activated.

### Current release workflow
- `main` is the GitHub default and release branch.
- `feat/gais-design-iterations` is the feature branch for reviewed GAIS exports.
- `.github/workflows/ci.yml` runs quality and Playwright gates only. It contains no deployment action.
- Never use GAIS force-push to replace GitHub history. Import GAIS export changes into the feature branch, inspect the diff, test, and merge via PR.

### Release gate status
| Gate | Status |
|---|---|
| Source-level subpath configuration | Present; source-reviewed |
| Separate Worker name and entry | Present in Wrangler config |
| Static Assets binding and rewrite | Present; source-reviewed |
| Current main-head CI run | Must be freshly verified before release |
| Local Wrangler preview and route/asset smoke tests | Not executed in this continuation |
| Cloudflare route conflict review | Prior account inspection found no CaratCraft route; recheck immediately before activation |
| Worker deployment | Not performed |
| Exact route activation | Not performed; owner approval required |
| Public URL verification | Not performed; do not claim live |

### Mandatory pre-deploy commands
Run from a clean checkout of the exact release commit:
```bash
npm ci
npm run typecheck
npm run lint
npm run build
CI=1 npm test
npx wrangler dev --port 8787 --ip 127.0.0.1
```
The Playwright configuration starts a build and Wrangler preview itself; avoid accidentally reusing a stale server. Verify at minimum the base URL, catalogue, health endpoint, hashed asset requests, and an out-of-scope path returning 404.

Only after all gates pass and explicit owner approval: deploy the isolated `caratcraft` Worker and activate only:
- `lab.jawed.co.in/jawedjewellers`
- `lab.jawed.co.in/jawedjewellers/*`

Do not modify the existing Lab root Worker or `lab.jawed.co.in/kaushal*` route. Never configure `lab.jawed.co.in/jawedjewellers*`.
