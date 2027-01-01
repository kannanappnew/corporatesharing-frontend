export type LedgerAccountType="Asset"|"Liability"|"Equity"|"Income"|"Expense";
export type LedgerAccount={code:string;name:string;type:LedgerAccountType};
export type LedgerLine={accountCode:string;debit:number;credit:number};
export type LedgerDimensions={legalEntityId:string;propertyId:string|null};
export type JournalEntry={id:string;sourceId:string;date:string;memo:string;status:"Posted";lines:LedgerLine[];dimensions?:LedgerDimensions};
export const ledgerAccounts:LedgerAccount[]=[{code:"1000",name:"Cash on hand",type:"Asset"},{code:"1010",name:"Bank account",type:"Asset"},{code:"1020",name:"UPI settlement clearing",type:"Asset"},{code:"1030",name:"Card settlement clearing",type:"Asset"},{code:"1040",name:"Other collection clearing",type:"Asset"},{code:"1200",name:"Accounts receivable",type:"Asset"},{code:"1400",name:"Input GST receivable",type:"Asset"},{code:"2100",name:"Accounts payable",type:"Liability"},{code:"2110",name:"Goods received not invoiced",type:"Liability"},{code:"2200",name:"Output GST payable",type:"Liability"},{code:"2300",name:"Customer deposits and refunds",type:"Liability"},{code:"3000",name:"Opening balance equity",type:"Equity"},{code:"4000",name:"Workspace revenue",type:"Income"},{code:"5100",name:"Operating expenses",type:"Expense"}];
export function balanced(lines:LedgerLine[]){return lines.length>=2&&lines.every(x=>Number.isFinite(x.debit)&&Number.isFinite(x.credit)&&x.debit>=0&&x.credit>=0&&!(x.debit>0&&x.credit>0))&&new Set(lines.map(x=>x.accountCode)).size===lines.length&&lines.some(x=>x.debit>0)&&lines.some(x=>x.credit>0)&&Math.abs(lines.reduce((n,x)=>n+x.debit,0)-lines.reduce((n,x)=>n+x.credit,0))<0.001;}
export function makeJournal(sourceId:string,memo:string,lines:LedgerLine[],sequence:number,dimensions?:LedgerDimensions):JournalEntry{if(!sourceId.trim()||!memo.trim())throw new Error("Journal source and memo are required.");if(!balanced(lines))throw new Error("Journal must contain valid, balanced debit and credit lines with unique accounts.");if(lines.some(x=>!ledgerAccounts.some(a=>a.code===x.accountCode)))throw new Error("Journal contains an unknown account.");if(dimensions&&(!dimensions.legalEntityId.trim()||(dimensions.propertyId!==null&&!dimensions.propertyId.trim())))throw new Error("Journal dimensions are invalid.");return{id:"CS-JE-"+String(sequence).padStart(5,"0"),sourceId,memo,date:new Date().toISOString(),status:"Posted",lines:lines.map(x=>({...x})),...(dimensions?{dimensions:{...dimensions}}:{})};}
export function accountBalances(entries:JournalEntry[]){return ledgerAccounts.map(account=>{const lines=entries.flatMap(entry=>entry.lines.filter(line=>line.accountCode===account.code));const debit=lines.reduce((n,x)=>n+x.debit,0),credit=lines.reduce((n,x)=>n+x.credit,0);const debitNormal=account.type==="Asset"||account.type==="Expense";return{...account,debit,credit,balance:debitNormal?debit-credit:credit-debit};});}

export type TrialBalanceRow = LedgerAccount & { debitMovement: number; creditMovement: number; debitBalance: number; creditBalance: number };
export function trialBalance(entries: JournalEntry[], asOfDate: string): TrialBalanceRow[] {
  const included = entries.filter(entry => entry.date.slice(0, 10) <= asOfDate);
  return accountBalances(included).map(account => ({
    code: account.code,
    name: account.name,
    type: account.type,
    debitMovement: account.debit,
    creditMovement: account.credit,
    debitBalance: account.type === "Asset" || account.type === "Expense" ? Math.max(0, account.balance) : Math.max(0, -account.balance),
    creditBalance: account.type === "Asset" || account.type === "Expense" ? Math.max(0, -account.balance) : Math.max(0, account.balance),
  }));
}
export type IncomeStatementRow = LedgerAccount & { amount: number };
export function incomeStatement(entries: JournalEntry[], period: string): IncomeStatementRow[] {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) return [];
  return ledgerAccounts.filter(account => account.type === "Income" || account.type === "Expense").map(account => {
    const lines = entries.filter(entry => entry.date.slice(0, 7) === period).flatMap(entry => entry.lines.filter(line => line.accountCode === account.code));
    const debit = lines.reduce((sum, line) => sum + line.debit, 0);
    const credit = lines.reduce((sum, line) => sum + line.credit, 0);
    return { ...account, amount: account.type === "Income" ? credit - debit : debit - credit };
  });
}

export type BalanceSheetSection = { assets: TrialBalanceRow[]; liabilities: TrialBalanceRow[]; equity: TrialBalanceRow[]; retainedEarnings: number; totalAssets: number; totalLiabilities: number; totalEquity: number; balanced: boolean };
export function balanceSheet(entries: JournalEntry[], asOfDate: string): BalanceSheetSection {
  const rows = trialBalance(entries, asOfDate);
  const assets = rows.filter(account => account.type === "Asset");
  const liabilities = rows.filter(account => account.type === "Liability");
  const equity = rows.filter(account => account.type === "Equity");
  const retainedEarnings = rows.filter(account => account.type === "Income" || account.type === "Expense").reduce((sum, account) => sum + account.creditBalance - account.debitBalance, 0);
  const totalAssets = assets.reduce((sum, account) => sum + account.debitBalance - account.creditBalance, 0);
  const totalLiabilities = liabilities.reduce((sum, account) => sum + account.creditBalance - account.debitBalance, 0);
  const totalEquity = equity.reduce((sum, account) => sum + account.creditBalance - account.debitBalance, 0) + retainedEarnings;
  return { assets, liabilities, equity, retainedEarnings, totalAssets, totalLiabilities, totalEquity, balanced: Math.abs(totalAssets - totalLiabilities - totalEquity) < 0.001 };
}

export function openingBalanceLines(accountCode: string, amount: number): LedgerLine[] {
  const account = ledgerAccounts.find(item => item.code === accountCode);
  if (!account || account.code === "3000" || account.type === "Income" || account.type === "Expense") throw new Error("Choose a balance-sheet account other than opening balance equity.");
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Opening balance must be a positive finite amount.");
  return account.type === "Asset"
    ? [{ accountCode, debit: amount, credit: 0 }, { accountCode: "3000", debit: 0, credit: amount }]
    : [{ accountCode: "3000", debit: amount, credit: 0 }, { accountCode, debit: 0, credit: amount }];
}

export function filterJournalEntries(entries: JournalEntry[], legalEntityId: string | "all", propertyId: string | "all" = "all"): JournalEntry[] {
  return entries.filter(entry => {
    if (legalEntityId !== "all" && entry.dimensions?.legalEntityId !== legalEntityId) return false;
    if (propertyId !== "all" && entry.dimensions?.propertyId !== propertyId) return false;
    return true;
  });
}
