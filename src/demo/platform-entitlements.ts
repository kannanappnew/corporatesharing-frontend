export type SubscriptionPlan = "Starter" | "Growth" | "Professional" | "Enterprise";

export const entitlementFeatures = [
  { id: "portfolio", label: "Multi-property portfolio", plans: ["Growth", "Professional", "Enterprise"] },
  { id: "finance", label: "Finance and accounting", plans: ["Growth", "Professional", "Enterprise"] },
  { id: "maintenance", label: "Facilities and maintenance", plans: ["Starter", "Growth", "Professional", "Enterprise"] },
  { id: "analytics", label: "Advanced analytics", plans: ["Professional", "Enterprise"] },
  { id: "governance", label: "Advanced governance", plans: ["Enterprise"] },
  { id: "integrations", label: "External integrations", plans: ["Professional", "Enterprise"] },
] as const;

export type EntitlementId = (typeof entitlementFeatures)[number]["id"];
export type EntitlementOverrides = Partial<Record<EntitlementId, boolean>>;

export function getPlanEntitlement(plan: string, featureId: EntitlementId): boolean {
  const feature = entitlementFeatures.find((item) => item.id === featureId);
  return feature?.plans.includes(plan as never) ?? false;
}

export function resolveTenantEntitlement(
  plan: string,
  featureId: EntitlementId,
  overrides: EntitlementOverrides = {},
): boolean {
  return overrides[featureId] ?? getPlanEntitlement(plan, featureId);
}
