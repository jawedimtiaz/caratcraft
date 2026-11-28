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

### 5.2 Local Execution Commands
- **Local Dev Server**: `npm.cmd run dev` (runs `react-router dev` with Hot Module Replacement and Cloudflare Vite plugin).
- **Local workerd Runtime Preview**: `npx.cmd wrangler dev --port 8787 --ip 127.0.0.1` (serves the built worker locally in exact Cloudflare edge environment).
- **Type Generation**: `npm.cmd run cf-typegen` (generates `worker-configuration.d.ts` matching bindings in `wrangler.jsonc`).
- **Static Asset Compilation**: `npm.cmd run build` (outputs client bundle to `build/client` and SSR bundle to `build/server`).

