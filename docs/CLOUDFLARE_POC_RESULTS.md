# Cloudflare Proof-of-Concept Results — CaratCraft

This document records the empirical results of the technical proof-of-concept for the CaratCraft platform, developed under the demonstration brand **Jawed Jewellers**.

---

## 1. Executive Summary

The Cloudflare Workers technical proof-of-concept (POC) verified that React Router Framework Mode can be server-rendered, bundled, and executed inside Cloudflare's `workerd` runtime without architectural friction.

- **Status**: **PASSED (16/16 tests passing, zero errors)**.
- **Execution Date**: 2026-11-27.
- **Test Runner**: Playwright v1.65.1.
- **Runtimes Tested**: Desktop Chromium (1280x800) and Mobile Chromium (375x667).

---

## 2. Test Environment Configuration

| Parameter | POC Environment Value |
|---|---|
| **Operating System** | Windows 11 Home (x64) |
| **Node.js Version** | v26.13.1 |
| **npm Version** | 11.20.0 (invoked via `npm.cmd`) |
| **Wrangler Version** | 4.168.0 |
| **Vite Version** | 8.4.0 (Vite Environment API) |
| **React Router** | 8.5.3 (v8 Framework Mode via `@react-router/dev` 8.5.3) |
| **Cloudflare Vite Plugin** | @cloudflare/vite-plugin 1.70.2 (supersedes legacy @react-router/cloudflare) |
| **Tailwind CSS** | 4.2.2 |
| **Local Runtime Port** | `http://127.0.0.1:8787` |
| **Local workerd Compatibility Date** | `2026-11-23` |

---

## 3. POC Scope & Implementation Details

Four distinct route modules were implemented to validate different aspects of the full-stack architecture:

1. **Public Route (`/`)**:
   - Route file: `app/routes/home.tsx`.
   - Purpose: Verifies server loader data injection, Jawed Jewellers branding, responsive navigation, and architecture status presentation.
2. **Product Route (`/poc/product`)**:
   - Route file: `app/routes/poc.product.tsx`.
   - Purpose: Verifies dynamic jewellery pricing, 3 metal/purity variant selector pills (14KT Yellow, 18KT Yellow, 18KT Rose), transparent price breakdown, and client hydration.
3. **Business Hub Route (`/business-hub`)**:
   - Route file: `app/routes/business-hub.tsx`.
   - Purpose: Verifies back-office operational dashboard rendering with 3 metric cards (Open Enquiries, Scheduled Appointments, Active Products) and synthetic lead data.
4. **Health Resource Route (`/health`)**:
   - Route file: `app/routes/health.ts`.
   - Purpose: Verifies pure server-side Web `Response.json(...)` dispatch from a Cloudflare Worker loader without rendering React components.

---

## 4. Test Results for All 8 Scenarios

All 8 scenarios were executed across both Desktop Chromium and Mobile Chrome (16 total executions):

| Scenario ID | Test Scenario | Desktop Chrome | Mobile Chrome (375x667) | Execution Time | Result |
|---|---|---|---|---|---|
| **SC-01** | Root page loads with 200 OK and Jawed Jewellers branding | PASS | PASS | 1.2s / 1.5s | **PASS** |
| **SC-02** | Product route loads with 200 OK and displays product details ("Noor Diamond Band") | PASS | PASS | 1.3s / 1.2s | **PASS** |
| **SC-03** | Changing variant updates displayed price reactively (₹74,850 → ₹59,676 → ₹76,091) | PASS | PASS | 2.0s / 1.1s | **PASS** |
| **SC-04** | Business Hub route loads and displays three operational metric cards (12, 6, 124) | PASS | PASS | 1.2s / 0.9s | **PASS** |
| **SC-05** | `/health` route returns 200 OK and valid JSON health payload | PASS | PASS | 34ms / 54ms | **PASS** |
| **SC-06** | Non-existent route returns 404 error page | PASS | PASS | 0.9s / 1.2s | **PASS** |
| **SC-07** | Mobile viewport (375x667) renders correctly without layout breaks | PASS | PASS | 1.5s / 1.6s | **PASS** |
| **SC-08** | Navigation across routes completes without console errors | PASS | PASS | 1.3s / 1.4s | **PASS** |

**Summary**: 16 passed, 0 failed (Total duration: 24.4s).

---

## 5. Local Execution Log Excerpts

### 5.1 Static Analysis & Type Checking
```
> lint
> eslint .

> typecheck
> wrangler types && react-router typegen && tsc -b

 ⛅️ wrangler 4.168.0
Generating project types...
Runtime types generated.
✨ Types written to worker-configuration.d.ts
```

### 5.2 Build Output
```
> build
> react-router build

Using Vite Environment API
vite v8.4.0 building client environment for production...
✓ 105 modules transformed.
build/client/assets/root-CSUppqwE.css          21.58 kB │ gzip:   4.89 kB
build/client/assets/entry.client-VG0dkUaa.js  222.53 kB │ gzip:  69.65 kB
✓ built in 432ms

vite v8.4.0 building ssr environment for production...
✓ 100 modules transformed.
build/server/index.js                              39.85 kB │ gzip:   9.50 kB
build/server/assets/server-build-CAoPthSo.js      635.79 kB │ gzip: 128.92 kB
✓ built in 292ms
```

