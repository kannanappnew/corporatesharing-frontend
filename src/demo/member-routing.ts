import type { DemoRoleId } from "./roles";

const memberRoutes = new Set(["Overview", "My bookings", "Find a space", "Membership", "Invoices"]);

export function isMemberPortalRoute(role: DemoRoleId, route: string): boolean {
  return role === "member" && memberRoutes.has(route);
}
