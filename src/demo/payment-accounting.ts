export type PaymentAllocation = { id: string; invoiceId: string; amount: number; accountCode: string; refundedAmount: number; receivedAt: string };
export type SettlementAllocation = { allocationId: string; amount: number };
export type BankMatchLine = { amount: number; matchedAmount: number; settlementId: string | null };
export type SettlementBalance = { id: string; amount: number };

const EPSILON = 0.001;

export function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return year >= 1 && date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function allocateSettlement(
  amount: number,
  accountCode: string,
  payments: PaymentAllocation[],
  priorSettlements: { allocations: SettlementAllocation[] }[],
): { allocations: SettlementAllocation[]; remaining: number } {
  if (!Number.isFinite(amount) || amount <= 0) return { allocations: [], remaining: amount };
  const eligible = payments.filter(x => x.accountCode === accountCode).slice().sort((a, b) => a.receivedAt.localeCompare(b.receivedAt));
  let remaining = amount;
  const allocations: SettlementAllocation[] = [];
  for (const payment of eligible) {
    const settled = priorSettlements.reduce((sum, settlement) => sum + settlement.allocations.filter(x => x.allocationId === payment.id).reduce((n, x) => n + x.amount, 0), 0);
    const available = Math.max(0, payment.amount - payment.refundedAmount - settled);
    const take = Math.min(remaining, available);
    if (take > EPSILON) { allocations.push({ allocationId: payment.id, amount: take }); remaining -= take; }
    if (remaining <= EPSILON) break;
  }
  return { allocations, remaining: Math.max(0, remaining) };
}

export function allocateRefund(amount: number, payments: PaymentAllocation[]): { allocationId: string; amount: number; accountCode: string }[] | null {
  if (!Number.isFinite(amount) || amount <= 0) return null;
  let remaining = amount;
  const result: { allocationId: string; amount: number; accountCode: string }[] = [];
  for (const payment of payments) {
    const available = Math.max(0, payment.amount - payment.refundedAmount);
    const take = Math.min(remaining, available);
    if (take > EPSILON) { result.push({ allocationId: payment.id, amount: take, accountCode: payment.accountCode }); remaining -= take; }
    if (remaining <= EPSILON) break;
  }
  return remaining > EPSILON ? null : result;
}

export function matchableSettlementAmount(line: BankMatchLine, settlement: SettlementBalance, otherLines: BankMatchLine[]): number {
  const alreadyMatched = otherLines.filter(x => x.settlementId === settlement.id).reduce((sum, x) => sum + x.matchedAmount, 0);
  return Math.max(0, Math.min(line.amount - line.matchedAmount, settlement.amount - alreadyMatched - line.matchedAmount));
}

export function reconciliationIsComplete(lines: BankMatchLine[], settlements: SettlementBalance[]): boolean {
  if (lines.length === 0 || lines.some(x => x.amount - x.matchedAmount > EPSILON)) return false;
  return settlements.every(settlement => settlement.amount - lines.filter(line => line.settlementId === settlement.id).reduce((sum, line) => sum + line.matchedAmount, 0) <= EPSILON);
}
