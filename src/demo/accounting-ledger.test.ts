import test from "node:test";
import assert from "node:assert/strict";
import { accountBalances, balanced, ledgerAccounts, makeJournal } from "./accounting-ledger";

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
