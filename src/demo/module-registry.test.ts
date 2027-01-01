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
