// ============================================================
// FinanceFlow - PDF Export API Route
// Generates professional PDF with all accounting reports
// ============================================================

import { NextRequest, NextResponse } from 'next/server';
import { JournalEntry } from '@/lib/accounting/types';

export async function POST(request: NextRequest) {
  try {
    const { entries, title } = await request.json() as { entries: JournalEntry[], title: string };
    
    if (!entries || !Array.isArray(entries)) {
      return NextResponse.json({ error: 'Journal entries are required' }, { status: 400 });
    }

    // Import accounting engine functions
    const { generateLedger, generateTrialBalance, generateIncomeStatement, generateBalanceSheet, formatCurrency } = await import('@/lib/accounting/engine');
    
    const ledger = generateLedger(entries);
    const trialBalance = generateTrialBalance(entries);
    const incomeStatement = generateIncomeStatement(entries);
    const balanceSheet = generateBalanceSheet(entries);

    // Generate HTML for PDF
    const html = generatePDFHTML({
      title: title || 'FinanceFlow - Reporte Contable',
      entries,
      ledger,
      trialBalance,
      incomeStatement,
      balanceSheet,
      formatCurrency,
    });

    return new NextResponse(html, {
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
      },
    });
  } catch (error) {
    console.error('PDF API error:', error);
    return NextResponse.json(
      { error: 'Error generating PDF', details: String(error) },
      { status: 500 }
    );
  }
}

