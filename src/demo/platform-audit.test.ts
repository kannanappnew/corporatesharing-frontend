import test from "node:test";
import assert from "node:assert/strict";
import { countOpenFindings, filterAuditEvents, isFindingOverdue, type AuditEvent, type ComplianceFinding } from "./platform-audit";
const events: AuditEvent[] = [
 {id:"AU-1",occurredAt:"01 Jan 2027 10:42",actor:"Platform admin",tenant:"Lakeview Communities",event:"Sensitive policy changed",resource:"SEC-POLICY",result:"Review",category:"Configuration"},
 {id:"AU-2",occurredAt:"01 Jan 2027 10:18",actor:"Support admin",tenant:"Northstar Business Parks",event:"Case assigned",resource:"SUP-2082",result:"Success",category:"Support"}
];
const findings: ComplianceFinding[] = [
 {id:"CF-1",framework:"ISO 27001",control:"Access review evidence",owner:"Security lead",dueDate:"2026-12-30",status:"In progress"},
 {id:"CF-2",framework:"SOC 2",control:"Change approval sample",owner:"Platform admin",dueDate:"2027-01-10",status:"Closed"}
];
test("audit filtering combines tenant, category and free-text constraints", () => {
 assert.deepEqual(filterAuditEvents(events,"policy","Lakeview Communities","Configuration").map(item=>item.id),["AU-1"]);
 assert.equal(filterAuditEvents(events,"","All tenants","All categories").length,2);
});
test("compliance findings count only non-closed items and identify overdue work", () => {
 assert.equal(countOpenFindings(findings),1);
 assert.deepEqual(isFindingOverdue(findings,"2027-01-01"),["CF-1"]);
});
