# Corporate Sharing UI completion and acceptance

## Scope and release boundary

This branch completes the UI prototype acceptance increment. All records remain illustrative and local to the browser session. This work does not claim production authentication, API persistence, payment processing, messaging, or backend readiness. The existing .NET 10/PostgreSQL foundation remains outside this UI acceptance gate.

## Completion sequence

### 1. Super Admin and Organization Admin
- [x] Platform administrator role and platform navigation.
- [x] Organization administrator role and organization navigation.
- [x] Organization settings, module configuration, role access, location configuration and legal entity/portfolio workspaces.
- [x] Property hierarchy, availability/resource controls, pricing/policy controls, payments/invoicing and accounting ledger screens.
- [ ] Verify every control in both roles through browser interaction and responsive viewports.

### 2. Property, residential and commercial workflows
- [x] Property portfolio and property/unit workspace entry points.
- [x] Property hierarchy and occupancy navigation.
- [x] Resident/tenant role and community workflows.
- [x] Dedicated owner self-service portal with portfolio occupancy, owner financial summary and local maintenance approval/review actions.
- [x] Dedicated resident self-service portal with dues summary, service request creation, visitor pre-registration, amenity requests and move checklist.
- [ ] Complete detailed commercial lease, rent, CAM, deposit and renewal interaction coverage.
- [ ] Verify residential move-in/out, dues, visitor and amenity workflows end to end.

### 3. Coworking, facilities and stakeholder portals
- [x] Coworking bookings, calendar, memberships, resource availability and pricing.
- [x] Maintenance, procurement, documents, visitors, communications and community workspaces.
- [x] Organization, property, reception/security, finance, member, owner, resident/tenant and vendor/technician role shells.
- [x] Reusable operational register for secondary modules, including search, status filtering, record creation and status progression.
- [ ] Validate every specialist workspace and role-specific permission visibility in browser testing.

### 4. Consolidated finance and reporting
- [x] Payment/invoicing, accounting ledger, property finance and finance workspaces.
- [x] Double-entry journal validation, trial balance, income statement and balance-sheet calculations in demo accounting services.
- [x] Duplicate posting and closed-period protections in the local demo flow.
- [x] Reports workspace entry and operational register.
- [ ] Complete UI-level reconciliation and report export acceptance across all finance modules.

### 5. Navigation, forms, dialogs and feedback
- [x] Role-aware navigation, location selection, module visibility and navigation ordering controls.
- [x] Functional operational record dialog with required-field validation.
- [x] Search, filters, status progression, empty states and action notices in the shared operational workspace.
- [x] Duplicate module identifier removed; automated registry and stakeholder navigation tests added.
- [ ] Browser audit all remaining buttons, links, forms, modal dismissal and keyboard focus.

### 6. Responsive testing
- [x] Responsive CSS rules added for the shared operational workspace and mobile table overflow.
- [ ] Desktop acceptance at 1440px and 1280px.
- [ ] Tablet acceptance at 1024px and 768px.
- [ ] Mobile acceptance at 430px, 390px and 360px, including sidebar, dialogs, tables and action buttons.

### 7. Automated acceptance
- [x] CI workflow runs accounting/navigation tests, TypeScript typecheck and production build.
- [x] Navigation registry tests cover duplicate IDs, duplicate labels, registered role items, unique role navigation and preview fallback.
- [ ] Confirm GitHub Actions succeeds on this branch.
- [ ] Complete browser-based visual and interaction acceptance before declaring UI sign-off.

## Acceptance commands

```bash
npm install
npm test
npm run typecheck
npm run build
```

## Known boundaries

- Demo state is in-memory and resets on refresh.
- Demo roles are a UI preview selector, not real authorization.
- Backend API integration, persistent database storage, production identity, real payments, external notifications, RLS and production security require a separate backend/staging acceptance gate.
- No production deployment is included in this branch.


## 8. Owner and resident portal increment — 1 January 2027

- Added a dedicated owner portal view for portfolio occupancy, property performance, illustrative owner statement summary and local maintenance approval/review actions.
- Added a dedicated resident portal view for unit/dues summary, service request creation and tracking, visitor pre-registration, amenity reservation requests and move-in/out checklist.
- Added a central owner/resident route resolver and regression tests to ensure these routes are dispatched only for the intended stakeholder roles.
- Added responsive portal styles for summary grids, forms, approval actions and checklists.
- All new actions remain local demo interactions. No payment, access pass, vendor dispatch, property-manager notification or booking availability check is connected.
- CI for the new head is pending; this increment is not yet certified by the configured test/typecheck/build workflow.


## 9. Reception and security portal increment — 1 January 2027

