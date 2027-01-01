import test from "node:test";
import assert from "node:assert/strict";
import { demoRoles } from "./roles";
import { getNavigationModule, navigationModules, validateNavigationLabels } from "./module-registry";

test("navigation module identifiers are unique", () => {
  const ids = navigationModules.map(module => module.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate module identifiers make access and navigation ambiguous");
});

test("navigation module labels are unique", () => {
  const labels = navigationModules.map(module => module.label);
  assert.equal(new Set(labels).size, labels.length, "duplicate module labels make role navigation ambiguous");
});

test("every stakeholder navigation item resolves to a registered module", () => {
  for (const role of demoRoles) {
    const labels = role.groups.flatMap(group => group.items.map(([label]) => label));
    assert.deepEqual(validateNavigationLabels(labels), [], role.label + " contains unregistered navigation labels");
    for (const label of labels) assert.equal(getNavigationModule(label).availability, "prototype");
  }
});

test("every stakeholder has one overview entry and no duplicate navigation item", () => {
  for (const role of demoRoles) {
    const labels = role.groups.flatMap(group => group.items.map(([label]) => label));
    assert.equal(labels.filter(label => label === "Overview").length, 1, role.label + " must have one overview entry");
    assert.equal(new Set(labels).size, labels.length, role.label + " contains duplicate navigation items");
  }
});

test("unknown labels remain safely classified as preview instead of silently gaining access", () => {
  assert.equal(getNavigationModule("Unregistered capability").availability, "preview");
});

test("commercial tenant has a distinct, fully registered portal navigation", () => {
  const role = demoRoles.find(item => item.id === "commercial-tenant");
  assert.ok(role, "commercial tenant must be a distinct stakeholder role");
  const labels = role.groups.flatMap(group => group.items.map(([label]) => label));
  for (const required of ["Lease & documents", "Rent & charges", "CAM & service charges", "Payments & dues", "Service requests"]) {
    assert.ok(labels.includes(required), "commercial tenant portal is missing " + required);
  }
  assert.deepEqual(validateNavigationLabels(labels), []);
});

test("vendor technician navigation exposes dedicated job and quotation workflows", () => {
  const role = demoRoles.find(item => item.id === "vendor");
  assert.ok(role, "vendor role must exist");
  const labels = role.groups.flatMap(group => group.items.map(([label]) => label));
  for (const required of ["Assigned jobs", "SLA calendar", "Site access", "Quotations", "Work history"]) {
    assert.ok(labels.includes(required), "vendor portal is missing " + required);
  }
  assert.deepEqual(validateNavigationLabels(labels), []);
});

import { isOwnerResidentPortalRoute } from "./portal-routing";

test("owner portal routes cover portfolio, occupancy, income and approvals", () => {
  for (const route of ["Overview", "My properties", "Occupancy", "Income statements", "Maintenance"]) {
    assert.equal(isOwnerResidentPortalRoute("owner", route), true, "owner route not dispatched: " + route);
  }
  assert.equal(isOwnerResidentPortalRoute("owner", "Visitors"), false);
});

test("resident portal routes cover self-service home workflows", () => {
  for (const route of ["Overview", "Payments & dues", "Service requests", "Visitors", "Amenity reservations", "Move management"]) {
    assert.equal(isOwnerResidentPortalRoute("resident", route), true, "resident route not dispatched: " + route);
  }
  assert.equal(isOwnerResidentPortalRoute("resident", "Income statements"), false);
});

test("administrative roles cannot enter owner or resident portal dispatch", () => {
  assert.equal(isOwnerResidentPortalRoute("organization", "Overview"), false);
  assert.equal(isOwnerResidentPortalRoute("platform", "Maintenance"), false);
  assert.equal(isOwnerResidentPortalRoute("vendor", "Service requests"), false);
});

import { isReceptionSecurityRoute } from "./reception-routing";

test("reception role dispatches visitor, access, delivery and help workflows", () => {
  for (const route of ["Overview", "Check-ins", "Visitors", "Access log", "Deliveries", "Help requests"]) {
    assert.equal(isReceptionSecurityRoute("reception", route), true, "reception route not dispatched: " + route);
  }
});

test("non-reception roles cannot dispatch to reception-only routes", () => {
  assert.equal(isReceptionSecurityRoute("organization", "Visitors"), false);
  assert.equal(isReceptionSecurityRoute("resident", "Access log"), false);
  assert.equal(isReceptionSecurityRoute("vendor", "Deliveries"), false);
});

import { isPropertyLifecycleRoute } from "./property-lifecycle-routing";

test("property lifecycle routes are available to management and tenancy stakeholders", () => {
  for (const role of ["organization", "property", "resident", "commercial-tenant"] as const) {
    const routes = role === "resident" ? ["Inspections", "Occupancy"] : ["Move management", "Inspections", "Occupancy"];
    for (const route of routes) {
      assert.equal(isPropertyLifecycleRoute(role, route), true, role + " cannot access " + route);
    }
    assert.equal(isPropertyLifecycleRoute(role, "Lease & documents"), role !== "commercial-tenant", role + " has incorrect lease route precedence");
  }
});

test("property lifecycle routes are not exposed to unrelated stakeholder roles", () => {
  for (const role of ["platform", "reception", "finance", "member", "owner", "vendor"] as const) {
    assert.equal(isPropertyLifecycleRoute(role, "Move management"), false, role + " must not receive lifecycle management dispatch");
  }
  assert.equal(isPropertyLifecycleRoute("resident", "Accounting & ledgers"), false);
  assert.equal(isPropertyLifecycleRoute("resident", "Move management"), false, "resident move management must stay in the resident self-service portal");
});


import { isMemberPortalRoute } from "./member-routing";

test("member portal routes cover bookings, discovery, membership and invoices", () => {
  for (const route of ["My bookings", "Find a space", "Membership", "Invoices"]) {
    assert.equal(isMemberPortalRoute("member", route), true, "member route not dispatched: " + route);
  }
});

test("member portal routes are not available to unrelated stakeholders", () => {
  for (const role of ["organization", "finance", "resident", "commercial-tenant", "vendor"] as const) {
    assert.equal(isMemberPortalRoute(role, "Invoices"), false, role + " must not receive member invoice dispatch");
  }
});


import { isVendorPortalRoute } from "./vendor-routing";
import { isCommercialTenantPortalRoute } from "./commercial-tenant-routing";

test("vendor portal dispatches assigned jobs, site access, documents and quotations to its dedicated workspace", () => {
  for (const route of ["Overview", "Assigned jobs", "SLA calendar", "Site access", "Quotations", "Work history", "Documents"]) {
    assert.equal(isVendorPortalRoute("vendor", route), true, "vendor route not dispatched: " + route);
  }
});

test("vendor portal routes are not exposed to unrelated stakeholders", () => {
  for (const role of ["organization", "property", "resident", "commercial-tenant", "finance", "member", "owner", "reception", "platform"] as const) {
    assert.equal(isVendorPortalRoute(role, "Site access"), false, role + " must not receive vendor site access dispatch");
    assert.equal(isVendorPortalRoute(role, "Documents"), false, role + " must not receive vendor document dispatch");
  }
});


test("commercial tenant lease, charges, CAM and service requests dispatch to its dedicated portal", () => {
  for (const route of ["Lease & documents", "Rent & charges", "CAM & service charges", "Payments & dues", "Service requests"]) {
    assert.equal(isCommercialTenantPortalRoute("commercial-tenant", route), true, "commercial tenant route not dispatched: " + route);
  }
});

test("commercial tenant portal routes remain isolated from other roles", () => {
  for (const role of ["organization", "property", "resident", "finance", "member", "owner", "vendor", "reception", "platform"] as const) {
    assert.equal(isCommercialTenantPortalRoute(role, "Lease & documents"), false, role + " must not receive commercial tenant dispatch");
  }
});
