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
- Simulated offline reload on the production preview rendered the homepage with the network disabled; cached JS and CSS assets were served by the active service worker.
- axe-core color-contrast checks passed on the public landing page and all 10 demo stakeholder roles after color corrections.
- Keyboard smoke check: the first Tab stop reaches the brand link and exposes a visible browser focus outline; active-location and role selectors have associated labels.
- Workspace modal keyboard checks: booking, unit, membership, invite, work-order, amenity reservation, community event, procurement and finance dialog flows opened; focus entered each dialog, Tab/Shift+Tab remained within it, Escape closed it, and focus returned to the invoking action. The Owner/Resident move-management view is a checklist section, not a modal dialog; its keyboard path is not covered by the modal focus-trap checks and remains unverified.
- Navigation customizer dialog: initial focus enters the dialog, Tab and Shift+Tab wrap within it, Escape closes it, and focus returns to the trigger.
- Recovered browser-test access in a fresh Vercel desktop sandbox and ran Playwright against the current `main` checkout.
- Landing-page keyboard traversal: first 18 Tab stops followed the visible header, navigation, demo and CTA controls in document order; all focused elements were visible and no JavaScript errors occurred.
- Organization-administrator workspace keyboard traversal: first 25 Tab stops reached the brand, navigation customizer and workspace navigation controls in sequence; no hidden/invisible focus targets or JavaScript errors were detected in this sample.
- axe-core WCAG 2.1 A/AA scan: zero violations on all 10 stakeholder role views in the tested desktop viewport.
- Responsive overflow recheck: no horizontal overflow at 360, 390, 430, 700, 768, 900, 1024, 1280 or 1440 CSS pixels.
- Resident move-management checklist: named group is present, all four checkboxes are exposed, and Tab/Shift+Tab move between native checkbox controls. No page JavaScript errors during these checks.
- Production preview PWA check: manifest returned HTTP 200 with Corporate Sharing metadata; service worker reached `activated` and controlled the page; no page JavaScript errors.

## Fixes made during acceptance
- `63c681ec1c683e338b9f2bd56d3813ca504480e2`: hide the demo role selector between 701px and 900px to prevent tablet topbar overflow.
- `14dd0deac73cedf816fc74aa13702cb98a30d4c6`: serve cached static assets directly from the application cache during offline reload.
- `d56bc6acddcc16350ca0038809ba95179cb3af8d` and `c20bb821f099e843a03f66b4d5e36459bbbaf2c4`: adjust muted text and status colors to meet WCAG AA contrast across the landing page and role workspaces.
- `d19c3150ad54d9e2b9e6da88fe120fabd75b4065` and `d4a6b135ad0d300f731712a4a6aae35250413468`: add built JavaScript and CSS entry assets to the service-worker install cache and correct the asset matching expression.
- `ce6c4cbd43e24517bdb254171ed080feb7764b5a`: add accessible names to the community-record search input and status filter.

## Open acceptance findings
1. **Full keyboard and screen-reader acceptance remains open.** The navigation customizer and nine workspace dialog workflows have verified initial focus, Tab/Shift+Tab containment, Escape dismissal and focus restoration. The move-management checklist now has a named group and a Playwright Tab/Shift+Tab smoke check across its native checkboxes. Landing-page and organization-admin workspace keyboard traversal samples passed, but exhaustive full-page keyboard paths, screen-reader announcements and assistive-technology checks remain outstanding. The community search and status filter now have explicit accessible names.
2. **PWA install prompt remains unverified.** Service-worker registration, manifest and offline reload were verified, but browser install prompt behavior was not available in this Linux headless session.
3. **Bundle optimisation improved.** The Vite build now splits React into cacheable runtime chunks: application entry 445.16 kB (98.53 kB gzip), React runtime 213.90 kB (66.40 kB gzip), React core 9.06 kB (3.42 kB gzip). No chunk exceeds the 500 kB warning threshold. This is vendor chunking, not route-level lazy loading.

## Latest CI verification — 1 January 2027
- GitHub Actions run #780 for recovery commit `9265515545eb545f56d80f16fbb9e0705f1b20b6`: passed (tests, typecheck and production build).
- GitHub Actions run #781 for accessibility commit `ce6c4cbd43e24517bdb254171ed080feb7764b5a`: passed.
- GitHub Actions runs #783–#789 passed for targeted maintenance, people, property, visitor/delivery, communications, documents and procurement accessibility updates.
- GitHub Actions run #790 for property finance search and status-filter accessible names: passed.
- GitHub Actions run #791 for this acceptance-report update: passed.
- GitHub Actions run #794 for the move-checklist accessibility grouping change: passed. The checklist is now exposed as a named group using its visible heading; individual checkboxes remain native labelled controls. This is a source/CI improvement, not a substitute for browser keyboard or screen-reader testing.
- Additional source audit covered Member Portal, Commercial Tenant Portal, Owner/Resident Portal, Vendor/Technician, Reception/Security and Visitor workspaces. All inspected input/select/textarea controls were associated with visible labels or had explicit accessible names; no further source changes were warranted in this pass.
- GitHub Actions run #796 for the stakeholder portal accessible-name audit: passed.
- Follow-up source audit: the Owner/Resident portal move-management checklist uses native checkbox controls inside associated labels. The move-management workflow remains browser-keyboard unverified; source inspection alone is not treated as an interaction test.
- Vendor/Technician quotation and job-update form controls are also associated with visible labels; the work-order selector is nested in its visible label.
- A source audit confirmed the inspected booking, notification, platform-audit, maintenance-form and people-invitation controls are already associated with visible labels or explicit accessible names; no redundant attributes were added.
- Browser-test access was recovered in a new Vercel desktop sandbox. The Playwright/axe-core and production-preview checks above were run against the current `main` checkout; they do not constitute screen-reader or full manual accessibility sign-off.

## Release decision
Browser acceptance is **in progress, not complete**. Do not claim full accessibility or offline acceptance, and do not begin backend integration until the open acceptance findings are closed or explicitly accepted by the product owner.
