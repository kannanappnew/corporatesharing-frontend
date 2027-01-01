import type { DemoRoleId } from "./roles";

const ownerRoutes = new Set(["Overview", "My properties", "Occupancy", "Income statements", "Maintenance"]);
const residentRoutes = new Set(["Overview", "Payments & dues", "Service requests", "Visitors", "Amenity reservations", "Move management"]);

export function isOwnerResidentPortalRoute(roleId: DemoRoleId, active: string): boolean {
  if (roleId === "owner") return ownerRoutes.has(active);
  if (roleId === "resident") return residentRoutes.has(active);
  return false;
}
