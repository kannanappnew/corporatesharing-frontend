# Main Branch Browser Acceptance — 1 January 2027

## Baseline
- Repository: `kannanappnew/corporatesharing-frontend`
- Branch: `main`
- Browser test source: local production build of the checked-out main branch in a Vercel desktop sandbox.
- No production deployment was performed.

## Passed checks
- Desktop landing page loaded at 1280px with no browser JavaScript errors.
- Demo entry CTA opened the organization workspace.
- All 10 demo stakeholder roles could be selected and rendered their expected workspace heading and navigation:
  organization administrator, platform administrator, property manager, reception/security, finance administrator, workspace member, property owner, resident/tenant, vendor/technician and commercial tenant.
- No horizontal overflow at 360, 390, 430, 700, 768, 900, 1024, 1280 or 1440 CSS pixels after the tablet header correction.
- No browser JavaScript errors during landing and role-switch checks.
- PWA manifest returned HTTP 200 and valid Corporate Sharing metadata.
- Production service worker registered and became the active controller.
- Unit/domain tests: 52 passed.
- TypeScript typecheck: passed.
- Production build: passed.

## Fixes made during acceptance
- `63c681ec1c683e338b9f2bd56d3813ca504480e2`: hide the demo role selector between 701px and 900px to prevent tablet topbar overflow.
- `d19c3150ad54d9e2b9e6da88fe120fabd75b4065` and `d4a6b135ad0d300f731712a4a6aae35250413468`: add built JavaScript and CSS entry assets to the service-worker install cache and correct the asset matching expression.

## Open acceptance findings
1. **Offline reload is not accepted.** The service worker registers and caches the app shell plus hashed JS/CSS entry assets, but a simulated offline reload still produced an empty React root. Investigate service-worker fetch interception/controller behavior and repeat the offline test until the rendered workspace is available offline.
2. **Color contrast needs remediation.** axe-core reported serious `color-contrast` violations: 56 nodes on the public landing page and 34 nodes in the organization demo workspace. Inspect muted labels, eyebrow text, navigation group labels and related small text; correct foreground/background pairs to WCAG AA contrast and rerun axe across representative roles.
3. **Keyboard and screen-reader acceptance remains open.** The automated pass has not yet completed focus order, dialog semantics, keyboard-only workflows or screen-reader checks.
4. **PWA install prompt remains unverified.** Service-worker registration and manifest were verified, but browser install prompt behavior was not available in this Linux headless session.
5. **Bundle size warning remains.** Main JS chunk is approximately 668 kB uncompressed; consider route-level code splitting.

## Release decision
Browser acceptance is **in progress, not complete**. Do not claim full accessibility or offline acceptance, and do not begin backend integration until the open acceptance findings are closed or explicitly accepted by the product owner.
