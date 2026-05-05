// ============================================================
// FinanceFlow - Comprehensive Accounting Type System
// Complete chart of accounts with all account types
// ============================================================

export type AccountCategory = 'activo' | 'pasivo' | 'patrimonio' | 'ingreso' | 'gasto' | 'orden';
export type AccountSubCategory =
  | 'activo_corriente' | 'activo_no_corriente'
  | 'pasivo_corriente' | 'pasivo_no_corriente'
  | 'patrimonio_capital' | 'patrimonio_resultado'
  | 'ingreso_operativo' | 'ingreso_no_operativo'
  | 'gasto_operativo' | 'gasto_no_operativo'
  | 'orden_deudora' | 'orden_acreedora';
export type AccountType = 'real' | 'nominal' | 'orden';
export type DebitCreditSide = 'debe' | 'haber';

export interface Account {
  code: string;
  name: string;
  category: AccountCategory;
  subCategory: AccountSubCategory;
  type: AccountType;
  normalSide: DebitCreditSide; // Which side increases the account
  description: string;
  isContra: boolean; // Is this a contra account?
  parentCode?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  description: string;
  lines: JournalLine[];
  isBalanced: boolean;
}

export interface JournalLine {
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
}

export interface LedgerEntry {
  date: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface LedgerAccount {
  accountCode: string;
  accountName: string;
  entries: LedgerEntry[];
  totalDebit: number;
  totalCredit: number;
  finalBalance: number;
  balanceType: 'deudor' | 'acreedor';
}

export interface TrialBalanceRow {
  accountCode: string;
  accountName: string;
  sumDebit: number;
  sumCredit: number;
  debitBalance: number;
  creditBalance: number;
}

export interface IncomeStatement {
  revenue: { accountCode: string; accountName: string; amount: number }[];
  costOfSales: { accountCode: string; accountName: string; amount: number }[];
  grossProfit: number;
  operatingExpenses: { accountCode: string; accountName: string; amount: number }[];
  operatingIncome: number;
  otherIncome: { accountCode: string; accountName: string; amount: number }[];
  otherExpenses: { accountCode: string; accountName: string; amount: number }[];
  netIncome: number;
}

export interface BalanceSheet {
  currentAssets: { accountCode: string; accountName: string; amount: number }[];
  nonCurrentAssets: { accountCode: string; accountName: string; amount: number }[];
  totalAssets: number;
  currentLiabilities: { accountCode: string; accountName: string; amount: number }[];
  nonCurrentLiabilities: { accountCode: string; accountName: string; amount: number }[];
  totalLiabilities: number;
  equity: { accountCode: string; accountName: string; amount: number }[];
  retainedEarnings: number;
  netIncome: number;
  totalEquity: number;
  totalLiabilitiesAndEquity: number;
  isBalanced: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
  entries?: JournalLine[];
}

export interface ParsedTransaction {
  description: string;
  lines: JournalLine[];
  confidence: number;
  notes: string[];
}
