import assert from "node:assert/strict";
import test from "node:test";
import { entitlementFeatures, getPlanEntitlement, resolveTenantEntitlement } from "./platform-entitlements";

test("plan matrix includes only declared capabilities", () => {
  assert.equal(getPlanEntitlement("Starter", "maintenance"), true);
  assert.equal(getPlanEntitlement("Starter", "analytics"), false);
  assert.equal(getPlanEntitlement("Enterprise", "governance"), true);
  assert.equal(entitlementFeatures.length, 6);
});

test("tenant override takes precedence over the inherited plan value", () => {
  assert.equal(resolveTenantEntitlement("Starter", "analytics"), false);
  assert.equal(resolveTenantEntitlement("Starter", "analytics", { analytics: true }), true);
  assert.equal(resolveTenantEntitlement("Enterprise", "governance", { governance: false }), false);
});

test("an unrelated override does not change another capability", () => {
  assert.equal(resolveTenantEntitlement("Growth", "finance", { analytics: true }), true);
  assert.equal(resolveTenantEntitlement("Growth", "analytics", { finance: false }), false);
});
