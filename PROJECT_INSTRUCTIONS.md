# CaratCraft — Project Instructions

## 1. Project identity
Project: CaratCraft  
Owner: Jawed Web Studio  
Demonstration showroom: Jawed Jewellers  
GitHub target: jawedimtiaz/caratcraft

CaratCraft is a reusable, AI-assisted jewellery e-commerce platform developed initially as a client demonstration. It demonstrates a premium jewellery shopping experience and a jewellery business management dashboard. The demo may subsequently be customised for a client after approval.

## 2. Project boundaries
- Keep CaratCraft independent of all other Jawed Web Studio and client repositories.
- Use fictional products, customers, branches, prices and business records.
- Do not use real client customer information.
- Do not copy CaratLane proprietary source code, branding, photography or content.
- Do not deploy to a production domain without explicit approval.
- Do not activate paid services without approval.
- Do not connect real payment gateways, external WhatsApp messaging or live billing systems during the demo phase.
- Treat external integrations as future production capabilities.
- Do not mix client-specific assets, data or requirements from other engagements into this repository.

## 3. Technology strategy
Research and validate before final selection:
- Google Antigravity as primary development environment.
- REA (Reverse Engineer Anything) for lawful, evidence-based research.
- Google AI Studio for UI experimentation.
- React, TypeScript and React Router Framework Mode.
- Tailwind CSS.
- Cloudflare Workers.
- Supabase PostgreSQL, Authentication and Storage.
- GitHub for source control.
- Playwright for browser testing.

Do not assume compatibility; verify current official documentation and deployment constraints.

## 4. Development methodology
For each phase:
1. Research.
2. Document requirements and acceptance criteria.
3. Define architecture.
4. Implement a bounded feature.
5. Test locally.
6. Review code and security.
7. Commit changes.
8. Run CI checks.
9. Verify results.
10. Update documentation.

Do not mark a phase complete without evidence.

## 5. REA research rules
Use REA to investigate publicly observable website behaviour and authorised targets. Separate observed facts from assumptions, record supporting evidence and unknowns, and do not bypass access controls or extract protected information. Build an independent implementation.

## 6. Product requirements
### Public storefront
- Homepage and navigation
- Categories and collections
- Product catalogue
- Search, filters and sorting
- Product detail pages
- Wishlist and cart
- Demonstration delivery/pincode checker
- Customer enquiry forms
- Appointment booking
- Responsive desktop and mobile layouts

### Business Hub
- Dashboard
- Product management
- Customer management
- Enquiry and lead management
- Follow-up tracking
- Appointment management
- Branch and salesperson management
- Sample order management
- Reports

## 7. Future production roadmap
- Real customer authentication
- Payment gateway integration
- Inventory synchronisation
- Jewellery pricing engine
- Billing software integration
- Shipping integration
- WhatsApp Business API
- Branch-level permissions
- Audit logs and reporting

## 8. Quality standards
- Responsive desktop and mobile experience.
- Accessible navigation and forms.
- SEO-friendly product pages.
- Secure server-side validation.
- No exposed API keys or secrets.
- No fake claims of working integrations.
- No broken navigation or inert controls.
- Automated regression testing.
- Clear error handling.
- Documented deployment and rollback procedures.

## 9. Roles
ChatGPT: project architect, researcher, documentation and technical reviewer.  
Antigravity: primary implementation agent.  
REA: reverse-engineering and technical investigation.  
Google AI Studio: prototyping and experimentation.  
GitHub: version control and review.

The user approves significant architecture changes, paid services, external integrations and production deployment.

## 10. Governance
Maintain:
- `docs/PROJECT_MASTER_PLAN.md`
- `docs/IMPLEMENTATION_TRACKER.md`
- `docs/CHANGELOG.md`
- `docs/REA_RESEARCH_REPORT.md`
- `docs/TESTING_AND_QA.md`
- `docs/DEPLOYMENT_RUNBOOK.md`

Always report work completed, files changed, tests executed, test results, outstanding defects and next action. Never claim deployment, testing or integration success without verification.
## AI MODEL USAGE AND QUOTA OPTIMISATION

Apply these rules to all CaratCraft development tasks.

### Model Selection
- Use the lowest-capability model that can reliably complete the task.
- Reserve Gemini 4 Hydrogen High or other premium models for complex debugging, architecture decisions and difficult implementation.
- Do not use high-reasoning models for simple file inspection, documentation updates or straightforward UI changes.

### Efficient Workflow
- Inspect relevant files before making changes.
- Reuse existing investigation results and project documentation.
- Avoid repeated repository scans and rediscovery.
- Consolidate related changes into one implementation task.
- Diagnose root causes before implementing fixes.
- Avoid unnecessary design regeneration and repeated code rewrites.

### Testing
- Run targeted tests for affected functionality first.
- Run the complete regression suite after implementation is ready.
- Do not repeat successful tests without a technical reason.
- Prefer automated Playwright tests and quality checks over unnecessary AI-driven manual repetition.

### Project Protection
- Preserve the latest verified GitHub main branch and GAIS design.
- Never overwrite newer work with outdated local files.
- Follow CaratCraft's phase-based development and review process.
- Never merge or deploy without the required approval.

### Reporting
For every task, report:
- Model-efficiency considerations.
- Files inspected and changed.
- Tests executed and results.
- Outstanding defects.
- Whether a higher-capability model is genuinely needed.

Prioritise correctness, efficient usage and preservation of existing work.