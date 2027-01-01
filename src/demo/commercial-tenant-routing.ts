import type { DemoRoleId } from "./roles";

const commercialTenantRoutes = new Set([
  "Lease & documents",
  "Rent & charges",
  "CAM & service charges",
  "Payments & dues",
  "Service requests",
]);

export function isCommercialTenantPortalRoute(roleId: DemoRoleId, active: string): boolean {
  return roleId === "commercial-tenant" && commercialTenantRoutes.has(active);
}