### 5.3 Playwright Test Runner Output
```
> test
> playwright test

Running 16 tests using 1 worker

  ok  1 [chromium] › tests\poc.spec.ts:5:3 › 1. Root page loads with 200 OK and Jawed Jewellers branding (1.2s)
  ok  2 [chromium] › tests\poc.spec.ts:21:3 › 2. Product route loads with 200 OK and displays product details (1.3s)
  ok  3 [chromium] › tests\poc.spec.ts:33:3 › 3. Changing variant updates displayed price reactively (2.0s)
  ok  4 [chromium] › tests\poc.spec.ts:58:3 › 4. Business Hub route loads and displays three operational metric cards (1.2s)
  ok  5 [chromium] › tests\poc.spec.ts:79:3 › 5. /health route returns 200 OK and valid JSON health payload (34ms)
  ok  6 [chromium] › tests\poc.spec.ts:96:3 › 6. Non-existent route returns 404 error page (926ms)
  ok  7 [chromium] › tests\poc.spec.ts:106:3 › 7. Mobile viewport (375x667) renders correctly without layout breaks (1.5s)
  ok  8 [chromium] › tests\poc.spec.ts:124:3 › 8. Navigation across routes completes without console errors (1.3s)
  ok  9 [mobile-chrome] › tests\poc.spec.ts:5:3 › 1. Root page loads with 200 OK and Jawed Jewellers branding (1.5s)
  ok 10 [mobile-chrome] › tests\poc.spec.ts:21:3 › 2. Product route loads with 200 OK and displays product details (1.2s)
  ok 11 [mobile-chrome] › tests\poc.spec.ts:33:3 › 3. Changing variant updates displayed price reactively (1.1s)
  ok 12 [mobile-chrome] › tests\poc.spec.ts:58:3 › 4. Business Hub route loads and displays three operational metric cards (915ms)
  ok 13 [mobile-chrome] › tests\poc.spec.ts:79:3 › 5. /health route returns 200 OK and valid JSON health payload (54ms)
  ok 14 [mobile-chrome] › tests\poc.spec.ts:96:3 › 6. Non-existent route returns 404 error page (1.2s)
  ok 15 [mobile-chrome] › tests\poc.spec.ts:106:3 › 7. Mobile viewport (375x667) renders correctly without layout breaks (1.6s)
  ok 16 [mobile-chrome] › tests\poc.spec.ts:124:3 › 8. Navigation across routes completes without console errors (1.4s)

  16 passed (24.4s)
```

### 5.4 Dry-Run Deployment & Worker Upload Measurements

Executed via `npx.cmd wrangler deploy --outdir bundled --dry-run` to inspect the exact bundle packaged for Cloudflare edge execution:

```
 ⛅️ wrangler 4.168.0
────────────────────
Using redirected Wrangler configuration.
 - Configuration being used: "build\server\wrangler.json"
 - Original user's configuration: "wrangler.jsonc"
 - Deploy configuration file: ".wrangler\deploy\config.json"
Attaching additional modules:
┌─────────────────────────────────────┬──────┬────────────┐
│ Name                                │ Type │ Size       │
├─────────────────────────────────────┼──────┼────────────┤
│ assets/fog-of-war-DIxnrUZU.js       │ esm  │ 126.92 KiB │
├─────────────────────────────────────┼──────┼────────────┤
│ assets/rolldown-runtime-nwr4M8im.js │ esm  │ 1.47 KiB   │
├─────────────────────────────────────┼──────┼────────────┤
│ assets/server-build-CAoPthSo.js     │ esm  │ 620.89 KiB │
├─────────────────────────────────────┼──────┼────────────┤
│ Total (3 modules)                   │      │ 749.29 KiB │
└─────────────────────────────────────┴──────┴────────────┘
✨ Read 13 files from the assets directory C:\Users\user\Projects\caratcraft\build\client
Total Upload: 788.21 KiB / gzip: 165.23 KiB
Your Worker has access to the following bindings:
Binding                                                  Resource                  
env.VALUE_FROM_CLOUDFLARE ("Hello from Cloudflare")      Environment Variable      

--dry-run: exiting now.
```

#### Upload Measurement Analysis:
- **Total Upload Size**: **788.21 KiB** (Gzip: **165.23 KiB**).
- **Server Build Artifact**: Conclusively verified as included (`build/server/index.js` plus 3 ESM modules totalling 749.29 KiB).
- **Static Assets Attached**: 13 client files from `build/client`.
- **Cloudflare Workers Script Limit Compliance**: Cloudflare Workers enforces a **64 MiB uncompressed Worker script limit** across both Free and Paid plans, with no compressed-size limit. Wrangler `Total Upload` is the authoritative measurement (gzip size is informational only). The CaratCraft POC upload size of 788.21 KiB represents **approximately 1.20% of the permissible 64 MiB limit**, confirming vast headroom for full storefront and Business Hub logic.
- **Correction of Outdated Limits**: All previous claims or assumptions citing an outdated "1 MB Free-tier limit" or "10 MB compressed limit" are formally retracted as obsolete.


---

## 6. Known Issues & Workarounds

1. **Playwright Strict Mode on Ambiguous Brand Locators**:
   - *Issue*: `page.getByText('JAWED JEWELLERS')` resolved to 4 elements (header heading, paragraph text, disclaimer, footer).
   - *Fix*: Refactored test locators to use semantic ARIA roles: `page.getByRole('heading', { name: 'JAWED JEWELLERS' })`.
2. **Node.js Certificate Verification on Windows**:
   - *Issue*: npm registry network calls fail with `UNABLE_TO_VERIFY_LEAF_SIGNATURE` under Node v26.
   - *Fix*: Set `$env:NODE_OPTIONS = "--use-system-ca"`.

---

## 7. Architecture Validation Conclusion

The Cloudflare Workers and React Router Framework Mode stack is **officially validated** for CaratCraft. The architecture delivers exceptional build speeds (< 1s), compact bundle sizes, instant client interactions, and clean edge execution.
