import type { DemoRoleId } from "./roles";

const memberRoutes = new Set(["My bookings", "Find a space", "Membership", "Invoices"]);

export function isMemberPortalRoute(role: DemoRoleId, route: string): boolean {
  return role === "member" && memberRoutes.has(route);
}
