import type { DemoRoleId } from "./roles";

const lifecycleRoutes = new Set(["Move management", "Inspections", "Occupancy", "Lease & documents"]);
const lifecycleRoles = new Set<DemoRoleId>(["organization", "property", "resident", "commercial-tenant"]);

export function isPropertyLifecycleRoute(roleId: DemoRoleId, active: string): boolean {
  return lifecycleRoles.has(roleId) && lifecycleRoutes.has(active);
}
