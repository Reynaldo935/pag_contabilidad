// ============================================================
// FinanceFlow - Core Accounting Engine
// Handles all accounting logic: Debe/Haber, Journal, Ledger,
// Trial Balance, Income Statement, Balance Sheet
// ============================================================

import {
  Account,
  JournalEntry,
  JournalLine,
  LedgerAccount,
  LedgerEntry,
  TrialBalanceRow,
  IncomeStatement,
  BalanceSheet,
  ParsedTransaction,
} from './types';
import {
  CHART_OF_ACCOUNTS,
  ACCOUNT_BY_CODE,
  resolveAccountName,
  createCustomAccount,
} from './accounts';

let customAccounts: Account[] = [];

export function getAllAccounts(): Account[] {
  return [...CHART_OF_ACCOUNTS, ...customAccounts];
}

export function findAccount(nameOrCode: string): Account | null {
  // Try by code
  if (ACCOUNT_BY_CODE[nameOrCode]) return ACCOUNT_BY_CODE[nameOrCode];
  
  // Check custom accounts
  const customMatch = customAccounts.find(a => a.code === nameOrCode || a.name.toLowerCase() === nameOrCode.toLowerCase());
  if (customMatch) return customMatch;
  
  // Try by name resolution
  return resolveAccountName(nameOrCode);
}

export function addCustomAccount(name: string, category: Account['category']): Account {
  const existing = findAccount(name);
  if (existing) return existing;
  
  const newAccount = createCustomAccount(name, category);
  customAccounts.push(newAccount);
  return newAccount;
}

// Determine if an account increases on Debit or Credit side
export function getIncreaseSide(account: Account): 'debe' | 'haber' {
  return account.normalSide;
}

// Apply the fundamental accounting rule
export function applyAccountingRule(
  account: Account,
  amount: number,
  isIncrease: boolean
): { debit: number; credit: number } {
  const increaseSide = getIncreaseSide(account);
  
  if (isIncrease) {
    return increaseSide === 'debe'
      ? { debit: amount, credit: 0 }
      : { debit: 0, credit: amount };
  } else {
    return increaseSide === 'debe'
      ? { debit: 0, credit: amount }
      : { debit: amount, credit: 0 };
  }
}

// Verify that a set of journal lines balances (total debits = total credits)
export function isBalanced(lines: JournalLine[]): boolean {
  const totalDebit = lines.reduce((sum, l) => sum + l.debit, 0);
  const totalCredit = lines.reduce((sum, l) => sum + l.credit, 0);
  return Math.abs(totalDebit - totalCredit) < 0.01;
}

// Generate Ledger (T-accounts) from journal entries
export function generateLedger(entries: JournalEntry[]): LedgerAccount[] {
  const ledgerMap = new Map<string, LedgerAccount>();
  
  for (const entry of entries) {
    for (const line of entry.lines) {
      if (!ledgerMap.has(line.accountCode)) {
        ledgerMap.set(line.accountCode, {
          accountCode: line.accountCode,
          accountName: line.accountName,
          entries: [],
          totalDebit: 0,
          totalCredit: 0,
          finalBalance: 0,
          balanceType: 'deudor',
        });
      }
      
      const ledger = ledgerMap.get(line.accountCode)!;
      const prevBalance = ledger.entries.length > 0
        ? ledger.entries[ledger.entries.length - 1].balance
        : 0;
      
      const account = findAccount(line.accountCode);
      const newBalance = account && account.normalSide === 'debe'
        ? prevBalance + line.debit - line.credit
        : prevBalance - line.debit + line.credit;
      
      ledger.entries.push({
        date: entry.date,
        description: entry.description,
        debit: line.debit,
        credit: line.credit,
        balance: newBalance,
      });
      
      ledger.totalDebit += line.debit;
      ledger.totalCredit += line.credit;
      ledger.finalBalance = newBalance;
      ledger.balanceType = newBalance >= 0 ? 'deudor' : 'acreedor';
    }
  }
  
  return Array.from(ledgerMap.values());
}

