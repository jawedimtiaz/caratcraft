# CaratCraft — Jawed Jewellers Demonstration Platform

CaratCraft is an AI-assisted jewellery e-commerce demonstration platform developed by **Jawed Web Studio**. It showcases a premium consumer shopping experience branded as **Jawed Jewellers** alongside an integrated **Business Hub** for showroom operations and lead management.

## 1. Project Overview

| Attribute | Details |
|---|---|
| **Project Name** | CaratCraft |
| **Owner** | Jawed Web Studio |
| **Showroom Brand** | Jawed Jewellers (fictional demonstration brand) |
| **Target Repository** | `jawedimtiaz/caratcraft` |
| **Current Status** | Phase 1 Foundation Verified |
| **Primary Architecture** | React Router Framework Mode (v7) + Cloudflare Workers + Supabase |

CaratCraft is designed as a reusable demonstration asset for client acquisition. It enables prospective jewellery retail clients to experience modern digital discovery, appointment booking, customisation, and back-office management.

---

## 2. Strict Project Boundaries & Restrictions

- **Fictional Data Only**: All products, customer profiles, branch locations, prices, and orders are synthetic demo records.
- **No Live Financial Transactions**: No real payment gateway, banking API, or live gold-rate-linked fiscal transactions are activated.
- **No Live Communications**: Real WhatsApp Business API and live SMS services are disabled; interactions are simulated within the UI.
- **No Production Deployments**: Deployments are restricted to designated demo/staging environments.
- **Intellectual Property Protection**: No proprietary code, branding, imagery, or assets from third-party jewellery brands (such as CaratLane) are used.
- **Independent Repository**: CaratCraft is kept strictly isolated from other client engagements and repositories.

---

## 3. Technology Stack Summary

The technology stack has been investigated and validated during Phase 1:

- **Frontend & Full-Stack Routing**: [React Router Framework Mode (v7)](https://reactrouter.com) running on Vite with TypeScript in strict mode.
- **Styling & Design System**: [Tailwind CSS](https://tailwindcss.com) providing responsive, mobile-first styling tailored for high-end luxury retail.
- **Edge Runtime & Deployment**: [Cloudflare Workers](https://workers.cloudflare.com) via `@react-router/cloudflare` and `@cloudflare/vite-plugin`.
- **Database & Backend Services**: [Supabase PostgreSQL](https://supabase.com) (HTTP/PostgREST queries, connection pooling, Row Level Security).
- **Authentication**: Supabase Auth (stateless token / SSR cookie session management for staff dashboard).
- **Object Storage**: Supabase Storage / Cloudflare R2 for demo jewellery imagery.
- **End-to-End Testing**: [Playwright](https://playwright.dev) for cross-browser, responsive desktop/mobile regression testing.
- **Research & Inspection**: [REA (Reverse Engineer Anything)](https://github.com/morluto/rea) for evidence-based technical reference investigation.

---

## 4. Repository Structure

```text
caratcraft/
├── .gitignore                    # Secrets, logs, node_modules, and build ignore rules
├── AGENTS.md                     # Agent operating rules, governance and boundaries
├── CHANGELOG.md                  # Milestone and task modification tracking
├── PHASE1_ANTIGRAVITY_PROMPT.md  # Phase 1 operational prompt and criteria
├── PROJECT_INSTRUCTIONS.md       # Master project instructions and rules
├── README.md                     # This file
├── docs/
│   ├── DATABASE_SCHEMA.md        # Relational entity definitions, constraints and RLS
│   ├── DEPLOYMENT_RUNBOOK.md     # Cloudflare deployment, demo safeguards and reset
│   ├── FEATURE_REQUIREMENTS.md   # Storefront and Business Hub feature breakdown
│   ├── IMPLEMENTATION_TRACKER.md # Phase-by-phase task completion tracking
│   ├── PROJECT_MASTER_PLAN.md    # 12-phase project roadmap and delivery strategy
│   ├── REA_RESEARCH_REPORT.md    # REA setup evidence, MCP integration & research plan
│   ├── TECH_STACK.md             # Stack compatibility, runtime nuances and risks
│   └── TESTING_AND_QA.md         # Environment verification, test protocols and QA
```

---

## 5. Environment & Tooling Verification

During Phase 1, the local environment was validated:
- **Node.js**: `v26.13.1` (requires `--use-system-ca` for Windows corporate/local SSL proxy resolution).
- **npm**: `11.20.0` (executed via `npm.cmd` to satisfy Windows PowerShell execution policy).
- **Git**: `2.56.0.windows.2` on branch `main` with remote `origin` pointing to `https://github.com/jawedimtiaz/caratcraft.git`.
- **REA CLI & MCP**: `rea-agents@6.10.1` installed and registered in `~/.gemini/config/mcp_config.json` with 263 tools and 6 prompts confirmed via `rea mcp doctor`.
- **REA Skill**: Installed and verified at `~/.gemini/config/skills/reverse-engineer-anything`.

---

## 6. Development Workflow

CaratCraft follows a strict phase-gated methodology:
1. **Research & Requirements**: Public reference observation and technical analysis.
2. **Architecture & Design**: Bounded feature design and data modeling.
3. **Implementation**: Test-driven component and route implementation.
4. **Verification**: Automated smoke, lint, typecheck, and Playwright verification.
5. **Documentation**: Updating implementation tracker and changelog before requesting phase sign-off.
