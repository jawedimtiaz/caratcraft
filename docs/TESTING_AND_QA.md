# Testing & Quality Assurance Plan

This document establishes the verification protocols, test evidence, and quality gates for the CaratCraft project.

---

## 1. Phase 1 Verification Evidence Matrix

All items below were directly executed and verified during Phase 1:

| Check Category | Target | Method / Command | Verification Result | Status |
|---|---|---|---|---|
| **Node.js Runtime** | Host Node engine | `node -v` | `v26.13.1` (Win32 x64) | PASS |
| **Package Manager** | npm CLI | `npm.cmd -v` | `11.20.0` (PowerShell bypass via `.cmd`) | PASS |
| **SSL Certificate Fix** | Node root CA | `NODE_OPTIONS=--use-system-ca` | Resolves npm registry leaf signature errors | PASS |
| **Source Control** | Git CLI & working tree | `git --version`, `git status` | `git version 2.56.0.windows.2`, branch `main` | PASS |
| **GitHub Remote** | Target repo reachability | `git ls-remote origin` | Reachable at `jawedimtiaz/caratcraft.git` | PASS |
| **REA Installation** | `rea-agents` package | `rea --version` | `6.10.1` | PASS |
| **REA Stdio MCP Server**| Protocol & Tool Listing | `rea mcp doctor` | `healthy: true`, 263 tools, 6 prompts | PASS |
| **Antigravity MCP Reg.**| Global MCP config file | `rea doctor --client antigravity` | `C:\Users\user\.gemini\config\mcp_config.json` state `aligned` | PASS |
| **REA Skill Alignment**| Antigravity skills dir | Directory check & doctor | `~/.gemini/config/skills/reverse-engineer-anything` (v63, aligned) | PASS |
| **Safe REA Inspection**| SQLite database probe | `rea inspect-sqlite-database` | Evidence `ev_bc53d4f1d5bdae838ec7684abb9daaee4a7c5f98a8723502dbc8fd0ce2727b0a` | PASS |
| **Secret Safeguards** | Repo hygiene | `.gitignore` inspection | `.env`, `.env.*`, keys, backups, logs excluded | PASS |

---

## 2. Testing Framework Architecture (Future Phases)

### 2.1 Static Quality Checks
- **TypeScript Strict Mode**: Zero implicit `any`, strict null checks, and route type-safety generated via `react-router typegen`.
- **ESLint & Prettier**: Automated linting enforcing clean code, hook dependencies, and formatting standards.

### 2.2 End-to-End Browser Testing (Playwright)
Playwright will be configured in Phase 9 to validate critical user journeys:
1. **Catalog Navigation & Search**: Keyword search query -> autocomplete dropdown -> PLP results rendering.
2. **Faceted Filtering**: Toggling metal type (Yellow Gold / Platinum) and price range filters updates product cards without full-page reload.
3. **Product Customisation**: Changing gold purity (14K to 18K) on PDP recalculates price dynamically.
4. **Appointment Booking**: Submitting appointment form validates phone/city inputs, writes demo enquiry, and renders confirmation state.
5. **Business Hub Lead Management**: Staff user toggles lead status from "New" to "Contacted" and verifies optimistic UI update.

### 2.3 Cross-Browser & Viewport Coverage
- **Desktop**: Chromium, Firefox, WebKit at 1280x800 and 1920x1080.
- **Mobile Emulation**: Mobile Safari (iPhone 14 / iPhone 15 Pro) and Mobile Chrome (Pixel 7).

### 2.4 Accessibility & Performance Standards
- **WCAG 2.1 AA Compliance**: All form controls must have associated `<label>` elements; color contrast ratio >= 4.5:1; full keyboard navigation.
- **Lighthouse CI**: Automated audit enforcing scores >= 90 across Performance, Accessibility, Best Practices, and SEO.
