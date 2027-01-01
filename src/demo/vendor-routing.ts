import type { DemoRoleId } from "./roles";

const vendorRoutes = new Set(["Overview", "Assigned jobs", "SLA calendar", "Site access", "Quotations", "Work history", "Documents"]);

export function isVendorPortalRoute(roleId: DemoRoleId, active: string): boolean {
  return roleId === "vendor" && vendorRoutes.has(active);
}
