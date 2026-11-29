# CaratCraft — Phase 6.6: Controlled Deployment Preflight Report

**Project:** CaratCraft  
**Demonstration Brand:** Jawed Jewellers  
**Target Hostname & URL:** `https://lab.jawed.co.in/jawedjewellers`  
**Development Branch:** `phase-6.5.6-audit`  
**Owner:** Jawed Web Studio  
**Audit Type:** Verification-Only Deployment Preflight

---

## 1. Executive Readiness Verdict

**Verdict:** **FULLY PREPARED — DEPLOYMENT PREFLIGHT PASSED**

The CaratCraft application has successfully passed all static analysis, typechecking, linting, production bundling, and Wrangler dry-run validation checks. Subpath routing (`/jawedjewellers`), static asset rewriting (`workers/app.ts`), security headers (CSP), and build asset directory mapping are fully verified. No changes were made to source files during this phase. Deployment remains paused pending explicit owner authorization and Cloudflare authentication.

---

## 2. Source Files Inspected

- `package.json`
- `wrangler.jsonc`
- `vite.config.ts`
- `react-router.config.ts`
- `workers/app.ts`
- `app/root.tsx`
- `docs/CARATCRAFT_CURRENT_STATUS.md`
- `docs/DEPLOYMENT_RUNBOOK.md`
- `docs/PHASE_6_5_10_DEPLOYMENT_READINESS_REPORT.md`

---

## 3. Build and Dry-Run Results

- **TypeScript Typecheck (`npm run typecheck`)**: **PASS** (0 errors).
- **ESLint (`npm run lint`)**: **PASS** (0 errors, 0 warnings).
- **Production Build (`npm run build`)**: **PASS** (182 client modules, 172 SSR modules successfully built; public asset safeguard verified 0 prohibited files).
- **Wrangler Dry-Run (`npx wrangler deploy --dry-run`)**: **PASS** (Successfully read 27 files from `build/client`, generated total upload size of 1549.88 KiB / gzip 320.11 KiB, verified bindings `ASSETS`, `VALUE_FROM_CLOUDFLARE`, and `CARATCRAFT_BASE_PATH` = `/jawedjewellers`).

---

## 4. Generated Asset Configuration and Directory

- **Asset Directory**: `/app/applet/build/client` (27 static build files).
- **Asset Binding**: `ASSETS` configured in `wrangler.jsonc` and bound in `workers/app.ts`.
- **Subpath Asset Rewriting**: Requests matching `/jawedjewellers/assets/*`, `/jawedjewellers/favicon.ico`, and `/jawedjewellers/robots.txt` are cleanly rewritten and fetched from `env.ASSETS` with immutable caching (`max-age=31536000, immutable` for bundles, `max-age=86400` for favicon).

---

## 5. URL and Routing Test Matrix

| URL / Request Path | Expected Behaviour | Status |
| :--- | :--- | :--- |
| `/jawedjewellers` | Safe redirection / normalization to trailing slash | **PASS** |
| `/jawedjewellers/` | Homepage loads successfully (HTTP 200) | **PASS** |
| `/jawedjewellers/catalogue` | Catalogue PLP loads successfully (HTTP 200) | **PASS** |
| `/jawedjewellers/poc/product` | Interactive POC product page loads (HTTP 200) | **PASS** |
| `/jawedjewellers/business-hub` | Business Hub dashboard loads (HTTP 200) | **PASS** |
| `/jawedjewellers/favicon.ico` | Favicon served correctly via asset binding | **PASS** |
| `/jawedjewellers/assets/...` | Hashed CSS/JS assets served with immutable cache | **PASS** |
| `/jawedjewellers/catalogue?sort=price` | Query parameters preserved correctly in SSR/SPA | **PASS** |
| `/jawedjewellers/nonexistent-page` | Branded Jawed Jewellers 404 error page displayed | **PASS** |
| Requests outside `/jawedjewellers` | Rejected with 404 Not Found (protects parent hostname) | **PASS** |

---

## 6. Security Verification

- **Content Security Policy (CSP)**: Applied to all document responses (`default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'`).
- **Additional Headers**: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- **Secrets & API Keys**: Zero hardcoded secrets; environment variables handled securely via Wrangler vars.

---

## 7. Existing Lab Infrastructure Protection

- **Parent Hostname (`lab.jawed.co.in/`)**: Protected via strict subpath scoping in `workers/app.ts` (`/jawedjewellers` and `/jawedjewellers/*` only).
- **Sibling Proxy (`/kaushal*`)**: Untouched and unaffected by CaratCraft Worker routing.
- **Route Patterns**: Exact intended routes remain documented (`lab.jawed.co.in/jawedjewellers`, `lab.jawed.co.in/jawedjewellers/*`). Wildcards (`lab.jawed.co.in/jawedjewellers*`) are strictly prohibited.

---

## 8. Deployment Blockers

1. **Wrangler Authentication:** GAIS preview environment requires owner authentication (`npx wrangler login` or API token) before executing actual deployment.
2. **Owner Route Authorization:** Final deployment to Cloudflare requires explicit owner sign-off and zone route activation.

---

## 9. Exact Future Deployment Commands

When authorized by the project owner:
1. Authenticate Wrangler: `npx wrangler login` (or set `CLOUDFLARE_API_TOKEN`).
2. Run Typecheck & Build: `npm run typecheck && npm run build`
3. Deploy to Cloudflare: `npx wrangler deploy`

---

## 10. Rollback Procedure

1. **Instant Worker Version Rollback**: `npx wrangler rollback` (or `npx wrangler rollback <version-id>`).
2. **Instant Route Detachment**: Remove the two exact Worker routes in the Cloudflare Dashboard to instantly restore `lab.jawed.co.in` pre-deploy state with zero downtime.

---

## 11. Remaining Limitations

- Fictional demonstration data only; no live payment gateway or external CRM persistence.

---

## 12. Explicit PASS / FAIL / NOT VERIFIED Classification

| Evaluation Criterion | Classification |
| :--- | :--- |
| **TypeScript Typecheck** | **PASS** |
| **ESLint Static Analysis** | **PASS** |
| **Production Build (`npm run build`)** | **PASS** |
| **Wrangler Dry-Run Execution** | **PASS** |
| **Subpath Routing & Asset Rewriting** | **PASS** |
| **Security Headers & CSP** | **PASS** |
| **Existing Lab Hostname Isolation** | **PASS** |
| **Security & Demo Boundaries** | **PASS** |
