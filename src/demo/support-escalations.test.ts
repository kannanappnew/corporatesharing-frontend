import test from "node:test";
import assert from "node:assert/strict";
import { filterSupportCases, nextEscalationLevel, type SupportCase } from "./support-escalations";

const cases: SupportCase[] = [
  { id: "A", priority: "Critical", status: "Open", level: "L1" },
  { id: "B", priority: "High", status: "Escalated", level: "L2", assignee: "Admin" },
  { id: "C", priority: "Normal", status: "Resolved", level: "L3" }
];

test("escalation advances from L1 to L2 and caps at L3", () => {
  assert.equal(nextEscalationLevel("L1"), "L2");
  assert.equal(nextEscalationLevel("L2"), "L3");
  assert.equal(nextEscalationLevel("L3"), "L3");
});
test("support queue filters priority, escalated and unassigned cases", () => {
  assert.deepEqual(filterSupportCases(cases, "Critical").map(x => x.id), ["A"]);
  assert.deepEqual(filterSupportCases(cases, "Escalated").map(x => x.id), ["B"]);
  assert.deepEqual(filterSupportCases(cases, "Unassigned").map(x => x.id), ["A", "C"]);
  assert.equal(filterSupportCases(cases, "All").length, 3);
});
