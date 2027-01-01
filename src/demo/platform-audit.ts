export type AuditEvent = { id: string; occurredAt: string; actor: string; tenant: string; event: string; resource: string; result: "Success" | "Review" | "Blocked"; category: "Access" | "Configuration" | "Finance" | "Support" };
export type ComplianceFinding = { id: string; framework: "ISO 27001" | "SOC 2" | "GDPR"; control: string; owner: string; dueDate: string; status: "Open" | "In progress" | "Ready for review" | "Closed" };
export function filterAuditEvents(events: AuditEvent[], query: string, tenant: string, category: string): AuditEvent[] {
 const needle = query.trim().toLowerCase();
 return events.filter(item => (tenant === "All tenants" || item.tenant === tenant) && (category === "All categories" || item.category === category) && (!needle || [item.actor,item.tenant,item.event,item.resource,item.result,item.id].some(value => value.toLowerCase().includes(needle))));
}
export function countOpenFindings(findings: ComplianceFinding[]): number { return findings.filter(item => item.status !== "Closed").length; }
export function isFindingOverdue(finding: ComplianceFinding[], today: string): string[] { return finding.filter(item => item.status !== "Closed" && item.dueDate < today).map(item => item.id); }
