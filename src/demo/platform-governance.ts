export type GovernanceIncidentStatus = "Open" | "Investigating" | "Contained" | "Closed";
export type EvidenceStatus = "Missing" | "Requested" | "Collected" | "Reviewed";
export type AccessReviewStatus = "Pending" | "Confirmed" | "Revoke recommended";
export type GovernanceIncident = { id: string; title: string; severity: "Low" | "Medium" | "High" | "Critical"; status: GovernanceIncidentStatus };
export type EvidenceItem = { id: string; title: string; status: EvidenceStatus };
export type AccessReview = { id: string; principal: string; role: string; lastReviewed: string; status: AccessReviewStatus };
export function nextIncidentStatus(status: GovernanceIncidentStatus): GovernanceIncidentStatus {
  const sequence: GovernanceIncidentStatus[] = ["Open", "Investigating", "Contained", "Closed"];
  return sequence[Math.min(sequence.indexOf(status) + 1, sequence.length - 1)];
}
export function canCloseIncident(evidence: EvidenceItem[]): boolean {
  return evidence.every(item => item.status === "Reviewed");
}
export function accessReviewNeedsAction(review: AccessReview): boolean {
  return review.status !== "Confirmed";
}
