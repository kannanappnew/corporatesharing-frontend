import test from "node:test";
import assert from "node:assert/strict";
import { accountBalances, balanceSheet, balanced, filterJournalEntries, incomeStatement, ledgerAccounts, makeJournal, openingBalanceLines, trialBalance } from "./accounting-ledger";

const validLines = [
  { accountCode: "1010", debit: 1250, credit: 0 },
  { accountCode: "4000", debit: 0, credit: 1250 },
];

test("accepts a balanced two-line journal", () => {
  assert.equal(balanced(validLines), true);
});

test("rejects unbalanced journals", () => {
  assert.equal(balanced([
    { accountCode: "1010", debit: 1250, credit: 0 },
    { accountCode: "4000", debit: 0, credit: 1249 },
  ]), false);
});

test("rejects duplicate accounts and lines with both debit and credit", () => {
  assert.equal(balanced([
    { accountCode: "1010", debit: 10, credit: 0 },
    { accountCode: "1010", debit: 0, credit: 10 },
  ]), false);
  assert.equal(balanced([
    { accountCode: "1010", debit: 10, credit: 10 },
    { accountCode: "4000", debit: 0, credit: 0 },
  ]), false);
});

test("rejects negative, non-finite and one-sided journals", () => {
  assert.equal(balanced([
    { accountCode: "1010", debit: -1, credit: 0 },
    { accountCode: "4000", debit: 0, credit: -1 },
  ]), false);
  assert.equal(balanced([
    { accountCode: "1010", debit: Number.NaN, credit: 0 },
    { accountCode: "4000", debit: 0, credit: Number.NaN },
  ]), false);
  assert.equal(balanced([{ accountCode: "1010", debit: 10, credit: 0 }]), false);
});

test("creates a posted journal with a copied line set", () => {
  const journal = makeJournal("SRC-1", "Test revenue", validLines, 7);
  assert.equal(journal.id, "CS-JE-00007");
  assert.equal(journal.status, "Posted");
  assert.deepEqual(journal.lines, validLines);
  assert.notEqual(journal.lines, validLines);
});

test("rejects missing source, memo, unbalanced lines and unknown accounts", () => {
  assert.throws(() => makeJournal("", "Memo", validLines, 1));
  assert.throws(() => makeJournal("SRC", " ", validLines, 1));
  assert.throws(() => makeJournal("SRC", "Memo", [
    { accountCode: "1010", debit: 10, credit: 0 },
    { accountCode: "4000", debit: 0, credit: 9 },
  ], 1));
  assert.throws(() => makeJournal("SRC", "Memo", [
    { accountCode: "9999", debit: 10, credit: 0 },
    { accountCode: "4000", debit: 0, credit: 10 },
  ], 1));
});

test("derives normal debit and credit balances from posted entries", () => {
  const journal = makeJournal("SRC-2", "Test balances", validLines, 2);
  const balances = accountBalances([journal]);
  const bank = balances.find(account => account.code === "1010");
  const revenue = balances.find(account => account.code === "4000");
  assert.equal(bank?.balance, 1250);
  assert.equal(revenue?.balance, 1250);
  assert.equal(balances.length, ledgerAccounts.length);
});

import { allocateRefund, allocateSettlement, isIsoDate, matchableSettlementAmount, reconciliationIsComplete } from "./payment-accounting";
import { isAccountingPeriod, periodIsBalanced } from "./accounting-period";

test("validates real ISO calendar dates and rejects malformed dates", () => {
  assert.equal(isIsoDate("2027-01-01"), true);
  assert.equal(isIsoDate("0001-01-01"), true);
  assert.equal(isIsoDate("0000-01-01"), false);
  assert.equal(isIsoDate("2027-02-29"), false);
  assert.equal(isIsoDate("2027-13-01"), false);
  assert.equal(isIsoDate("01-01-2027"), false);
});

test("allocates settlement FIFO without settling or refunding a collection twice", () => {
  const payments = [
    { id: "P1", invoiceId: "I1", amount: 100, accountCode: "1020", refundedAmount: 10, receivedAt: "2027-01-01" },
    { id: "P2", invoiceId: "I2", amount: 80, accountCode: "1020", refundedAmount: 0, receivedAt: "2027-01-02" },
  ];
  const first = allocateSettlement(120, "1020", payments, []);
  assert.deepEqual(first.allocations, [{ allocationId: "P1", amount: 90 }, { allocationId: "P2", amount: 30 }]);
  const second = allocateSettlement(60, "1020", payments, [{ allocations: first.allocations }]);
  assert.deepEqual(second.allocations, [{ allocationId: "P2", amount: 50 }]);
  assert.equal(second.remaining, 10);
});