// Generate Trial Balance from journal entries
export function generateTrialBalance(entries: JournalEntry[]): TrialBalanceRow[] {
  const ledger = generateLedger(entries);
  
  return ledger.map(l => ({
    accountCode: l.accountCode,
    accountName: l.accountName,
    sumDebit: l.totalDebit,
    sumCredit: l.totalCredit,
    debitBalance: l.finalBalance > 0 ? l.finalBalance : 0,
    creditBalance: l.finalBalance < 0 ? Math.abs(l.finalBalance) : 0,
  }));
}

// Generate Income Statement
export function generateIncomeStatement(entries: JournalEntry[]): IncomeStatement {
  const ledger = generateLedger(entries);
  
  const revenue: IncomeStatement['revenue'] = [];
  const costOfSales: IncomeStatement['costOfSales'] = [];
  const operatingExpenses: IncomeStatement['operatingExpenses'] = [];
  const otherIncome: IncomeStatement['otherIncome'] = [];
  const otherExpenses: IncomeStatement['otherExpenses'] = [];
  
  for (const l of ledger) {
    const account = findAccount(l.accountCode);
    if (!account) continue;
    
    const balance = Math.abs(l.finalBalance);
    
    if (account.category === 'ingreso') {
      if (account.subCategory === 'ingreso_operativo' && !account.isContra) {
        revenue.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      } else if (account.subCategory === 'ingreso_no_operativo' && !account.isContra) {
        otherIncome.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      } else if (account.isContra) {
        // Contra revenue reduces revenue
        revenue.push({ accountCode: l.accountCode, accountName: l.accountName, amount: -balance });
      }
    }
    
    if (account.category === 'gasto') {
      if (['7101', '7102', '7106'].includes(l.accountCode) || 
          account.name.includes('Costo') || account.name.includes('Compra') || account.name.includes('Flete')) {
        if (!account.isContra) {
          costOfSales.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
        }
      } else if (account.subCategory === 'gasto_operativo') {
        operatingExpenses.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      } else if (account.subCategory === 'gasto_no_operativo') {
        otherExpenses.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      }
    }
  }
  
  const totalRevenue = revenue.reduce((s, r) => s + r.amount, 0);
  const totalCostOfSales = costOfSales.reduce((s, r) => s + r.amount, 0);
  const grossProfit = totalRevenue - totalCostOfSales;
  const totalOperatingExpenses = operatingExpenses.reduce((s, r) => s + r.amount, 0);
  const operatingIncome = grossProfit - totalOperatingExpenses;
  const totalOtherIncome = otherIncome.reduce((s, r) => s + r.amount, 0);
  const totalOtherExpenses = otherExpenses.reduce((s, r) => s + r.amount, 0);
  const netIncome = operatingIncome + totalOtherIncome - totalOtherExpenses;
  
  return {
    revenue,
    costOfSales,
    grossProfit,
    operatingExpenses,
    operatingIncome,
    otherIncome,
    otherExpenses,
    netIncome,
  };
}

