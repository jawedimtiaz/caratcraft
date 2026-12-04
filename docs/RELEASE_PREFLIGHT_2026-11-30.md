# CaratCraft — Release Preflight Evidence

**Date:** 30 November 2026  
**Repository:** `jawedimtiaz/caratcraft`  
**Release branch:** `main`  
**Preflight branch:** `feat/gais-design-iterations`  
**Target:** `https://lab.jawed.co.in/jawedjewellers`

## 1. GitHub state

- Repository default branch: `main`.
- Preflight branch comparison: 4 commits ahead of `main`, 0 behind.
- The four existing PR changes are documentation-only: `README.md`, `docs/CARATCRAFT_CURRENT_STATUS.md`, `docs/DEPLOYMENT_RUNBOOK.md`, and `docs/IMPLEMENTATION_TRACKER.md`.
- PR #2 remains open as a draft and has not been merged.

## 2. Automated CI evidence

- Workflow: **CaratCraft CI**
- Run: [46398573145](https://github.com/jawedimtiaz/caratcraft/actions/runs/46398573145)
- Commit: `2e2702a119ff532ff814f55172a6b10a248957d9` (PR head)
- Result: **completed / success**
- Job: `Quality gates and Playwright E2E` — completed / success.

All reported steps passed:
1. Checkout repository
2. Set up Node.js
3. Install dependencies
4. TypeScript and framework type checks
5. ESLint
6. Production build
7. Install Playwright Chromium
8. Run desktop and mobile Playwright suites
9. Upload Playwright diagnostics

The run summary does not expose the exact Playwright test count in the evidence retrieved for this record. No test count is asserted here.

## 3. Release configuration source review

Reviewed the current `main` versions of:
- `package.json`
- `wrangler.jsonc`
- `workers/app.ts`
- `vite.config.ts`
- `react-router.config.ts`
- `playwright.config.ts`
- `app/routes.ts`

Source-level observations:
- Worker name: `caratcraft`; entry point: `./workers/app.ts`.
- `CARATCRAFT_BASE_PATH` is `/jawedjewellers`.
- Wrangler Assets binding is named `ASSETS`.
- Vite base and React Router basename derive from the base-path environment variable.
- Worker path guard allows the base path and descendants; unrelated paths return 404.
- Worker rewrites subpath static asset requests for `/assets/*`, `/favicon.ico`, and `/robots.txt` to the Assets binding.
- The Playwright web server command builds with `react-router build` and starts `wrangler dev`.
- The two intended production routes remain commented in `wrangler.jsonc`; the unsafe broad wildcard is explicitly prohibited.

These are source inspections, not a fresh independent local preview.

## 4. Live Cloudflare account inspection

Read-only inspection of the `jawed.co.in` zone and account found:
- Existing route: `lab.jawed.co.in/kaushal*` → `kaushal-path-proxy`.
- Existing Workers: `jawed-website-ai-studio-lab`, `jawed-website-ai-studio-lab-preview`, and `kaushal-path-proxy`.
- No `caratcraft` Worker is currently listed.
- No CaratCraft route is configured.

No Cloudflare resource was created, updated, deleted, deployed, or activated during this inspection.

## 5. Outstanding release gates

| Gate | Evidence / status |
|---|---|
| GitHub CI on PR head | PASS |
| Source-level subpath configuration review | PASS (inspection only) |
| Live route isolation check | PASS (read-only account inspection) |
| Fresh independent local Wrangler preview | NOT RUN in this continuation |
| Public URL smoke test | NOT RUN; application is not deployed |
| Worker deployment | NOT DONE |
| Exact production route activation | NOT DONE; owner approval required |

Before deployment, verify at minimum:
- `/jawedjewellers/` returns the storefront.
- `/jawedjewellers/catalogue` and `/jawedjewellers/health` work.
- A real built `/jawedjewellers/assets/*` file returns successfully.
- `/jawedjewellers/non-existent` returns 404.
- Existing `/` Lab content remains unchanged.
- Existing `/kaushal*` routing remains unchanged.

## 6. Governance

**CaratCraft remains NOT DEPLOYED.** CI success does not authorize deployment. Do not merge PR #2, create/deploy the Worker, or activate Cloudflare routes without the owner's explicit approval. If deployment is approved later, use only these exact patterns:

- `lab.jawed.co.in/jawedjewellers`
- `lab.jawed.co.in/jawedjewellers/*`

Never use `lab.jawed.co.in/jawedjewellers*`.
