import type { DemoRoleId } from "./roles";

const receptionRoutes = new Set(["Overview", "Check-ins", "Visitors", "Access log", "Deliveries", "Help requests"]);

export function isReceptionSecurityRoute(roleId: DemoRoleId, active: string): boolean {
  return roleId === "reception" && receptionRoutes.has(active);
}