test("allocates refunds only against unrefunded captured payment allocations", () => {
  const payments = [
    { id: "P1", invoiceId: "I1", amount: 60, accountCode: "1020", refundedAmount: 20, receivedAt: "2027-01-01" },
    { id: "P2", invoiceId: "I1", amount: 40, accountCode: "1010", refundedAmount: 0, receivedAt: "2027-01-02" },
  ];
  assert.deepEqual(allocateRefund(70, payments), [
    { allocationId: "P1", amount: 40, accountCode: "1020" },
    { allocationId: "P2", amount: 30, accountCode: "1010" },
  ]);
  assert.equal(allocateRefund(81, payments), null);
});

test("caps bank statement matching at the remaining settlement balance", () => {
  const settlement = { id: "S1", amount: 100 };
  const current = { amount: 80, matchedAmount: 10, settlementId: "S1" };
  const other = [{ amount: 70, matchedAmount: 60, settlementId: "S1" }];
  assert.equal(matchableSettlementAmount(current, settlement, other), 30);
  assert.equal(matchableSettlementAmount({ amount: 80, matchedAmount: 0, settlementId: null }, settlement, other), 40);
});

test("closes reconciliation only when statement lines and settlements fully match", () => {
  const settlement = [{ id: "S1", amount: 100 }];
  assert.equal(reconciliationIsComplete([{ amount: 100, matchedAmount: 100, settlementId: "S1" }], settlement), true);
  assert.equal(reconciliationIsComplete([{ amount: 100, matchedAmount: 99, settlementId: "S1" }], settlement), false);
  assert.equal(reconciliationIsComplete([{ amount: 100, matchedAmount: 100, settlementId: "S1" }], [{ id: "S2", amount: 100 }]), false);
  assert.equal(reconciliationIsComplete([], settlement), false);
});

test("rejects invalid refund amounts and never allocates beyond captured balances", () => {
  const payments = [{ id: "P1", invoiceId: "I1", amount: 25, accountCode: "1010", refundedAmount: 25, receivedAt: "2027-01-01" }];
  assert.equal(allocateRefund(0, payments), null);
  assert.equal(allocateRefund(Number.NaN, payments), null);
  assert.equal(allocateRefund(0.01, payments), null);
});

test("does not allocate a non-positive or non-finite settlement", () => {
  const payments = [{ id: "P1", invoiceId: "I1", amount: 25, accountCode: "1010", refundedAmount: 0, receivedAt: "2027-01-01" }];
  assert.deepEqual(allocateSettlement(0, "1010", payments, []), { allocations: [], remaining: 0 });
  assert.equal(Number.isNaN(allocateSettlement(Number.NaN, "1010", payments, []).remaining), true);
});

test("validates accounting month format and closes only a balanced selected period", () => {
  assert.equal(isAccountingPeriod("2027-01"), true);
  assert.equal(isAccountingPeriod("2027-13"), false);
  assert.equal(isAccountingPeriod("2027-1"), false);
  const entries = [
    { date: "2027-01-03T10:00:00.000Z", lines: [{ debit: 100, credit: 0 }, { debit: 0, credit: 100 }] },
    { date: "2027-02-03T10:00:00.000Z", lines: [{ debit: 40, credit: 0 }, { debit: 0, credit: 35 }] },
  ];
  assert.equal(periodIsBalanced(entries, "2027-01"), true);
  assert.equal(periodIsBalanced(entries, "2027-02"), false);
  assert.equal(periodIsBalanced(entries, "2027-13"), false);
});

