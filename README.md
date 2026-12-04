# CaratCraft — Jawed Jewellers Demonstration Platform

CaratCraft is an independent jewellery e-commerce demonstration platform developed by **Jawed Web Studio** under the fictional showroom identity **Jawed Jewellers**. It demonstrates a premium jewellery storefront and an evolving Business Hub for showroom operations.

## Project status

- **Repository:** `jawedimtiaz/caratcraft`
- **Release branch:** `main`
- **GAIS iteration branch:** `feat/gais-design-iterations`
- **Demo target:** `https://lab.jawed.co.in/jawedjewellers`
- **Deployment status:** Not deployed; no CaratCraft Cloudflare Worker route is active.
- **Current release stage:** Baseline deployment preparation and verification.

The release branch is the source of truth. Google AI Studio (GAIS) is a design/implementation workspace; export changes to a feature branch, review them, run quality gates, and merge only after approval. Do not force-push an old GAIS branch over newer GitHub history.

## Technology stack

| Layer | Current implementation |
|---|---|
| UI | React 19 |
| Routing / SSR | React Router Framework Mode 8.5.3 |
| Language | TypeScript 5.9.3, strict |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 |
| Edge runtime | Cloudflare Workers, `@cloudflare/vite-plugin`, Wrangler 4 |
| Demo persistence | Browser localStorage for wishlist and bag |
| Tests | Playwright 1.65.1 |
| Static analysis | ESLint 10 |

Supabase, production authentication, payment processing, inventory synchronisation and external messaging are future capabilities, not active integrations in this demo.

## Architecture and hosting

The intended deployment is an independent Worker named `caratcraft` on the existing Lab hostname, scoped strictly to:

- `lab.jawed.co.in/jawedjewellers`
- `lab.jawed.co.in/jawedjewellers/*`

The current source configures Vite's base path, React Router basename, an `ASSETS` binding, and Worker-side subpath handling. The exact Cloudflare routes remain commented in `wrangler.jsonc`. Do not enable broad wildcard patterns such as `lab.jawed.co.in/jawedjewellers*`.

The existing Lab root and `/kaushal*` route must remain unaffected. No Cloudflare deployment or route activation is authorised by this documentation update.

## Project boundaries

- Use fictional products, customers, branches, staff, prices and records only.
- Do not include real customer personal information.
- Do not copy third-party proprietary code, branding, photography or content.
- Do not activate paid services, live payments, WhatsApp messaging, billing/ERP/CRM integrations or production authentication without explicit approval.
- Do not deploy or alter Cloudflare routes without explicit owner approval and a verified rollback plan.
- Do not claim an integration, test, deployment or live URL is working without evidence.

## Development workflow

1. Research and document requirements.
2. Define architecture and acceptance criteria.
3. Implement a bounded change on a feature branch.
4. Run typecheck, lint, production build and relevant Playwright tests.
5. Review security, responsive behaviour and accessibility.
6. Update project documentation.
7. Commit and open a pull request.
8. Merge only after review and required CI checks.
9. Deploy only after explicit approval.
10. Verify the public result and rollback readiness.

## Key documentation

- `docs/PROJECT_MASTER_PLAN.md` — product vision and roadmap.
- `docs/IMPLEMENTATION_TRACKER.md` — phase status and evidence.
- `docs/DEPLOYMENT_RUNBOOK.md` — deployment safeguards and rollback.
- `docs/CARATCRAFT_CURRENT_STATUS.md` — current handover and outstanding work.
- `docs/REA_RESEARCH_REPORT.md` — research observations and evidence.
- `docs/TESTING_AND_QA.md` — test strategy and results.
- `docs/TECH_STACK.md` — stack evaluation and runtime constraints.