- Added a dedicated front desk workspace for visitor check-in/check-out, visitor search and access history.
- Added a delivery register with carrier/recipient details and local collection status.
- Added a reception help-request queue with priority and status progression.
- Added route resolver and regression tests so reception-only workflows are dispatched only for the reception/security role.
- Responsive styles cover compact forms, register tables and status controls.
- These are local demo records only. Identity verification, host approvals, visitor QR passes, access hardware, delivery notifications and connected helpdesk dispatch are not integrated.
- CI for this increment is pending.


### Route acceptance correction

- Promoted owner, resident and reception overview dispatch ahead of the generic overview branch so each stakeholder lands on their dedicated self-service workspace from the role switcher.
- Added this correction after reviewing the conditional route precedence; the latest head must pass CI before it is considered verified.


## 10. Property lifecycle increment — 1 January 2027

- Added a dedicated lifecycle workspace for move-in and move-out coordination, lease renewal review, deposit return review and property inspections.
- Added a searchable/filterable lifecycle register with record creation and status progression.
- Added focused review details: move condition/key checklist, lease renewal checkpoints, deposit-return amount review and inspection notes.
- Added role-gated route dispatch for organization administrators, property managers, residents and commercial tenants, with regression coverage for unrelated roles.
- Added responsive layout and compact mobile filters for lifecycle registers and review forms.
- All actions remain local demo state. No lease execution, e-signature, legal notice, payment, deposit transfer, identity verification, inspection certification or owner notification is connected.
- CI must pass on the latest branch head; browser interaction and responsive acceptance remain outstanding.


## 11. Commercial tenancy workflow increment — 1 January 2027

- Extended the commercial tenant lease view with a local renewal-interest action and a separate request-for-notice-discussion action. Neither is a legal notice or a lease amendment.
- Added tenant charge-query submission with a required explanation and local query status.
- Added a transparent illustrative CAM category breakdown to the tenant statement view.
- Added responsive styling for lease actions, charge queries and CAM breakdown.
- All interactions remain local demo state. No landlord/manager notification, legal notice, payment, invoice, dispute resolution, CAM reconciliation or document execution is connected.
- CI must pass on the latest head; browser-based workflow acceptance remains outstanding.


## 12. Tenant CAM allocation preview — 1 January 2027

- Added a tenant-level CAM allocation preview to the property finance workspace.
- Supports switching the illustrative allocation basis between carpet area and equal unit share.
- Shows the posted CAM expense pool, calculated allocation preview and rounding variance alongside sample tenant/unit allocations.
- Added responsive styling for the allocation selector, summary and allocation table.
- The preview uses synthetic tenant areas and only demo-ledger expense entries. It does not create tenant charges, issue invoices, approve a reconciliation or collect payments.
- CI must pass on the latest branch head; browser acceptance remains outstanding.


## 13. Owner statement reconciliation preview — 1 January 2027

- Added a property selector to the owner statement preview and derived income/expense totals from tagged property demo journals.
- Added a journal register with per-journal debit/credit balance checks and aggregate debit, credit and variance summaries.
- Made the statement period limitation explicit: the current demo journal shape has no transaction dates, so the view is ledger-to-date rather than a date-filtered monthly statement.
- Kept the 8% management fee visibly labelled as an illustrative assumption; it is not a contract setting.
- Added responsive styling for the statement property selector, reconciliation summaries and journal register.
- Reconciliation validates arithmetic balance only for included demo journals. It does not establish bank reconciliation, completeness, source-document validity, owner entitlement or payout readiness. No owner remittance is initiated.
- CI must pass on the latest branch head; browser-based acceptance remains outstanding.


## 14. Owner statement export and review — 1 January 2027

- Added CSV export for the selected property's owner statement summary and tagged demo journal register.
- CSV values are quoted and formula-leading text is neutralized to reduce spreadsheet formula injection risk.
- Added a local review state. Review is enabled only when at least one tagged journal exists and aggregate debit/credit variance is within the configured tolerance.
- The review state is browser-session UI state only; it is not an approval record, audit event or remittance authorization.
- Added responsive action styling and preserved the explicit ledger-to-date limitation because demo journal entries do not include transaction dates.
- No real owner statement, statutory report, payment or remittance is generated.
- CI must pass on the latest branch head; browser acceptance remains outstanding.


## 15. Reporting catalogue accuracy and export safety — 1 January 2027

- Removed the reporting-period selector because the current catalogue has no date-filtered report datasets; this prevents the UI from implying that selecting a period changes report results.
- Renamed catalogue entries from “Ready to run” to “Defined” and clarified that report selection opens a catalogue specification only.
- Added a clear live-dataset connection status and updated catalogue copy to distinguish report definitions from operational report execution.
- Hardened catalogue CSV export with UTF-8 BOM, quoted values, formula-leading text neutralization and explicit DOM cleanup.
- Live tenant-scoped metrics, date-range queries, drill-down, scheduled delivery and report-result exports remain backend-dependent and are not implemented in this UI-only phase.
- Browser acceptance remains outstanding.