// Generate Balance Sheet
export function generateBalanceSheet(entries: JournalEntry[]): BalanceSheet {
  const ledger = generateLedger(entries);
  const incomeStatement = generateIncomeStatement(entries);
  
  const currentAssets: BalanceSheet['currentAssets'] = [];
  const nonCurrentAssets: BalanceSheet['nonCurrentAssets'] = [];
  const currentLiabilities: BalanceSheet['currentLiabilities'] = [];
  const nonCurrentLiabilities: BalanceSheet['nonCurrentLiabilities'] = [];
  const equity: BalanceSheet['equity'] = [];
  
  for (const l of ledger) {
    const account = findAccount(l.accountCode);
    if (!account) continue;
    
    const balance = Math.abs(l.finalBalance);
    
    if (account.category === 'activo') {
      if (account.subCategory === 'activo_corriente') {
        if (account.isContra) {
          currentAssets.push({ accountCode: l.accountCode, accountName: l.accountName, amount: -balance });
        } else {
          currentAssets.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
        }
      } else if (account.subCategory === 'activo_no_corriente') {
        if (account.isContra) {
          nonCurrentAssets.push({ accountCode: l.accountCode, accountName: l.accountName, amount: -balance });
        } else {
          nonCurrentAssets.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
        }
      }
    }
    
    if (account.category === 'pasivo') {
      if (account.subCategory === 'pasivo_corriente') {
        currentLiabilities.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      } else if (account.subCategory === 'pasivo_no_corriente') {
        nonCurrentLiabilities.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
      }
    }
    
    if (account.category === 'patrimonio') {
      equity.push({ accountCode: l.accountCode, accountName: l.accountName, amount: balance });
    }
  }
  
  const totalCurrentAssets = currentAssets.reduce((s, a) => s + a.amount, 0);
  const totalNonCurrentAssets = nonCurrentAssets.reduce((s, a) => s + a.amount, 0);
  const totalAssets = totalCurrentAssets + totalNonCurrentAssets;
  
  const totalCurrentLiabilities = currentLiabilities.reduce((s, l) => s + l.amount, 0);
  const totalNonCurrentLiabilities = nonCurrentLiabilities.reduce((s, l) => s + l.amount, 0);
  const totalLiabilities = totalCurrentLiabilities + totalNonCurrentLiabilities;
  
  const retainedEarnings = equity.find(e => e.accountName === 'Utilidades retenidas')?.amount || 0;
  const totalEquityBeforeIncome = equity.reduce((s, e) => s + e.amount, 0);
  const totalEquity = totalEquityBeforeIncome + incomeStatement.netIncome;
  
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;
  
  return {
    currentAssets,
    nonCurrentAssets,
    totalAssets,
    currentLiabilities,
    nonCurrentLiabilities,
    totalLiabilities,
    equity,
    retainedEarnings,
    netIncome: incomeStatement.netIncome,
    totalEquity,
    totalLiabilitiesAndEquity,
    isBalanced: Math.abs(totalAssets - totalLiabilitiesAndEquity) < 0.01,
  };
}

