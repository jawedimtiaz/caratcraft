# Agent Operating Rules

- Read `PROJECT_INSTRUCTIONS.md` and relevant files under `docs/` before making changes.
- Work only in this repository.
- Do not modify unrelated projects or repositories.
- Do not introduce paid services, production deployment, real payment processing or live external integrations without explicit approval.
- Use fictional demo data only.
- Never commit secrets, tokens, private keys, credentials or `.env` files.
- Keep changes small, reviewable and testable.
- Run relevant lint, typecheck and tests before declaring a task complete.
- Update implementation tracking and changelog for meaningful changes.
- Distinguish verified observations from assumptions.
- Do not copy proprietary CaratLane assets, code, content or branding.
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
