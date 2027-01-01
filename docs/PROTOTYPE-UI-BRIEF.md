# Corporate Sharing — UI Prototype Brief

**Status:** Active until the UI prototype is formally accepted and the API integration phase is approved.
**Repository:** https://github.com/kannanappnew/corporatesharing-frontend
**Scope:** Frontend prototype only. Do not implement backend services, real payment processing, live messaging, or production authentication in this phase.

## Product direction

Build an international-quality, premium, modern, accessible and easy-to-use frontend for Corporate Sharing: a white-label, multi-tenant Property, Workspace and Facility Management SaaS platform. The prototype is for investor demonstrations and product validation. It must show the breadth of the platform without presenting simulated operations as real transactions.

The experience must work for:
- SaaS platform administrators.
- Organization and portfolio administrators.
- Property and facility managers.
- Owners and residents.
- Commercial tenants.
- Coworking members and customers.
- Reception and security personnel.
- Staff, technicians, vendors and contractors.
- Accountants and finance approvers.

Industry previews:
- Residential apartments and associations.
- Gated communities.
- Commercial complexes and offices.
- Shopping malls.
- Coworking and flexible workspaces.
- Business parks and mixed-use portfolios.

## Confirmed reference customer

One centrally managed coworking company with two locations:
- Location 01: exactly 6 coworking seats and 1 conference room.
- Location 02: exactly 6 coworking seats, 1 conference room and the only additional rentable space.
- Currency INR (₹), configurable GST, online and offline payment flows represented as demos.
- Full double-entry accounting scope.
- Booking durations: 1 hour, 2 hours, half day, full day, multiple days, weeks and months.
- Monthly memberships: Flex and Dedicated.
- Admin availability blocks by resource and by hours, days, weeks or months.
- Online and offline bookings share the same availability rules.

## Prototype experience goals

1. A premium public website and product marketing surface.
2. A convincing investor/demo entry point with clearly labelled demo mode.
3. A coherent product shell with navigation that changes by role and enabled industry.
4. Believable dashboards with realistic sample data, tables, charts, calendars and workflows.
5. Useful empty, loading, validation, confirmation and error states.
6. Responsive layouts for phone, tablet and desktop.
7. PWA installability, app manifest, icons, offline fallback and sensible caching.
8. Accessibility: keyboard operation, visible focus, semantic landmarks, labels, contrast and reduced-motion support.
9. Every primary navigation item and prominent action must work in the prototype. No dead buttons.
10. Consistent visual system; avoid generic template layouts, overused gradients and decoration without purpose.

## Suggested design language

Design read: international B2B SaaS for property operators and community stakeholders, with an editorial, architectural and premium enterprise feel. Use a restrained deep-ink / mineral / cobalt accent palette with a strong neutral canvas. Keep data-dense operational pages calm and scannable; public marketing pages can be more expressive. Use clear typography, considered whitespace, purposeful asymmetry and restrained motion. Provide light and dark themes if practical, with contrast checked in both.

## UI areas to prototype

### Public / marketing
- Home, product overview, industries, features, pricing, contact/demo enquiry.
- Property/workspace discovery and service enquiry.
- Clear sign-in/demo entry points.
- Responsive navigation and footer.

### Platform Super Admin
- Platform overview, tenants, subscriptions, plans and entitlements, platform billing, usage, support, integrations, audit.
- Tenant creation/onboarding and organization/industry selection.

### Organization Admin
- Organization overview, portfolios, properties, legal entities, users/roles, branding, enabled modules and settings.

### Property Management
- Portfolio and property dashboards.
- Buildings, towers, floors, units and occupancy.
- Owners, residents, tenants and household records.
- Property documents and announcements.

### Coworking
- Locations, seats, rooms and additional rentable space.
- Search availability, duration selection, booking flow and booking list.
- Calendar with resource-level blocks.
- Flex and dedicated membership examples.
- Online/offline booking examples and payment statuses.

### Residential and community
- Owner/resident directory, unit view, maintenance bills, payments, complaints, visitor approvals, facility bookings, announcements and community documents.

### Commercial / mall
- Shops/offices, tenant directory, leases, rent schedule, deposits, CAM charges, renewals and vacancy.

