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
