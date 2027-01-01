# Corporate Sharing backend foundation

Target runtime: .NET 10 / PostgreSQL. This is an initial API and tenancy foundation, not a production-ready backend.

## Configuration

Set the following secrets in the deployment environment; never commit them:

- `CORPORATESHARING_DATABASE_URL` (or `ConnectionStrings:CorporateSharing`)
- `AUTH_ISSUER`
- `AUTH_AUDIENCE`
- `AUTH_SIGNING_KEY` (at least 32 UTF-8 bytes)

The API intentionally refuses to start without database and JWT validation configuration. It does not issue tokens; connect a trusted identity provider and provision tenant membership claims before enabling sign-in.

## Implemented foundation

- JWT issuer, audience, signing-key and lifetime validation.
- Tenant claim requirement for tenant routes.
- Tenant-scoped EF Core query filters for legal entities and properties.
- Tenant stamping and mutation guard for tenant-owned records.
- Readiness health check with PostgreSQL connectivity.

## Required before production

- Add PostgreSQL migrations and database-level row security policies.
- Add integration tests for cross-tenant reads, writes, IDOR and token/session revocation.
- Implement organization membership, invitations, role/permission catalog and audit events.
- Add domain modules, idempotent command handling, outbox and background jobs.
- Configure secrets manager, TLS termination, rate limits, CORS allowlist, security headers, backups, restore drills and observability.
- Configure CI against a supported .NET 10 SDK and run the full test suite.

The EF Core filters are defense-in-depth application controls; they are not a replacement for PostgreSQL row-level security.