function generatePDFHTML(data: {
  title: string;
  entries: JournalEntry[];
  ledger: ReturnType<typeof import('@/lib/accounting/engine').generateLedger>;
  trialBalance: ReturnType<typeof import('@/lib/accounting/engine').generateTrialBalance>;
  incomeStatement: ReturnType<typeof import('@/lib/accounting/engine').generateIncomeStatement>;
  balanceSheet: ReturnType<typeof import('@/lib/accounting/engine').generateBalanceSheet>;
  formatCurrency: (n: number) => string;
}): string {
  const { title, entries, ledger, trialBalance, incomeStatement, balanceSheet, formatCurrency: fc } = data;
  
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${title}</title>
<style>
  @page { size: A4; margin: 15mm; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #1a1a1a; line-height: 1.5; font-size: 10pt; }
  h1 { font-size: 20pt; color: #1E90FF; text-align: center; margin-bottom: 8pt; border-bottom: 3px solid #1E90FF; padding-bottom: 8pt; }
  h2 { font-size: 14pt; color: #1E90FF; margin-top: 20pt; margin-bottom: 10pt; border-bottom: 2px solid #87CEEB; padding-bottom: 4pt; }
  h3 { font-size: 11pt; color: #333; margin-top: 12pt; margin-bottom: 6pt; }
  .section { page-break-inside: avoid; margin-bottom: 16pt; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 10pt; font-size: 9pt; }
  th { background: #1E90FF; color: #fff; padding: 6pt 8pt; text-align: left; font-weight: 600; }
  td { padding: 4pt 8pt; border: 1px solid #ddd; }
  tr:nth-child(even) td { background: #f8f9fa; }
  .amount { text-align: right; font-variant-numeric: tabular-nums; }
  .total-row td { font-weight: 700; background: #e6f2f9 !important; border-top: 2px solid #1E90FF; }
  .balanced { color: #2ECC71; font-weight: 700; }
  .unbalanced { color: #FF6B6B; font-weight: 700; }
  .subtitle { color: #666; font-size: 9pt; text-align: center; margin-bottom: 16pt; }
  .page-break { page-break-before: always; }
  .kpi { display: inline-block; width: 30%; text-align: center; padding: 10pt; margin: 4pt; background: #f0f8ff; border-radius: 8pt; border-top: 3px solid #1E90FF; }
  .kpi .label { font-size: 8pt; color: #666; }
  .kpi .value { font-size: 16pt; font-weight: 700; color: #1E90FF; }
  .entry-block { margin-bottom: 8pt; border-left: 3px solid #87CEEB; padding-left: 8pt; }
  .entry-date { font-weight: 600; color: #1E90FF; }
</style>
</head>
<body>

<h1>${title}</h1>
<p class="subtitle">Generado el ${new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

<!-- KPIs -->
<div style="text-align:center;margin-bottom:20pt">
  <div class="kpi"><div class="label">Total Activo</div><div class="value">${fc(balanceSheet.totalAssets)}</div></div>
  <div class="kpi"><div class="label">Total Pasivo</div><div class="value">${fc(balanceSheet.totalLiabilities)}</div></div>
  <div class="kpi"><div class="label">Patrimonio</div><div class="value">${fc(balanceSheet.totalEquity)}</div></div>
  <div class="kpi"><div class="label">Utilidad Neta</div><div class="value">${fc(incomeStatement.netIncome)}</div></div>
</div>

<!-- LIBRO DIARIO -->
<h2>📓 Libro Diario</h2>
<div class="section">
<table>
<thead><tr><th>Fecha</th><th>Descripción</th><th>Cuenta</th><th class="amount">Debe</th><th class="amount">Haber</th></tr></thead>
<tbody>
${entries.map(e => e.lines.map((l, i) => `<tr>
  ${i === 0 ? `<td rowspan="${e.lines.length}">${e.date}</td><td rowspan="${e.lines.length}">${e.description}</td>` : ''}
  <td>${l.accountName}</td>
  <td class="amount">${l.debit > 0 ? fc(l.debit) : ''}</td>
  <td class="amount">${l.credit > 0 ? fc(l.credit) : ''}</td>
</tr>`).join('')).join('')}
<tr class="total-row"><td colspan="3"><strong>TOTALES</strong></td>
<td class="amount"><strong>${fc(entries.reduce((s,e) => s + e.lines.reduce((s2,l) => s2 + l.debit, 0), 0))}</strong></td>
<td class="amount"><strong>${fc(entries.reduce((s,e) => s + e.lines.reduce((s2,l) => s2 + l.credit, 0), 0))}</strong></td>
</tr>
</tbody>
</table>
</div>

<div class="page-break"></div>

<!-- LIBRO MAYOR -->
<h2>📖 Libro Mayor</h2>
<div class="section">
${ledger.map(l => `
<h3>${l.accountName} (${l.accountCode})</h3>
<table>
<thead><tr><th>Fecha</th><th>Descripción</th><th class="amount">Debe</th><th class="amount">Haber</th><th class="amount">Saldo</th></tr></thead>
<tbody>
${l.entries.map(e => `<tr><td>${e.date}</td><td>${e.description}</td><td class="amount">${e.debit > 0 ? fc(e.debit) : ''}</td><td class="amount">${e.credit > 0 ? fc(e.credit) : ''}</td><td class="amount">${fc(e.balance)}</td></tr>`).join('')}
<tr class="total-row"><td colspan="2"><strong>Totales</strong></td><td class="amount"><strong>${fc(l.totalDebit)}</strong></td><td class="amount"><strong>${fc(l.totalCredit)}</strong></td><td class="amount"><strong>${fc(l.finalBalance)}</strong> (${l.balanceType})</td></tr>
</tbody>
</table>
`).join('')}
</div>

<div class="page-break"></div>

<!-- BALANZA DE COMPROBACIÓN -->
<h2>⚖️ Balanza de Comprobación</h2>
<div class="section">
<table>
<thead><tr><th>Código</th><th>Cuenta</th><th class="amount">Suma Debe</th><th class="amount">Suma Haber</th><th class="amount">Saldo Deudor</th><th class="amount">Saldo Acreedor</th></tr></thead>
<tbody>
${trialBalance.map(r => `<tr><td>${r.accountCode}</td><td>${r.accountName}</td><td class="amount">${fc(r.sumDebit)}</td><td class="amount">${fc(r.sumCredit)}</td><td class="amount">${r.debitBalance > 0 ? fc(r.debitBalance) : ''}</td><td class="amount">${r.creditBalance > 0 ? fc(r.creditBalance) : ''}</td></tr>`).join('')}
<tr class="total-row"><td colspan="2"><strong>TOTALES</strong></td>
<td class="amount"><strong>${fc(trialBalance.reduce((s,r) => s + r.sumDebit, 0))}</strong></td>
<td class="amount"><strong>${fc(trialBalance.reduce((s,r) => s + r.sumCredit, 0))}</strong></td>
<td class="amount"><strong>${fc(trialBalance.reduce((s,r) => s + r.debitBalance, 0))}</strong></td>
<td class="amount"><strong>${fc(trialBalance.reduce((s,r) => s + r.creditBalance, 0))}</strong></td>
</tr>
</tbody>
</table>
</div>

<div class="page-break"></div>

<!-- ESTADO DE RESULTADOS -->
<h2>📈 Estado de Resultados</h2>
<div class="section">
<h3>Ingresos Operativos</h3>
<table>
${incomeStatement.revenue.map(r => `<tr><td>${r.accountName}</td><td class="amount">${fc(r.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Ingresos</strong></td><td class="amount"><strong>${fc(incomeStatement.revenue.reduce((s,r) => s + r.amount, 0))}</strong></td></tr>
</table>

<h3>Costo de Ventas</h3>
<table>
${incomeStatement.costOfSales.map(r => `<tr><td>${r.accountName}</td><td class="amount">${fc(r.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Costo de Ventas</strong></td><td class="amount"><strong>${fc(incomeStatement.costOfSales.reduce((s,r) => s + r.amount, 0))}</strong></td></tr>
</table>

<table>
<tr><td><strong>Utilidad Bruta</strong></td><td class="amount"><strong>${fc(incomeStatement.grossProfit)}</strong></td></tr>
</table>

<h3>Gastos Operativos</h3>
<table>
${incomeStatement.operatingExpenses.map(r => `<tr><td>${r.accountName}</td><td class="amount">${fc(r.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Gastos Operativos</strong></td><td class="amount"><strong>${fc(incomeStatement.operatingExpenses.reduce((s,r) => s + r.amount, 0))}</strong></td></tr>
</table>

<table>
<tr><td><strong>Utilidad Operativa</strong></td><td class="amount"><strong>${fc(incomeStatement.operatingIncome)}</strong></td></tr>
</table>

${incomeStatement.otherIncome.length > 0 ? `
<h3>Otros Ingresos</h3>
<table>
${incomeStatement.otherIncome.map(r => `<tr><td>${r.accountName}</td><td class="amount">${fc(r.amount)}</td></tr>`).join('')}
</table>` : ''}

${incomeStatement.otherExpenses.length > 0 ? `
<h3>Otros Gastos</h3>
<table>
${incomeStatement.otherExpenses.map(r => `<tr><td>${r.accountName}</td><td class="amount">${fc(r.amount)}</td></tr>`).join('')}
</table>` : ''}

<table style="margin-top:10pt;border:2px solid #1E90FF">
<tr style="background:#e6f2f9"><td style="font-size:12pt"><strong>UTILIDAD NETA</strong></td><td class="amount" style="font-size:12pt"><strong>${fc(incomeStatement.netIncome)}</strong></td></tr>
</table>
</div>

<div class="page-break"></div>

<!-- BALANCE GENERAL -->
<h2>🏦 Balance General</h2>
<div class="section">
<h3>Activos Corrientes</h3>
<table>
${balanceSheet.currentAssets.map(a => `<tr><td>${a.accountName}</td><td class="amount">${fc(a.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Activos Corrientes</strong></td><td class="amount"><strong>${fc(balanceSheet.currentAssets.reduce((s,a) => s + a.amount, 0))}</strong></td></tr>
</table>

<h3>Activos No Corrientes</h3>
<table>
${balanceSheet.nonCurrentAssets.map(a => `<tr><td>${a.accountName}</td><td class="amount">${fc(a.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Activos No Corrientes</strong></td><td class="amount"><strong>${fc(balanceSheet.nonCurrentAssets.reduce((s,a) => s + a.amount, 0))}</strong></td></tr>
</table>

<table style="border:2px solid #1E90FF">
<tr style="background:#e6f2f9"><td style="font-size:12pt"><strong>TOTAL ACTIVOS</strong></td><td class="amount" style="font-size:12pt"><strong>${fc(balanceSheet.totalAssets)}</strong></td></tr>
</table>

<h3>Pasivos Corrientes</h3>
<table>
${balanceSheet.currentLiabilities.map(l => `<tr><td>${l.accountName}</td><td class="amount">${fc(l.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Pasivos Corrientes</strong></td><td class="amount"><strong>${fc(balanceSheet.currentLiabilities.reduce((s,l) => s + l.amount, 0))}</strong></td></tr>
</table>

<h3>Pasivos No Corrientes</h3>
<table>
${balanceSheet.nonCurrentLiabilities.map(l => `<tr><td>${l.accountName}</td><td class="amount">${fc(l.amount)}</td></tr>`).join('')}
<tr class="total-row"><td><strong>Total Pasivos No Corrientes</strong></td><td class="amount"><strong>${fc(balanceSheet.nonCurrentLiabilities.reduce((s,l) => s + l.amount, 0))}</strong></td></tr>
</table>

<table style="border:2px solid #FF6B6B">
<tr style="background:#fff0f0"><td style="font-size:12pt"><strong>TOTAL PASIVOS</strong></td><td class="amount" style="font-size:12pt"><strong>${fc(balanceSheet.totalLiabilities)}</strong></td></tr>
</table>

<h3>Patrimonio</h3>
<table>
${balanceSheet.equity.map(e => `<tr><td>${e.accountName}</td><td class="amount">${fc(e.amount)}</td></tr>`).join('')}
<tr><td>Utilidad del Ejercicio</td><td class="amount">${fc(balanceSheet.netIncome)}</td></tr>
<tr class="total-row"><td><strong>TOTAL PATRIMONIO</strong></td><td class="amount"><strong>${fc(balanceSheet.totalEquity)}</strong></td></tr>
</table>

<table style="border:2px solid #1E90FF">
<tr style="background:#e6f2f9"><td style="font-size:12pt"><strong>TOTAL PASIVOS + PATRIMONIO</strong></td><td class="amount" style="font-size:12pt"><strong>${fc(balanceSheet.totalLiabilitiesAndEquity)}</strong></td></tr>
</table>

<p style="margin-top:12pt;font-size:11pt" class="${balanceSheet.isBalanced ? 'balanced' : 'unbalanced'}">
  ${balanceSheet.isBalanced ? '✅ Balance equilibrado: Activo = Pasivo + Patrimonio' : '❌ Desequilibrio detectado: Activo ≠ Pasivo + Patrimonio'}
</p>
</div>

</body>
</html>`;
}