// Simple local parser for common accounting phrases (fallback when LLM is unavailable)
export function parseTransactionLocal(text: string): ParsedTransaction {
  const lines: JournalLine[] = [];
  const notes: string[] = [];
  const today = new Date().toISOString().slice(0, 10);
  
  const t = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  function extraerMonto(str: string): number {
    const match = str.match(/(?:c\$|€|\$|por\s+)?([\d,]+\.?\d*)/);
    return match ? parseFloat(match[1].replace(/,/g, '')) : 0;
  }
  
  function addLine(name: string, debit: number, credit: number) {
    const account = findAccount(name);
    if (account) {
      lines.push({ accountCode: account.code, accountName: account.name, debit, credit });
    } else {
      // Auto-create the account
      const cat = debit > credit ? 'activo' : 'pasivo';
      const newAcc = addCustomAccount(name, cat);
      lines.push({ accountCode: newAcc.code, accountName: newAcc.name, debit, credit });
      notes.push(`Se creó automáticamente la cuenta: ${newAcc.name}`);
    }
  }
  
  // Split by sentences
  const sentences = text.split(/\n|(?<=\.)\s+/).filter(s => s.trim().length > 3);
  
  for (const sentence of sentences) {
    const s = sentence.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const monto = extraerMonto(sentence);
    if (monto === 0) continue;
    
    // Saldos iniciales pattern: "Caja: 50000" or "Caja 50,000"
    const saldoMatch = sentence.match(/([A-Za-záéíóúñÑ\s]+?)[\s:]+(?:C\$|€|\$)?\s*([\d,]+\.?\d*)/);
    if (saldoMatch && !s.includes('compr') && !s.includes('vend') && !s.includes('pag') && !s.includes('cobr') && !s.includes('recib')) {
      const accName = saldoMatch[1].trim();
      const acc = findAccount(accName);
      if (acc) {
        const increaseSide = getIncreaseSide(acc);
        if (increaseSide === 'debe') {
          addLine(acc.name, monto, 0);
        } else {
          addLine(acc.name, 0, monto);
        }
      }
      continue;
    }
    
    // "compro mercaderia y pago con cheque/CK"
    if ((s.includes('compr') && (s.includes('cheque') || s.includes('ck'))) || 
        (s.includes('pag') && s.includes('cheque') && s.includes('mercad'))) {
      addLine('Mercancías', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Compra de mercancía con cheque → Inventario ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "compro mercaderia y firmo un pagare"
    if (s.includes('compr') && (s.includes('pagare') || s.includes('pagaré'))) {
      addLine('Mercancías', monto, 0);
      addLine('Documentos por pagar', 0, monto);
      notes.push('Compra de mercancía con pagaré → Inventario ↑ (Debe), Doc. por pagar ↑ (Haber)');
      continue;
    }
    
    // "compro mercancia al credito"
    if (s.includes('compr') && (s.includes('credito') || s.includes('crédito'))) {
      addLine('Mercancías', monto, 0);
      addLine('Proveedores', 0, monto);
      notes.push('Compra de mercancía al crédito → Inventario ↑ (Debe), Proveedores ↑ (Haber)');
      continue;
    }
    
    // "compro mercancia al contado"
    if (s.includes('compr') && (s.includes('contado'))) {
      addLine('Mercancías', monto, 0);
      addLine('Caja', 0, monto);
      notes.push('Compra de mercancía al contado → Inventario ↑ (Debe), Caja ↓ (Haber)');
      continue;
    }
    
    // "ventas de contado"
    if (s.includes('ventas de contado') || s.includes('venta de contado') || (s.includes('vend') && s.includes('contado'))) {
      addLine('Caja', monto, 0);
      addLine('Ventas', 0, monto);
      notes.push('Venta de contado → Caja ↑ (Debe), Ventas ↑ (Haber)');
      continue;
    }
    
    // "ventas a credito"
    if (s.includes('ventas a credito') || s.includes('venta a credito') || s.includes('ventas a cr') || (s.includes('vend') && (s.includes('credito') || s.includes('crédito')))) {
      addLine('Clientes', monto, 0);
      addLine('Ventas', 0, monto);
      notes.push('Venta a crédito → Clientes ↑ (Debe), Ventas ↑ (Haber)');
      continue;
    }
    
    // "pagamos gastos de ventas con cheque"
    if ((s.includes('gastos de vent') || s.includes('gasto de vent')) && (s.includes('cheque') || s.includes('ck'))) {
      addLine('Gastos de ventas', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Gasto de venta con cheque → Gasto ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "pagamos gastos de administracion con cheque"
    if ((s.includes('gastos de admin') || s.includes('gasto de admin')) && (s.includes('cheque') || s.includes('ck'))) {
      addLine('Gastos de administración', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Gasto administrativo con cheque → Gasto ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "nota de debito/ND por comision"
    if (s.includes('nota de debito') || s.includes('n/d') || (s.includes('nd') && s.includes('banco'))) {
      addLine('Gastos financieros', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Nota de débito bancaria → Gasto financiero ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "nota de credito/NC por intereses"
    if (s.includes('nota de credito') || s.includes('n/c') || (s.includes('nc') && s.includes('banco'))) {
      addLine('Bancos', monto, 0);
      addLine('Ingresos financieros', 0, monto);
      notes.push('Nota de crédito bancaria → Bancos ↑ (Debe), Ingreso financiero ↑ (Haber)');
      continue;
    }
    
    // "compro chequera"
    if (s.includes('chequera')) {
      addLine('Gastos financieros', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Chequera bancaria → Gasto financiero ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "cliente puso X pesos en caja con un cheque"
    if (s.includes('cliente') && s.includes('caja') && (s.includes('cheque') || s.includes('ck'))) {
      addLine('Caja', monto, 0);
      addLine('Clientes', 0, monto);
      notes.push('Cobro a cliente con cheque → Caja ↑ (Debe), Clientes ↓ (Haber)');
      continue;
    }
    
    // "cliente puso X pesos con un pagare al banco"
    if (s.includes('cliente') && (s.includes('pagare') || s.includes('pagaré'))) {
      addLine('Documentos por cobrar', monto, 0);
      addLine('Clientes', 0, monto);
      notes.push('Cliente firmó pagaré → Doc. por cobrar ↑ (Debe), Clientes ↓ (Haber)');
      continue;
    }
    
    // "clientes compraron mercancia"
    if (s.includes('cliente') && s.includes('compr')) {
      addLine('Clientes', monto, 0);
      addLine('Ventas', 0, monto);
      notes.push('Venta a clientes → Clientes ↑ (Debe), Ventas ↑ (Haber)');
      continue;
    }
    
    // "mercancia costo X" / Costo de ventas
    if (s.includes('mercanc') && (s.includes('costo') || s.includes('cost'))) {
      addLine('Costo de ventas', monto, 0);
      addLine('Inventario', 0, monto);
      notes.push('Costo de mercancía vendida → Costo ↑ (Debe), Inventario ↓ (Haber)');
      continue;
    }
    
    // "se pagan sueldos"
    if (s.includes('sueldo') || s.includes('salario') || s.includes('nomina') || s.includes('nómina')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Sueldos y salarios', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Sueldos y salarios', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de sueldos → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se paga renta/alquiler"
    if (s.includes('renta') || s.includes('alquiler') || s.includes('arriendo')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Renta del local', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Renta del local', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de renta → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se compraron terrenos/edificios"
    if (s.includes('terreno') && (s.includes('compr') || s.includes('adquir'))) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Terrenos', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Terrenos', monto, 0);
        addLine('Documentos por pagar', 0, monto);
      }
      notes.push('Adquisición de terreno → Activo ↑ (Debe), Recurso ↓ o Pasivo ↑ (Haber)');
      continue;
    }
    
    // "se pagan servicios publicos"
    if (s.includes('servicio') && (s.includes('publico') || s.includes('luz') || s.includes('agua') || s.includes('telefono') || s.includes('teléfono') || s.includes('internet'))) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Servicios públicos', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Servicios públicos', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de servicios → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se pagan intereses"
    if (s.includes('interes') && (s.includes('pag') || s.includes('gasto'))) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Gastos financieros', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Gastos financieros', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de intereses → Gasto financiero ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se recibe un prestamo del banco"
    if (s.includes('prestamo') || s.includes('préstamo') || s.includes('credito') || s.includes('crédito')) {
      if (s.includes('banco')) {
        addLine('Bancos', monto, 0);
        addLine('Préstamos bancarios LP', 0, monto);
      } else {
        addLine('Caja', monto, 0);
        addLine('Documentos por pagar', 0, monto);
      }
      notes.push('Préstamo recibido → Efectivo ↑ (Debe), Pasivo ↑ (Haber)');
      continue;
    }
    
    // "deposito en el banco"
    if (s.includes('deposit') && s.includes('banco')) {
      addLine('Bancos', monto, 0);
      addLine('Caja', 0, monto);
      notes.push('Depósito bancario → Bancos ↑ (Debe), Caja ↓ (Haber)');
      continue;
    }
    
    // "retiro del banco"
    if (s.includes('retir') && s.includes('banco')) {
      addLine('Caja', monto, 0);
      addLine('Bancos', 0, monto);
      notes.push('Retiro bancario → Caja ↑ (Debe), Bancos ↓ (Haber)');
      continue;
    }
    
    // "se pagaron impuestos"
    if (s.includes('impuesto') || s.includes('iva') || s.includes('isr')) {
      addLine('Impuestos por pagar', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de impuestos → Pasivo ↓ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se compraron acciones/inversiones"
    if (s.includes('inversion') || s.includes('accion')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Inversiones temporales', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Inversiones temporales', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Inversión en valores → Inversión ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se compro equipo de transporte/vehiculo"
    if (s.includes('vehiculo') || s.includes('transporte') || s.includes('auto') || s.includes('carro')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Equipo de transporte', monto, 0);
        addLine('Bancos', 0, monto);
      } else if (s.includes('pagare') || s.includes('pagaré') || s.includes('credito') || s.includes('crédito')) {
        addLine('Equipo de transporte', monto, 0);
        addLine('Documentos por pagar', 0, monto);
      } else {
        addLine('Equipo de transporte', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Adquisición de vehículo → Activo ↑ (Debe), Recurso ↓ o Pasivo ↑ (Haber)');
      continue;
    }
    
    // "se pago publicidad"
    if (s.includes('publicidad') || s.includes('propaganda')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Gastos de publicidad', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Gastos de publicidad', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Gasto publicidad → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se pago seguro"
    if (s.includes('seguro')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Seguros', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Seguros', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de seguro → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "cobramos a clientes"
    if ((s.includes('cobr') || s.includes('recib')) && s.includes('cliente')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', monto, 0);
        addLine('Clientes', 0, monto);
      } else {
        addLine('Caja', monto, 0);
        addLine('Clientes', 0, monto);
      }
      notes.push('Cobro a clientes → Efectivo ↑ (Debe), Clientes ↓ (Haber)');
      continue;
    }
    
    // "pagamos a proveedores"
    if (s.includes('pag') && s.includes('proveedor')) {
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Proveedores', monto, 0);
        addLine('Bancos', 0, monto);
      } else {
        addLine('Proveedores', monto, 0);
        addLine('Caja', 0, monto);
      }
      notes.push('Pago a proveedores → Proveedores ↓ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se constituye la empresa con capital de X"
    if (s.includes('capital') || s.includes('constituy') || s.includes('aport')) {
      if (s.includes('banco') || s.includes('cheque')) {
        addLine('Bancos', monto, 0);
        addLine('Capital', 0, monto);
      } else {
        addLine('Caja', monto, 0);
        addLine('Capital', 0, monto);
      }
      notes.push('Aportación de capital → Efectivo ↑ (Debe), Capital ↑ (Haber)');
      continue;
    }
    
    // "se compraron suministros/papeleria"
    if (s.includes('suministro') || s.includes('papeleria') || s.includes('útil')) {
      addLine('Suministros', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Compra de suministros → Activo ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se devolvio mercancia al proveedor"
    if (s.includes('devolv') && s.includes('proveedor')) {
      addLine('Proveedores', monto, 0);
      addLine('Devoluciones sobre compras', 0, monto);
      notes.push('Devolución a proveedores → Proveedores ↓ (Debe), Devolución ↑ (Haber)');
      continue;
    }
    
    // "cliente devolvio mercancia"
    if (s.includes('devolv') && s.includes('cliente')) {
      addLine('Devoluciones sobre ventas', monto, 0);
      addLine('Clientes', 0, monto);
      notes.push('Devolución de cliente → Devolución ↑ (Debe), Clientes ↓ (Haber)');
      continue;
    }
    
    // "se pagaron comisiones a vendedores"
    if (s.includes('comision') && s.includes('vend')) {
      addLine('Comisiones de ventas', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de comisiones → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "se pagaron honorarios"
    if (s.includes('honorario') || s.includes('servicio profesional')) {
      addLine('Gastos de administración', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Pago de honorarios → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "gastos de mantenimiento / reparacion"
    if (s.includes('mantenimiento') || s.includes('reparacion') || s.includes('reparación')) {
      addLine('Mantenimiento y reparaciones', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Gasto de mantenimiento → Gasto ↑ (Debe), Efectivo ↓ (Haber)');
      continue;
    }
    
    // "depreciacion"
    if (s.includes('depreciac')) {
      if (s.includes('edificio')) {
        addLine('Depreciación de edificios', monto, 0);
        addLine('Depreciación acumulada de edificios', 0, monto);
      } else if (s.includes('maquinaria')) {
        addLine('Depreciación de maquinaria', monto, 0);
        addLine('Depreciación acumulada de maquinaria', 0, monto);
      } else if (s.includes('transporte') || s.includes('vehiculo')) {
        addLine('Depreciación de equipo de transporte', monto, 0);
        addLine('Depreciación acumulada de transporte', 0, monto);
      } else if (s.includes('computo') || s.includes('cómputo')) {
        addLine('Depreciación de equipo de cómputo', monto, 0);
        addLine('Depreciación acumulada equipo cómputo', 0, monto);
      } else {
        addLine('Depreciación de equipo de oficina', monto, 0);
        addLine('Depreciación acumulada equipo oficina', 0, monto);
      }
      notes.push('Registro de depreciación → Gasto ↑ (Debe), Dep. acumulada ↑ (Haber)');
      continue;
    }
    
    // "amortizacion"
    if (s.includes('amortizac')) {
      addLine('Amortización de gastos de instalación', monto, 0);
      addLine('Amortización acumulada intangibles', 0, monto);
      notes.push('Registro de amortización → Gasto ↑ (Debe), Amort. acumulada ↑ (Haber)');
      continue;
    }
    
    // "se adquirio un edificio" 
    if (s.includes('edificio') && (s.includes('compr') || s.includes('adquir'))) {
      addLine('Edificios', monto, 0);
      if (s.includes('hipoteca')) {
        addLine('Hipotecas por pagar', 0, monto);
      } else if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else if (s.includes('pagare') || s.includes('pagaré') || s.includes('credito') || s.includes('crédito')) {
        addLine('Documentos por pagar', 0, monto);
      } else {
        addLine('Caja', 0, monto);
      }
      notes.push('Adquisición de edificio → Activo ↑ (Debe), Recurso ↓ o Pasivo ↑ (Haber)');
      continue;
    }
    
    // "se adquirio maquinaria"
    if (s.includes('maquinaria') || s.includes('equipo')) {
      addLine('Maquinaria y equipo', monto, 0);
      if (s.includes('cheque') || s.includes('ck') || s.includes('banco')) {
        addLine('Bancos', 0, monto);
      } else {
        addLine('Documentos por pagar', 0, monto);
      }
      notes.push('Adquisición de maquinaria → Activo ↑ (Debe), Recurso ↓ o Pasivo ↑ (Haber)');
      continue;
    }
    
    // "se cobro intereses"
    if (s.includes('cobr') && s.includes('interes')) {
      if (s.includes('banco') || s.includes('cheque')) {
        addLine('Bancos', monto, 0);
      } else {
        addLine('Caja', monto, 0);
      }
      addLine('Ingresos financieros', 0, monto);
      notes.push('Cobro de intereses → Efectivo ↑ (Debe), Ingreso financiero ↑ (Haber)');
      continue;
    }
    
    // "se cobraron comisiones"
    if (s.includes('cobr') && s.includes('comision')) {
      if (s.includes('banco') || s.includes('cheque')) {
        addLine('Bancos', monto, 0);
      } else {
        addLine('Caja', monto, 0);
      }
      addLine('Comisiones percibidas', 0, monto);
      notes.push('Cobro de comisiones → Efectivo ↑ (Debe), Ingreso ↑ (Haber)');
      continue;
    }
  }
  
  return {
    description: text,
    lines,
    confidence: lines.length > 0 ? 0.85 : 0,
    notes,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
  }).format(amount);
}
