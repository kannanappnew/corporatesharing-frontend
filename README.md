# Corporate Sharing — Frontend Prototype

Premium, investor-ready UI prototype for the Corporate Sharing Property, Workspace and Facility Management SaaS platform.

## Current stage

**UI prototype only.** No production backend, real payments, real messaging or production authentication are included in this phase. All demonstration content is illustrative and visibly labelled as demo data.

## Persistent product brief

The active requirements and acceptance contract is maintained in [docs/PROTOTYPE-UI-BRIEF.md](docs/PROTOTYPE-UI-BRIEF.md). It must remain part of every UI implementation task until the user approves the prototype as complete. API integration starts only after the UI acceptance gate passes.

## Product scope

The prototype is intended to demonstrate:
- Multi-tenant platform administration and subscriptions.
- Organization, portfolio, property, building, floor and unit management.
- Residential apartments and community operations.
- Commercial property, leases, rent and CAM.
- Coworking workspaces, memberships, availability and bookings.
- Accounting, GST summaries and illustrative financial statements.
- Assets, procurement, inventory and maintenance.
- Visitors, security, parking and utilities.
- Owner, resident, tenant, staff, vendor and security experiences.
- White-label website and tenant branding.
- PWA experience.

## Demo data architecture

Demo fixtures must be isolated under `src/demo/`. UI screens must consume typed provider interfaces from the application data/service layer. Components must never import demo fixtures directly.

When APIs are ready, implement API providers, switch provider composition centrally, then remove the demo provider and fixtures. A repository search must prove that screens/components no longer import the demo layer.

Never put real personal data, banking information, production credentials or live payment keys in demo fixtures.

## Confirmed reference coworking customer

- One company, centrally managing two locations.
- Location 01: six coworking seats and one conference room.
- Location 02: six coworking seats, one conference room and the only additional rentable space.
- INR currency; configurable GST; online and offline workflows.
- Full double-entry accounting as product scope.
- Booking durations from one hour to multiple months.
- Flex and dedicated monthly memberships.
- Resource-level blocking by time and date range.

## Development principles

- Premium international B2B design; avoid generic dashboard templates.
- Accessible, responsive and mobile-first.
- PWA with a safe offline shell.
- Functional primary actions; no decorative dead controls.
- Realistic but explicitly illustrative demo scenarios.
- Clear loading, error, success and empty states.
- UI-only scope until acceptance is signed off.

## Documentation

Start with [the prototype brief](docs/PROTOTYPE-UI-BRIEF.md).