test("combines payment, procurement and property finance journals in one trial balance", () => {
  const entries = [
    makeJournal("PAY-1", "Customer collection", [
      { accountCode: "1010", debit: 1180, credit: 0 },
      { accountCode: "1200", debit: 0, credit: 1180 },
    ], 21),
    makeJournal("PROC-1", "Supplier invoice", [
      { accountCode: "5100", debit: 1000, credit: 0 },
      { accountCode: "1400", debit: 180, credit: 0 },
      { accountCode: "2100", debit: 0, credit: 1180 },
    ], 22),
    makeJournal("PROP-1", "Property service charge", [
      { accountCode: "1200", debit: 590, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 500 },
      { accountCode: "2200", debit: 0, credit: 90 },
    ], 23),
  ];
  const balances = accountBalances(entries);
  const debitTotal = balances.reduce((sum, account) => sum + account.debit, 0);
  const creditTotal = balances.reduce((sum, account) => sum + account.credit, 0);
  assert.equal(debitTotal, 2950);
  assert.equal(creditTotal, 2950);
  assert.equal(balances.find(account => account.code === "1010")?.balance, 1180);
  assert.equal(balances.find(account => account.code === "2100")?.balance, 1180);
  assert.equal(balances.find(account => account.code === "4000")?.balance, 500);
});

test("separates cumulative closing balances from debit and credit movements", () => {
  const entries = [
    { id: "J1", sourceId: "S1", date: "2027-01-05T00:00:00.000Z", memo: "Opening collection", status: "Posted" as const, lines: [
      { accountCode: "1010", debit: 1000, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 1000 },
    ] },
    { id: "J2", sourceId: "S2", date: "2027-02-05T00:00:00.000Z", memo: "Bank expense", status: "Posted" as const, lines: [
      { accountCode: "5100", debit: 200, credit: 0 },
      { accountCode: "1010", debit: 0, credit: 200 },
    ] },
  ];
  const jan = trialBalance(entries, "2027-01-31");
  const feb = trialBalance(entries, "2027-02-28");
  assert.equal(jan.find(account => account.code === "1010")?.debitBalance, 1000);
  assert.equal(jan.find(account => account.code === "1010")?.creditMovement, 0);
  assert.equal(feb.find(account => account.code === "1010")?.debitMovement, 1000);
  assert.equal(feb.find(account => account.code === "1010")?.creditMovement, 200);
  assert.equal(feb.find(account => account.code === "1010")?.debitBalance, 800);
  assert.equal(feb.reduce((sum, account) => sum + account.debitBalance, 0), feb.reduce((sum, account) => sum + account.creditBalance, 0));
});

test("builds an income statement from only the selected accounting month", () => {
  const entries = [
    { id: "J3", sourceId: "S3", date: "2027-01-10T00:00:00.000Z", memo: "January revenue", status: "Posted" as const, lines: [
      { accountCode: "1010", debit: 1180, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 1000 },
      { accountCode: "2200", debit: 0, credit: 180 },
    ] },
    { id: "J4", sourceId: "S4", date: "2027-02-10T00:00:00.000Z", memo: "February expense", status: "Posted" as const, lines: [
      { accountCode: "5100", debit: 250, credit: 0 },
      { accountCode: "1010", debit: 0, credit: 250 },
    ] },
  ];
  const jan = incomeStatement(entries, "2027-01");
  const feb = incomeStatement(entries, "2027-02");
  assert.equal(jan.find(account => account.code === "4000")?.amount, 1000);
  assert.equal(jan.find(account => account.code === "5100")?.amount, 0);
  assert.equal(feb.find(account => account.code === "4000")?.amount, 0);
  assert.equal(feb.find(account => account.code === "5100")?.amount, 250);
  assert.deepEqual(incomeStatement(entries, "2027-13"), []);
});

test("balances assets against liabilities, equity and retained earnings", () => {
  const entries = [
    { id: "BS1", sourceId: "BS1", date: "2027-01-12T00:00:00.000Z", memo: "Owner opening capital", status: "Posted" as const, lines: [
      { accountCode: "1010", debit: 5000, credit: 0 },
      { accountCode: "3000", debit: 0, credit: 5000 },
    ] },
    { id: "BS2", sourceId: "BS2", date: "2027-01-15T00:00:00.000Z", memo: "Service revenue", status: "Posted" as const, lines: [
      { accountCode: "1010", debit: 1180, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 1000 },
      { accountCode: "2200", debit: 0, credit: 180 },
    ] },
    { id: "BS3", sourceId: "BS3", date: "2027-01-20T00:00:00.000Z", memo: "Operating expense", status: "Posted" as const, lines: [
      { accountCode: "5100", debit: 200, credit: 0 },
      { accountCode: "1010", debit: 0, credit: 200 },
    ] },
  ];
  const report = balanceSheet(entries, "2027-01-31");
  assert.equal(report.totalAssets, 5980);
  assert.equal(report.totalLiabilities, 180);
  assert.equal(report.totalEquity, 5800);
  assert.equal(report.retainedEarnings, 800);
  assert.equal(report.balanced, true);
  assert.equal(balanceSheet(entries, "2027-01-10").totalAssets, 0);
});