### Facilities and assets
- Asset register, asset details, QR/barcode presentation, assignments, transfers, warranty, depreciation summary.
- Maintenance requests, work orders, preventive schedules, vendor assignment and service history.
- Procurement, suppliers, purchase orders and inventory overview.

### Finance
- Finance overview, chart of accounts, ledger, journals, receivables, payables, invoices, expenses, bank reconciliation, tax/GST summaries and financial statements.
- Use internally consistent sample figures. Clearly mark all accounting data as illustrative. Do not imply GST rates or tax treatment are legally confirmed.

### Stakeholder portals
- Owner/resident.
- Commercial tenant.
- Coworking member.
- Property manager/staff.
- Vendor.
- Security/reception.
- Accountant.

## Demo data boundary — mandatory

All investor demo content must come from one isolated frontend data source:
- `src/demo/` contains fixtures, demo scenarios, scenario selectors and seed data.
- `src/data/` or `src/services/` contains stable interfaces and provider selection.
- UI components must not import demo fixtures directly.
- Screens consume typed provider interfaces/hooks only.
- Demo mode is explicitly enabled by configuration and visibly labelled.
- Demo mutations are local-only and resettable; do not persist simulated financial or booking actions as real data.
- Keep sample records, demo credentials and scenario content separate from production configuration.
- Add a single documented switch to replace the demo provider with API providers.
- Do not use demo data in authorization or security decisions.
- Never include real personal data, actual customer records, real bank details or working payment credentials.

Suggested provider shape:
- `IPropertyProvider`
- `IBookingProvider`
- `IFinanceProvider`
- `IAssetProvider`
- `IMaintenanceProvider`
- `ICustomerProvider`
- `IPlatformProvider`

Provider implementations:
- `Demo*Provider`: prototype fixtures and local interactions.
- `Api*Provider`: future implementation against backend contracts.
- A composition/configuration root chooses one provider set. Avoid conditional demo logic throughout components.

When APIs are introduced:
1. Define backend contracts and typed DTO mapping.
2. Implement API providers.
3. Switch provider composition.
4. Remove demo provider and fixtures as a separate cleanup step after acceptance.
5. Confirm no component imports from `src/demo` and run a repository search to prove it.

## PWA requirements

- Web app manifest with name, short name, theme/background colours, start URL and icons.
- Installable on supported browsers.
- Service worker with safe asset caching and versioning.
- Offline fallback for navigation.
- Do not cache sensitive authenticated responses or financial data in shared caches.
- Clear update-available experience.
- Install prompt when supported, with graceful fallback.
- Test installability, offline shell, update lifecycle and cache invalidation.

## Engineering guardrails

- Keep components focused; split components before they become hard to review (target under ~200 lines for ordinary UI components where practical).
- Feature-based folders and shared design primitives.
- Reuse existing project conventions and dependencies; inspect package.json before adding packages.
- Use accessible semantic HTML and keyboard-friendly controls.
- Filters and pagination should be URL-addressable where useful.
- Handle loading, error and empty states.
- Avoid hardcoded business data inside presentation components.
- Do not add backend assumptions to demo fixtures.
- Keep UI-only scope explicit in README and environment examples.
- Do not add real payment, email, WhatsApp or access-control integrations in this prototype phase.

## Acceptance gates

- [ ] Public website is complete and responsive.
- [ ] Main app shell and role switch/demo entry work.
- [ ] Role-specific navigation and sample screens are coherent.
- [ ] Coworking scenario matches the confirmed two-location inventory exactly.
- [ ] Property and industry demo scenarios are clearly labelled.
- [ ] Major workflows are interactive and have success/error/empty feedback.
- [ ] Demo data is isolated behind providers.
- [ ] Demo mode can be switched off centrally.
- [ ] PWA manifest, service worker and offline fallback work.
- [ ] No sensitive sample data or real credentials are included.
- [ ] Keyboard and responsive checks pass.
- [ ] Typecheck, lint, tests and production build pass.
- [ ] UI screenshots or a route-by-route review are attached to the implementation report.
- [ ] No backend or production deployment is claimed as complete.

## Scope control

This brief must remain active in repository documentation and be referenced in every UI implementation task until the user explicitly approves the UI prototype as complete. API implementation begins only after the UI acceptance gate is passed.