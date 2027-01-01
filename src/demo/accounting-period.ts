export type PeriodJournalLine = { debit: number; credit: number };
export type PeriodJournal = { date: string; lines: PeriodJournalLine[] };

export function isAccountingPeriod(value: string): boolean {
  return /^\\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export function periodIsBalanced(entries: PeriodJournal[], period: string, epsilon = 0.001): boolean {
  if (!isAccountingPeriod(period)) return false;
  const selected = entries.filter(entry => entry.date.slice(0, 7) === period);
  const debit = selected.reduce((total, entry) => total + entry.lines.reduce((sum, line) => sum + line.debit, 0), 0);
  const credit = selected.reduce((total, entry) => total + entry.lines.reduce((sum, line) => sum + line.credit, 0), 0);
  return Number.isFinite(debit) && Number.isFinite(credit) && Math.abs(debit - credit) < epsilon;
}