## 16. Member billing and membership portal routes — 1 January 2027

- Added a dedicated member invoice register with illustrative due/paid records, amounts and contextual notices. It does not create invoices, issue receipts or process payments.
- Added a separate membership summary view showing a sample Flex plan, illustrative monthly fee and renewal-review date. Plan changes remain notice-only.
- Added an explicit member-only route resolver for My bookings, Find a space, Membership and Invoices; the member Overview continues to use the stakeholder dashboard.
- Added regression tests proving member routes are dispatched to the member portal and invoice navigation is not exposed through this dispatch to unrelated roles.
- All data is synthetic and local to the prototype; no billing, recurring payment, contract, GST invoice or backend persistence is connected.
- Browser interaction and responsive acceptance remain outstanding.


## 17. Member route precedence correction — 1 January 2027

- Moved the member-only route dispatch ahead of generic People and Finance workspace matching.
- Corrects the route collision where the labels “Membership” and “Invoices” could be captured by generic workspaces before the dedicated member portal was reached.
- The member-only route resolver still gates these destinations to the member role; unrelated stakeholder roles continue to use their appropriate workspaces.
- This is a dispatch correction only; member billing and membership records remain illustrative local demo data with no payment, invoice issuance, receipt generation or persistence.
- CI and browser-based interaction acceptance must be checked on the latest branch head.


## 18. Vendor portal site access and document routing — 1 January 2027

- Routed vendor-only Overview, Assigned jobs, SLA calendar, Site access, Quotations, Work history and Documents destinations to the dedicated service-partner workspace.
- Added a sample site-access instruction view tied to illustrative work orders. It is not an approved entry pass and does not perform identity verification, host approval, QR credential issuance, guard notification or hardware access control.
- Added a vendor document register preview for agreement, insurance and safety-induction metadata. No files are stored, verified or approved; upload, expiry monitoring and compliance validation remain backend-dependent.
- Added role-scoped route resolver and regression coverage to prevent unrelated stakeholders from receiving the vendor-only dispatch.
- Browser acceptance and CI verification remain required on the final branch head.

## 19. Commercial tenant route-precedence correction — 1 January 2027

- Added an explicit commercial-tenant route resolver for lease and documents, rent and charges, CAM and service charges, payments and dues, and service requests.
- Corrected dispatch precedence so the general property lifecycle resolver no longer intercepts the commercial tenant's dedicated `Lease & documents` route.
- Added regression coverage for all commercial-tenant portal routes and role isolation, and updated lifecycle route expectations.
- This is a routing correctness fix; it does not connect lease execution, billing, CAM reconciliation, payments or external service workflows.
- Follow-up route audit also keeps resident "Move management" in the resident self-service portal instead of allowing the broader property lifecycle workspace to intercept it. A regression test protects this precedence.
- Vendor "Overview" is now dispatched to the dedicated technician workspace before the generic overview dashboard branch.
## 20. Public marketing pricing and demo enquiry — 1 January 2027

- Added a pricing/plan overview with Essential, Portfolio and Enterprise positioning and clear feature summaries. No prices or commercial entitlements are invented; final pricing is discovery-led and the section is explicitly illustrative.
- Added a responsive contact/demo enquiry form with required name and email validation, organization, interest area and free-text needs.
- Added a local confirmation state that explicitly states no information is transmitted or retained and no email/CRM notification is sent.
- Added direct navigation to Platform, Industries, Our approach, Plans and Contact on desktop, with footer links and mobile-responsive layout.
- No CRM, email provider, backend persistence or production lead capture is connected.


## 21. Platform subscription lifecycle preview — 1 January 2027

- Expanded the platform subscription workspace with explicit Trial, Active, Past due, Suspended and Cancelled lifecycle states.
- Added per-organization subscription status controls alongside plan selection and renewal/review metadata.
- Status changes are local demo-memory updates only. They do not enforce tenant access, trigger dunning, create invoices, collect payments, change feature entitlements or notify an organization.
- Existing organization onboarding and suspension/reactivation controls remain local prototype actions.
- Automated CI and browser interaction acceptance remain required on the latest branch head.


## 22. Platform plan entitlement matrix preview — 1 January 2027

