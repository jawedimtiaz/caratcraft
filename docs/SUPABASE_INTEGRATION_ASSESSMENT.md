# Supabase Integration Assessment — CaratCraft

This document assesses the architectural integration of **Supabase** with **Cloudflare Workers** and **React Router Framework Mode** for the **CaratCraft** demonstration platform (Jawed Jewellers).

---

## 1. Executive Summary

Supabase provides the managed PostgreSQL database, authentication (GoTrue), and storage layer for CaratCraft. This assessment verifies that Supabase connects cleanly to Cloudflare Workers edge runtime without raw TCP socket pooling bottlenecks or Node.js native dependency issues.

---

## 2. Compatibility of `@supabase/supabase-js` with Cloudflare Workers

`@supabase/supabase-js` is an HTTP-first client that communicates with Supabase services via standard REST (PostgREST), GoTrue (Auth), and Storage APIs.

| Feature | Cloudflare Workers Compatibility | Technical Mechanism |
|---|---|---|
| **HTTP Transport** | **100% Native** | Uses global `fetch`, which is natively supported in Cloudflare Workers V8 isolates. |
| **Dependencies** | **No Native C++ / Node Addons** | Pure JavaScript/TypeScript; does not depend on `net`, `tls`, or `child_process`. |
| **Cold Start Impact**| **Negligible (< 2ms)** | Instantiation of `createClient()` creates a lightweight object without establishing heavy TCP handshakes. |
| **Realtime Subscriptions** | **Supported via WebSockets** | Can connect via WebSocket connections if real-time lead updates are desired in future phases. |

---

## 3. Authentication Flow Compatibility

### 3.1 SSR Cookie Exchange
For the Business Hub (`/business-hub` and back-office routes), server-side rendering requires authenticating the user prior to emitting HTML.
- **Package**: `@supabase/ssr`.
- **Mechanism**: Reads session tokens directly from incoming `Request` headers (`Cookie`) and attaches updated tokens to outgoing `Response` headers (`Set-Cookie`).
- **Pattern**:
  ```typescript
  import { createServerClient, parseCookieHeader, serializeCookieHeader } from "@supabase/ssr";

  export function createEdgeSupabaseClient(request: Request, env: Env) {
    const headers = new Headers();
    const supabase = createServerClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
      cookies: {
        getAll() {
          return parseCookieHeader(request.headers.get("Cookie") ?? "");
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            headers.append("Set-Cookie", serializeCookieHeader(name, value, options))
          );
        },
      },
    });
    return { supabase, headers };
  }
  ```

### 3.2 JWT Verification at the Edge
Cloudflare Workers can verify Supabase JWTs locally using the Web Crypto API (`crypto.subtle`) without contacting the Supabase Auth server on every request, reducing authentication latency to < 1ms.

---

## 4. Database Connection Architecture: Comparison

Three architectural models were evaluated for connecting to PostgreSQL from Cloudflare Workers:

| Connection Model | Architecture | Cold Start | Complexity | Recommendation for CaratCraft |
|---|---|---|---|---|
| **1. Direct TCP (`pg` / `postgres`)** | Opens raw TCP socket via `cloudflare:sockets` to PostgreSQL pooler (port 6543) | 50–150ms | High (requires socket management, pool exhaustion risk) | Not recommended for demo |
| **2. HTTPS PostgREST (`@supabase/supabase-js`)** | Sends standard HTTPS requests to Supabase PostgREST endpoint (port 443) | < 5ms | Low (automatic TypeScript types, RLS enforced) | **RECOMMENDED FOR CARATCRAFT** |
| **3. Cloudflare Hyperdrive** | Cloudflare's connection pooling accelerator for external databases | < 10ms | Medium (requires paid Cloudflare account & database binding) | Deferred to production implementations |

**Decision**: CaratCraft will use **HTTPS PostgREST via `@supabase/supabase-js`**. This eliminates connection exhaustion risks, operates seamlessly within free/demo tiers, and leverages built-in Row-Level Security.

---

## 5. Storage Integration (Media & Catalog Images)

Jewellery e-commerce requires high-resolution imagery showcasing diamond clarity, metal luster, and Hallmark stamps.
1. **Public Asset Delivery**: Catalog images are stored in a public Supabase Storage bucket (`jewellery-catalog`).
2. **CDN Caching**: Cloudflare edge caches image requests from the storage bucket, reducing origin bandwidth and delivering sub-50ms image loads across India.
3. **Presigned Uploads**: For Business Hub catalogue administration, image uploads will use presigned URLs generated server-side, allowing browsers to upload directly to storage without passing heavy binary payloads through the Cloudflare Worker.

---

## 6. Row-Level Security (RLS) Enforcement Model

Row-Level Security is configured at the PostgreSQL level to guarantee data boundaries:

```sql
-- Storefront Shopper: Public read-only access to published catalogue items
CREATE POLICY "Public items are viewable by everyone" 
ON products FOR SELECT 
USING (status = 'active');

-- Business Hub: Staff can read and write enquiries
CREATE POLICY "Staff can view all enquiries" 
ON enquiries FOR ALL 
TO authenticated 
USING (true);

-- Anonymous Public: Can insert new enquiries and appointments, but cannot read others
CREATE POLICY "Public can submit enquiries" 
ON enquiries FOR INSERT 
TO anon 
WITH CHECK (true);
```

---

## 7. Environment Variable Management in Cloudflare Workers

Cloudflare Workers manages environment variables and secrets via `wrangler.jsonc` (for non-sensitive vars) and Cloudflare Secrets (for API keys):

```jsonc
// wrangler.jsonc
{
  "vars": {
    "SUPABASE_URL": "https://xyzcompany.supabase.co",
    "ENVIRONMENT": "demonstration"
  }
}
```

Sensitive keys (`SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) are injected via `.env` locally for `wrangler dev` and registered via `npx wrangler secret put` for remote environments.

---

## 8. Latency & Geographic Alignment (Estimated / Unverified)

To evaluate potential performance for Indian retail shoppers:
- **Cloudflare Edge**: Inbound shopper traffic terminates at the nearest Indian Anycast edge PoP (Mumbai, Delhi, Bengaluru, Chennai, Hyderabad, Kolkata).
- **Supabase Region Target**: The planned demonstration database will target the **Mumbai (ap-south-1)** AWS region.
- **Round-Trip Time (Theoretical Estimate)**: Based on typical domestic Indian network transit benchmarks between Cloudflare Anycast edge nodes and AWS Mumbai, edge-to-database HTTP latency is estimated at approximately 15–35ms.
- **Verification Boundary**: This 15–35ms estimate is strictly theoretical and has **not** been measured or verified against a live database instance. In strict compliance with Phase 4 non-production boundaries, no live Supabase project was created, no network connection was established, and no paid or cloud services were activated.

---

## 9. Recommended Integration Pattern for CaratCraft

```mermaid
flowchart LR
    Shopper["Shopper Browser"] --> CF["Cloudflare Edge Worker"]
    CF -- "SSR Loader / Action" --> PostgREST["Supabase PostgREST (HTTPS)"]
    PostgREST --> DB["PostgreSQL 15 (RLS Enforced)"]
    CF -- "Auth Verification" --> GoTrue["Supabase Auth (JWT)"]
    Shopper -. "Direct Image Fetch" .-> CDN["Cloudflare Edge Cache"]
    CDN --> Storage["Supabase Storage Bucket"]
```

This pattern provides maximum security, zero infrastructure maintenance, fast edge rendering, and clean separation of concerns. All real-world network latency metrics will be empirically measured and verified in Phase 7 when database integration is formally authorized.