test("creates balanced opening entries for asset and liability accounts", () => {
  assert.deepEqual(openingBalanceLines("1010", 2500), [
    { accountCode: "1010", debit: 2500, credit: 0 },
    { accountCode: "3000", debit: 0, credit: 2500 },
  ]);
  assert.deepEqual(openingBalanceLines("2100", 900), [
    { accountCode: "3000", debit: 900, credit: 0 },
    { accountCode: "2100", debit: 0, credit: 900 },
  ]);
  assert.equal(balanced(openingBalanceLines("1010", 2500)), true);
  assert.equal(balanced(openingBalanceLines("2100", 900)), true);
  assert.throws(() => openingBalanceLines("3000", 100));
  assert.throws(() => openingBalanceLines("4000", 100));
  assert.throws(() => openingBalanceLines("1010", 0));
  assert.throws(() => openingBalanceLines("9999", 100));
});

test("filters journal entries by legal entity and property without mixing unassigned journals", () => {
  const entries = [
    makeJournal("DIM-1", "Downtown collection", validLines, 31, { legalEntityId: "le-demo-01", propertyId: "prop-cs-01" }),
    makeJournal("DIM-2", "Riverside collection", validLines, 32, { legalEntityId: "le-demo-01", propertyId: "prop-cs-02" }),
    makeJournal("DIM-3", "Company-wide adjustment", validLines, 33, { legalEntityId: "le-demo-01", propertyId: null }),
    makeJournal("DIM-4", "Unassigned legacy journal", validLines, 34),
  ];
  assert.equal(filterJournalEntries(entries, "le-demo-01").length, 3);
  assert.equal(filterJournalEntries(entries, "le-demo-01", "prop-cs-01").length, 1);
  assert.equal(filterJournalEntries(entries, "le-demo-01", "prop-cs-02")[0].sourceId, "DIM-2");
  assert.equal(filterJournalEntries(entries, "all", "prop-cs-01").length, 1);
  assert.equal(filterJournalEntries(entries, "le-demo-01", "all").some(entry => entry.sourceId === "DIM-4"), false);
  assert.throws(() => makeJournal("DIM-5", "Invalid dimension", validLines, 35, { legalEntityId: "", propertyId: null }));
});

test("consolidates company-wide payment, procurement and property journals by legal entity", () => {
  const entries = [
    makeJournal("PAY-DIM", "Customer payment", [
      { accountCode: "1010", debit: 500, credit: 0 },
      { accountCode: "1200", debit: 0, credit: 500 },
    ], 41, { legalEntityId: "le-demo-01", propertyId: null }),
    makeJournal("PROC-DIM", "Supplier invoice", [
      { accountCode: "5100", debit: 200, credit: 0 },
      { accountCode: "2100", debit: 0, credit: 200 },
    ], 42, { legalEntityId: "le-demo-01", propertyId: null }),
    makeJournal("PROP-DIM", "Property charge", [
      { accountCode: "1200", debit: 300, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 300 },
    ], 43, { legalEntityId: "le-demo-01", propertyId: "prop-cs-01" }),
    makeJournal("OTHER-DIM", "Separate entity journal", [
      { accountCode: "1010", debit: 900, credit: 0 },
      { accountCode: "4000", debit: 0, credit: 900 },
    ], 44, { legalEntityId: "le-other", propertyId: null }),
  ];
  const consolidated = filterJournalEntries(entries, "le-demo-01");
  assert.equal(consolidated.length, 3);
  assert.equal(trialBalance(consolidated, "9999-12-31").find(account => account.code === "1010")?.debitBalance, 500);
  assert.equal(trialBalance(consolidated, "9999-12-31").find(account => account.code === "4000")?.creditBalance, 300);
  assert.equal(filterJournalEntries(entries, "le-demo-01", "prop-cs-01").length, 1);
  assert.equal(filterJournalEntries(entries, "le-other").length, 1);
});