- Added an illustrative plan-to-capability matrix for portfolio, finance, maintenance, analytics, governance and external integrations.
- Added an organization selector and tenant-level entitlement override preview with inherited-plan values and local custom overrides.
- Extracted plan-entitlement resolution into a small typed demo model and added automated tests for plan inclusion, inherited values and tenant override precedence.
- Override state is in-memory only. It does not change tenant authorization, module visibility, API permissions, billing or contractual plan entitlements.
- The plan catalogue and pricing remain illustrative and require commercial approval before use as an offer.
- CI and browser interaction/accessibility acceptance remain outstanding on the latest head.



## 23. Support escalation management preview — 1 January 2027

- Expanded the platform support queue with Normal, High and Critical priorities; L1/L2/L3 escalation levels; named response-target labels; assignment; and Open, In progress, Waiting on customer, Escalated and Resolved states.
- Added queue filters for priority, escalation and unassigned cases, plus a selected-case workspace for status/level updates and internal notes.
- Extracted escalation progression and queue filtering into typed helpers with automated tests.
- Response targets are illustrative labels, not calculated SLA timers. Internal notes and case changes remain local demo memory; no customer communication, notification, external ticket sync, SLA breach monitoring or durable audit trail is connected.
- CI, browser interaction, responsive and accessibility acceptance remain outstanding on the latest branch head.



## 24. Platform security and governance administration preview — 1 January 2027

- Added a platform security and governance workspace to the platform administrator navigation.
- Added a privileged-access review register with Pending, Confirmed and Revoke recommended decisions.
- Added a security incident register with severity and Open, Investigating, Contained and Closed progression. Incident closure is blocked in the demo until all listed evidence items are marked Reviewed.
- Added a compliance evidence metadata register with Missing, Requested, Collected and Reviewed states.
- Added security policy configuration previews for multi-factor authentication posture, session timeout, dual approval for sensitive changes and bulk-export review.
- Extracted incident progression, evidence closure guard and access-review action rules into typed helpers with automated tests.
- All identities, incidents and evidence are synthetic. Policy controls do not enforce authentication, session expiry, approvals, data export restrictions, access revocation or security monitoring. No evidence files, forensic artefacts, immutable audit events, legal attestations or regulatory certifications are created.
- Latest CI must pass; browser interaction, responsive, keyboard and accessibility acceptance remain outstanding.


## 25. Platform audit and compliance readiness centre — 1 January 2027

- Replaced the static audit-log sample table with a searchable activity register and combined tenant/category filters.
- Added typed audit event metadata for actor, tenant, event, resource, result and category.
- Added a compliance planning register mapping sample control expectations to ISO 27001, SOC 2 and GDPR reference frameworks, with evidence-owner, due-date and remediation status metadata.
- Added open/overdue finding summaries and local status progression for remediation planning.
- Added regression tests for combined audit filtering, open finding counts and overdue detection.
- All records are synthetic planning examples. No production audit events, immutable logs, evidence files, legal interpretations, compliance attestations, external assessments or certifications are created. Framework mapping is not a claim of compliance.
- CI and browser/responsive/accessibility acceptance remain outstanding on the latest head.


## 26. CI typecheck correction — 1 January 2027

- Corrected the plan entitlement matrix to use the shared typed `getPlanEntitlement()` resolver instead of directly calling `Array.includes()` against a narrowly inferred literal tuple.
- The correction addresses the TypeScript error reported by the previous CI run in `PlatformAdminWorkspace.tsx`.
- The previous run's automated suite passed 52/52 tests; typecheck failed and production build was skipped.
- The corrected commit is `959fc6410ad12ce93e4c1b9ee7d8f085f6b881c5`. A successful CI run for that commit has not yet been observed; do not treat typecheck or production build as passed until GitHub Actions confirms them.
- Browser, responsive, keyboard and assistive-technology acceptance remain outstanding. PR #2 remains draft and unmerged.


## 27. Latest CI verification — 1 January 2027

- GitHub Actions completed successfully for the current source head `73c0a3a5aa58e9f98e828dc3748db0219ae3c87c` on both push run #746 and pull-request run #747.
- Both runs completed the dependency-install, unit/domain-test, TypeScript typecheck and production-build steps successfully.
- Run #746: https://github.com/kannanappnew/corporatesharing-frontend/actions/runs/53141286601
- Run #747: https://github.com/kannanappnew/corporatesharing-frontend/actions/runs/53141292492
- This supersedes the earlier pending-CI notes in sections 8–26 for the current head.
- Browser visual and interaction acceptance is still not complete. The repository has no Playwright/Cypress browser suite in its current package scripts, and no live preview URL or browser automation session has been supplied. Desktop/tablet/mobile, keyboard, screen-reader and PWA acceptance must not be marked passed based on CI alone.
- PR #2 remains draft and unmerged pending browser acceptance.
