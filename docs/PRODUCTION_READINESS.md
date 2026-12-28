# Hirabah Application production readiness

The repository is currently a small Vite/React application. Confirm the intended product scope and jurisdiction-specific requirements before enabling data collection or public workflows.

## Release gates
- [ ] CI dependency install, TypeScript checks and production build pass.
- [ ] Product owner, user roles, acceptance criteria and supported regions are documented.
- [ ] Authentication and server-side authorization are implemented before private or administrative data is stored.
- [ ] Forms and API inputs are validated; errors do not expose stack traces or secrets.
- [ ] Secrets are server-side only; no private key appears in browser assets.
- [ ] Privacy, consent, retention, export and deletion requirements are documented.
- [ ] Mobile layout, accessibility, SEO metadata and broken links are tested.
- [ ] Health checks, logs, backup and rollback procedures are documented.
- [ ] Staging smoke tests pass and the owner approves production release.

Do not claim a feature is live until it is connected and verified.