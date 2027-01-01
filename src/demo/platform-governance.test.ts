import test from "node:test";
import assert from "node:assert/strict";
import { accessReviewNeedsAction, canCloseIncident, nextIncidentStatus, type AccessReview, type EvidenceItem } from "./platform-governance";

test("incident workflow advances without exceeding closed", () => {
  assert.equal(nextIncidentStatus("Open"), "Investigating");
  assert.equal(nextIncidentStatus("Investigating"), "Contained");
  assert.equal(nextIncidentStatus("Contained"), "Closed");
  assert.equal(nextIncidentStatus("Closed"), "Closed");
});
test("incident closure requires all evidence to be reviewed", () => {
  const items: EvidenceItem[] = [{ id: "E1", title: "Policy record", status: "Reviewed" }, { id: "E2", title: "Access log", status: "Collected" }];
  assert.equal(canCloseIncident(items), false);
  assert.equal(canCloseIncident(items.map(item => ({ ...item, status: "Reviewed" as const }))), true);
});
test("access review identifies pending and revoke recommendations", () => {
  const review: AccessReview = { id: "AR1", principal: "Admin", role: "Platform admin", lastReviewed: "01 Jan 2027", status: "Pending" };
  assert.equal(accessReviewNeedsAction(review), true);
  assert.equal(accessReviewNeedsAction({ ...review, status: "Confirmed" }), false);
});
