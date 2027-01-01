export type SupportPriority = "Normal" | "High" | "Critical";
export type SupportStatus = "Open" | "In progress" | "Waiting on customer" | "Escalated" | "Resolved";
export type EscalationLevel = "L1" | "L2" | "L3";
export type SupportCase = { id: string; priority: SupportPriority; status: SupportStatus; level: EscalationLevel; assignee?: string };
export function nextEscalationLevel(level: EscalationLevel): EscalationLevel {
  return level === "L1" ? "L2" : "L3";
}
export function filterSupportCases<T extends SupportCase>(cases: T[], filter: string): T[] {
  if (filter === "All") return cases;
  if (filter === "Escalated") return cases.filter(item => item.status === "Escalated");
  if (filter === "Unassigned") return cases.filter(item => !item.assignee);
  return cases.filter(item => item.priority === filter);
}
