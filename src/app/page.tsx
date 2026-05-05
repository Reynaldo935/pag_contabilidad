'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAccountingStore } from '@/lib/store';
import { parseTransactionLocal, formatCurrency, getAllAccounts, findAccount, addCustomAccount } from '@/lib/accounting/engine';
import type { JournalLine, Account } from '@/lib/accounting/types';

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================
export default function Home() {
  const store = useAccountingStore();
  const { activeTab, setActiveTab, isDark, toggleTheme, chatVisible, setChatVisible, isProcessing, setProcessing } = store;

  // Initialize dark mode
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, [isDark]);

  const go = useCallback((tab: string) => {
    setActiveTab(tab);
  }, [setActiveTab]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--tx)]" style={{
      '--bg': isDark ? '#0A1A2F' : '#F0F8FF',
      '--bg2': isDark ? '#0F2036' : '#ffffff',
      '--bg3': isDark ? '#1E3A5F' : '#e6f2f9',
      '--tx': isDark ? '#E0E0E0' : '#1A1A1A',
      '--tx2': isDark ? '#B0B0B0' : '#444',
      '--tx3': isDark ? '#8090A0' : '#718096',
      '--bd': isDark ? '#1E3A5F' : '#cce5f0',
      '--cd': isDark ? '#0F2036' : '#ffffff',
      '--hv': isDark ? '#1E3A5F' : '#eef7fb',
      '--inp': isDark ? '#172D4A' : '#ffffff',
      '--sh': isDark ? '0 2px 8px rgba(0,0,0,0.4)' : '0 2px 8px rgba(0,0,0,0.06)',
      '--accent': '#1E90FF',
      '--primary': '#87CEEB',
      '--success': '#2ECC71',
      '--danger': '#FF6B6B',
      '--warning': '#f0ad4e',
      '--card-bg': isDark ? '#112240' : '#ffffff',
      '--input-bg': isDark ? '#1a2d47' : '#ffffff',
      '--hover-row': isDark ? '#1a2d47' : '#eef7fb',
    } as React.CSSProperties}>
      {/* Header */}
      <Header isDark={isDark} toggleTheme={toggleTheme} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} go={go} />
        
        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto bg-[var(--bg)]" style={{ maxHeight: 'calc(100vh - 56px)' }}>
          {activeTab === 'landing' && <LandingTab go={go} />}
          {activeTab === 'diario' && <DiarioTab />}
          {activeTab === 'mayor' && <MayorTab />}
          {activeTab === 'comprobacion' && <ComprobacionTab />}
          {activeTab === 'resultados' && <ResultadosTab />}
          {activeTab === 'balance' && <BalanceTab />}
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'spreadsheet' && <SpreadsheetTab />}
          {activeTab === 'invoices' && <InvoicesTab />}
          {activeTab === 'clients' && <ClientsTab />}
          {activeTab === 'budgets' && <BudgetsTab />}
          {activeTab === 'recon' && <ReconTab />}
          {activeTab === 'taxes' && <TaxesTab />}
          {activeTab === 'reports' && <ReportsTab />}
          {activeTab === 'market' && <MarketTab />}
          {activeTab === 'blog' && <BlogTab />}
          {activeTab === 'creators' && <CreatorsTab />}
          {activeTab === 'pricing' && <PricingTab />}
          {activeTab === 'profile' && <ProfileTab />}
          {activeTab === 'contact' && <ContactTab />}
        </main>
      </div>

      {/* Chatbox */}
      <Chatbox />
    </div>
  );
}

// ============================================================
// HEADER
// ============================================================
function Header({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) {
  return (
    <header className="bg-[var(--bg2)] border-b-2 border-[var(--primary)] px-4 py-2 flex items-center justify-between shadow-[var(--sh)] sticky top-0 z-50">
      <div className="text-xl md:text-2xl font-bold text-[var(--accent)] flex items-center gap-2">
        📊 FinanceFlow <span className="text-sm font-normal text-[var(--tx2)]">| Contabilidad Inteligente</span>
      </div>
      <button
        onClick={toggleTheme}
        className="bg-[var(--primary)] text-white px-3 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1 shadow-[var(--sh)] hover:bg-[var(--accent)] transition-transform hover:scale-105"
      >
        <span>{isDark ? '☀️' : '🌙'}</span>
        <span className="hidden sm:inline">{isDark ? 'Modo Claro' : 'Modo Oscuro'}</span>
      </button>
    </header>
  );
}

// ============================================================
// SIDEBAR
// ============================================================
const TABS = [
  { id: 'landing', icon: '🏠', label: 'Inicio' },
  { id: 'diario', icon: '📓', label: 'Diario' },
  { id: 'mayor', icon: '📖', label: 'Mayor' },
  { id: 'comprobacion', icon: '⚖️', label: 'Bal. Comprobación' },
  { id: 'resultados', icon: '📈', label: 'Estado Resultados' },
  { id: 'balance', icon: '🏦', label: 'Balance General' },
  { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'spreadsheet', icon: '📋', label: 'Hoja de Cálculo' },
  { id: 'invoices', icon: '🧾', label: 'Facturas' },
  { id: 'clients', icon: '👥', label: 'Clientes/Proveedores' },
  { id: 'budgets', icon: '💰', label: 'Presupuestos' },
  { id: 'recon', icon: '🏦', label: 'Conciliación' },
  { id: 'taxes', icon: '📑', label: 'Impuestos' },
  { id: 'reports', icon: '📁', label: 'Reportes' },
  { id: 'market', icon: '🛒', label: 'Marketplace' },
  { id: 'blog', icon: '📰', label: 'Blog' },
  { id: 'creators', icon: '🎥', label: 'Creadores' },
  { id: 'pricing', icon: '💎', label: 'Planes' },
  { id: 'profile', icon: '👤', label: 'Perfil' },
  { id: 'contact', icon: '📞', label: 'Contacto' },
];

function Sidebar({ activeTab, go }: { activeTab: string; go: (t: string) => void }) {
  return (
    <nav className="w-[220px] bg-[var(--bg2)] border-r border-[var(--bd)] py-2 flex flex-col gap-0.5 shadow-[var(--sh)] overflow-y-auto max-h-[calc(100vh-56px)] max-md:w-full max-md:flex-row max-md:flex-wrap max-md:max-h-none max-md:overflow-x-auto max-md:border-b max-md:border-r-0">
      {TABS.map(tab => (
        <button
          key={tab.id}
          onClick={() => go(tab.id)}
          className={`bg-transparent border-none py-2 px-4 text-left text-[0.85rem] cursor-pointer border-l-4 transition-all max-md:flex-1 max-md:text-[0.7rem] max-md:py-1 max-md:px-2 ${
            activeTab === tab.id
              ? 'bg-[var(--hv)] border-l-[var(--accent)] text-[var(--accent)] font-bold'
              : 'text-[var(--tx)] border-l-transparent font-medium hover:bg-[var(--hv)] hover:border-l-[var(--accent)] hover:text-[var(--accent)]'
          }`}
        >
          {tab.icon} {tab.label}
        </button>
      ))}
      <button
        onClick={() => { alert('Sesión cerrada (simulado)'); go('landing'); }}
        className="bg-transparent border-none py-2 px-4 text-left text-[0.85rem] cursor-pointer border-l-4 border-l-transparent font-medium text-[var(--danger)] hover:bg-[var(--hv)] max-md:flex-1 max-md:text-[0.7rem] max-md:py-1 max-md:px-2"
      >
        🚪 Cerrar Sesión
      </button>
    </nav>
  );
}

// ============================================================
// CARD COMPONENT
// ============================================================
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 mb-5 border border-[var(--bd)]">
      <h2 className="mb-4 text-[1.3rem] text-[var(--accent)] border-b-2 border-[var(--primary)] pb-2">{title}</h2>
      {children}
    </div>
  );
}

// ============================================================
// LANDING TAB
// ============================================================
function LandingTab({ go }: { go: (t: string) => void }) {
  return (
    <div className="max-w-[1000px] mx-auto text-center py-8">
      <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--accent)] mb-4">FinanceFlow</h1>
      <p className="text-lg md:text-xl text-[var(--tx2)] mb-8">La plataforma de contabilidad inteligente que resuelve tus ejercicios automáticamente.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-8">
        <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 border border-[var(--bd)]">
          <h3 className="text-lg font-bold mb-2">📝 Escribe tu problema</h3>
          <p className="text-[var(--tx2)] text-sm">Usa el chatbox para describir transacciones en lenguaje natural y obtén asientos contables al instante.</p>
        </div>
        <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 border border-[var(--bd)]">
          <h3 className="text-lg font-bold mb-2">📊 Visualiza todo</h3>
          <p className="text-[var(--tx2)] text-sm">Diario, Mayor, Balances y Dashboard se actualizan en tiempo real con IA.</p>
        </div>
        <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 border border-[var(--bd)]">
          <h3 className="text-lg font-bold mb-2">🧾 Resuelve completo</h3>
          <p className="text-[var(--tx2)] text-sm">Libro Diario, Mayor, Balanza, Estado de Resultados y Balance General automáticos.</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-8">
        <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 border border-[var(--bd)]">
          <h3 className="text-lg font-bold mb-2">🤖 Motor IA Contable</h3>
          <p className="text-[var(--tx2)] text-sm">Interpreta frases como &quot;firmamos un documento&quot;, &quot;al crédito&quot;, &quot;al contado&quot; y genera asientos automáticamente.</p>
        </div>
        <div className="bg-[var(--card-bg)] rounded-xl shadow-[var(--sh)] p-5 border border-[var(--bd)]">
          <h3 className="text-lg font-bold mb-2">🖨️ Exporta PDF</h3>
          <p className="text-[var(--tx2)] text-sm">Descarga un PDF profesional con todos los reportes contables integrados.</p>
        </div>
      </div>
      <button
        onClick={() => go('dashboard')}
        className="bg-[var(--accent)] text-white text-lg px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-transform hover:scale-105"
      >
        Ir al Dashboard
      </button>
    </div>
  );
}

// ============================================================
// DIARIO TAB
// ============================================================
function DiarioTab() {
  const { journalEntries, addJournalLines, removeJournalEntry, clearAllEntries } = useAccountingStore();
  const [newDate, setNewDate] = useState(new Date().toISOString().slice(0, 10));
  const [newAccount, setNewAccount] = useState('Caja');
  const [newDebit, setNewDebit] = useState('');
  const [newCredit, setNewCredit] = useState('');
  const accounts = getAllAccounts();

  const handleAddLine = () => {
    const debit = parseFloat(newDebit) || 0;
    const credit = parseFloat(newCredit) || 0;
    if (debit === 0 && credit === 0) return;
    
    const account = findAccount(newAccount);
    if (!account) return;
    
    addJournalLines(
      [{ accountCode: account.code, accountName: account.name, debit, credit }],
      'Asiento manual'
    );
    setNewDebit('');
    setNewCredit('');
  };

  const handleExportPDF = async () => {
    try {
      const res = await fetch('/api/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ entries: journalEntries, title: 'FinanceFlow - Reporte Contable' }),
      });
      const html = await res.text();
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(html);
        printWindow.document.close();
        setTimeout(() => printWindow.print(), 500);
      }
    } catch (err) {
      console.error('PDF export error:', err);
    }
  };

  return (
    <Card title="📓 Libro Diario">
      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={handleExportPDF} className="bg-[var(--accent)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90">
          🖨️ Exportar PDF
        </button>
        <button onClick={clearAllEntries} className="bg-[var(--danger)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90">
          🧹 Limpiar Todo
        </button>
      </div>

      {/* Add entry form */}
      <div className="flex flex-wrap gap-2 mb-4 items-end p-3 bg-[var(--bg3)] rounded-lg">
        <div>
          <label className="block text-xs text-[var(--tx3)] mb-1">Fecha</label>
          <input type="date" value={newDate} onChange={e => setNewDate(e.target.value)}
            className="bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-2 py-1 text-sm w-32" />
        </div>
        <div>
          <label className="block text-xs text-[var(--tx3)] mb-1">Cuenta</label>
          <select value={newAccount} onChange={e => setNewAccount(e.target.value)}
            className="bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-2 py-1 text-sm max-w-[200px]">
            {accounts.map(a => <option key={a.code} value={a.name}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-[var(--tx3)] mb-1">Debe</label>
          <input type="number" value={newDebit} onChange={e => setNewDebit(e.target.value)} placeholder="0.00"
            className="bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-2 py-1 text-sm w-24" />
        </div>
        <div>
          <label className="block text-xs text-[var(--tx3)] mb-1">Haber</label>
          <input type="number" value={newCredit} onChange={e => setNewCredit(e.target.value)} placeholder="0.00"
            className="bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-2 py-1 text-sm w-24" />
        </div>
        <button onClick={handleAddLine}
          className="bg-[var(--accent)] text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:opacity-90">
          ➕ Agregar
        </button>
      </div>

      {/* Journal entries table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-left font-semibold border border-[var(--bd)]">Fecha</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-left font-semibold border border-[var(--bd)]">Descripción</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-left font-semibold border border-[var(--bd)]">Cuenta</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right font-semibold border border-[var(--bd)]">Debe</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right font-semibold border border-[var(--bd)]">Haber</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-center font-semibold border border-[var(--bd)]">Acción</th>
            </tr>
          </thead>
          <tbody>
            {journalEntries.flatMap(entry => entry.lines.map((line, i) => (
              <tr key={`${entry.id}-${i}`} className="hover:bg-[var(--hover-row)]">
                {i === 0 ? (
                  <td rowSpan={entry.lines.length} className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] align-top">{entry.date}</td>
                ) : null}
                {i === 0 ? (
                  <td rowSpan={entry.lines.length} className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] align-top text-[var(--tx2)]">{entry.description}</td>
                ) : null}
                <td className={`px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] ${line.credit > 0 ? 'pl-6 text-[var(--tx2)]' : 'font-medium'}`}>
                  {line.credit > 0 ? '  ↳ ' : ''}{line.accountName}
                </td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{line.debit > 0 ? formatCurrency(line.debit) : ''}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{line.credit > 0 ? formatCurrency(line.credit) : ''}</td>
                {i === 0 ? (
                  <td rowSpan={entry.lines.length} className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-center align-top">
                    <button onClick={() => removeJournalEntry(entry.id)} className="bg-[var(--danger)] text-white px-2 py-0.5 rounded text-xs">🗑️</button>
                  </td>
                ) : null}
              </tr>
            )))}
            {journalEntries.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[var(--tx3)] border border-[var(--bd)]">Sin datos. Escribe un problema en el chat para comenzar.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {journalEntries.length > 0 && (
        <div className="mt-3 flex gap-4 text-sm">
          <span className="font-semibold">Total Debe: <span className="text-[var(--accent)]">{formatCurrency(journalEntries.reduce((s, e) => s + e.lines.reduce((s2, l) => s2 + l.debit, 0), 0))}</span></span>
          <span className="font-semibold">Total Haber: <span className="text-[var(--accent)]">{formatCurrency(journalEntries.reduce((s, e) => s + e.lines.reduce((s2, l) => s2 + l.credit, 0), 0))}</span></span>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// MAYOR TAB
// ============================================================
function MayorTab() {
  const store = useAccountingStore();
  const ledger = store.getLedger();
  const defaultAccount = ledger.length > 0 ? ledger[0].accountCode : '';
  const [selectedAccount, setSelectedAccount] = useState(defaultAccount);

  const selectedLedger = ledger.find(l => l.accountCode === selectedAccount);

  return (
    <Card title="📖 Libro Mayor">
      <div className="mb-4">
        <label className="block text-sm text-[var(--tx2)] mb-1">Selecciona cuenta:</label>
        <select value={selectedAccount} onChange={e => setSelectedAccount(e.target.value)}
          className="bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm max-w-[300px]">
          <option value="">-- Seleccionar --</option>
          {ledger.map(l => <option key={l.accountCode} value={l.accountCode}>{l.accountName}</option>)}
        </select>
      </div>

      {selectedLedger ? (
        <div>
          <div className="mb-3 p-3 bg-[var(--bg3)] rounded-lg">
            <span className="font-semibold">{selectedLedger.accountName}</span>
            <span className="text-[var(--tx3)] text-sm ml-2">({selectedLedger.accountCode})</span>
            <span className="ml-4 font-mono text-[var(--accent)]">
              Saldo: {formatCurrency(Math.abs(selectedLedger.finalBalance))} ({selectedLedger.balanceType})
            </span>
          </div>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[var(--primary)] text-white px-2 py-2 text-left border border-[var(--bd)]">Fecha</th>
                <th className="bg-[var(--primary)] text-white px-2 py-2 text-left border border-[var(--bd)]">Descripción</th>
                <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Debe</th>
                <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Haber</th>
                <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Saldo</th>
              </tr>
            </thead>
            <tbody>
              {selectedLedger.entries.map((e, i) => (
                <tr key={i} className="hover:bg-[var(--hover-row)]">
                  <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{e.date}</td>
                  <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{e.description}</td>
                  <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{e.debit > 0 ? formatCurrency(e.debit) : ''}</td>
                  <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{e.credit > 0 ? formatCurrency(e.credit) : ''}</td>
                  <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{formatCurrency(e.balance)}</td>
                </tr>
              ))}
              <tr className="bg-[var(--bg3)] font-semibold">
                <td colSpan={2} className="px-2 py-2 border border-[var(--bd)] text-right">Totales</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(selectedLedger.totalDebit)}</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(selectedLedger.totalCredit)}</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(selectedLedger.finalBalance)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-[var(--tx3)]">Selecciona una cuenta para ver movimientos.</p>
      )}
    </Card>
  );
}

// ============================================================
// COMPROBACION TAB
// ============================================================
function ComprobacionTab() {
  const store = useAccountingStore();
  const trialBalance = store.getTrialBalance();

  const totalSumDebit = trialBalance.reduce((s, r) => s + r.sumDebit, 0);
  const totalSumCredit = trialBalance.reduce((s, r) => s + r.sumCredit, 0);
  const totalDebitBalance = trialBalance.reduce((s, r) => s + r.debitBalance, 0);
  const totalCreditBalance = trialBalance.reduce((s, r) => s + r.creditBalance, 0);

  return (
    <Card title="⚖️ Balanza de Comprobación">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-left border border-[var(--bd)]">Código</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-left border border-[var(--bd)]">Cuenta</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Suma Debe</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Suma Haber</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Saldo Deudor</th>
              <th className="bg-[var(--primary)] text-white px-2 py-2 text-right border border-[var(--bd)]">Saldo Acreedor</th>
            </tr>
          </thead>
          <tbody>
            {trialBalance.map(r => (
              <tr key={r.accountCode} className="hover:bg-[var(--hover-row)]">
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.accountCode}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.accountName}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{formatCurrency(r.sumDebit)}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{formatCurrency(r.sumCredit)}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{r.debitBalance > 0 ? formatCurrency(r.debitBalance) : ''}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">{r.creditBalance > 0 ? formatCurrency(r.creditBalance) : ''}</td>
              </tr>
            ))}
            {trialBalance.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-[var(--tx3)] border border-[var(--bd)]">Sin datos. Escribe un problema en el chat.</td></tr>
            )}
            {trialBalance.length > 0 && (
              <tr className="bg-[var(--bg3)] font-semibold">
                <td colSpan={2} className="px-2 py-2 border border-[var(--bd)] text-right">TOTALES</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(totalSumDebit)}</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(totalSumCredit)}</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(totalDebitBalance)}</td>
                <td className="px-2 py-2 border border-[var(--bd)] text-right font-mono">{formatCurrency(totalCreditBalance)}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {trialBalance.length > 0 && (
        <div className="mt-3 text-sm">
          <span className={Math.abs(totalSumDebit - totalSumCredit) < 0.01 ? 'text-[var(--success)]' : 'text-[var(--danger)]'}>
            {Math.abs(totalSumDebit - totalSumCredit) < 0.01 ? '✅ Sumas iguales' : '❌ Desequilibrio en sumas'}
          </span>
          <span className="ml-4">
            {Math.abs(totalDebitBalance - totalCreditBalance) < 0.01 ? '✅ Saldos equilibrados' : '❌ Desequilibrio en saldos'}
          </span>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// RESULTADOS TAB
// ============================================================
function ResultadosTab() {
  const store = useAccountingStore();
  const incomeStatement = store.getIncomeStatement();

  const totalRevenue = incomeStatement.revenue.reduce((s, r) => s + r.amount, 0);
  const totalCostSales = incomeStatement.costOfSales.reduce((s, r) => s + r.amount, 0);
  const totalOpExpenses = incomeStatement.operatingExpenses.reduce((s, r) => s + r.amount, 0);
  const totalOtherIncome = incomeStatement.otherIncome.reduce((s, r) => s + r.amount, 0);
  const totalOtherExpenses = incomeStatement.otherExpenses.reduce((s, r) => s + r.amount, 0);

  return (
    <Card title="📈 Estado de Resultados">
      {store.journalEntries.length === 0 ? (
        <p className="text-[var(--tx3)]">Sin datos. Escribe un problema en el chat.</p>
      ) : (
        <div className="space-y-4">
          {/* Revenue */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Ingresos Operativos</h3>
            {incomeStatement.revenue.map((r, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{r.accountName}</span>
                <span className="font-mono text-[var(--success)]">{formatCurrency(r.amount)}</span>
              </div>
            ))}
            <div className="flex justify-between py-2 font-bold bg-[var(--bg3)] px-2 rounded mt-1">
              <span>Total Ingresos</span>
              <span className="font-mono">{formatCurrency(totalRevenue)}</span>
            </div>
          </div>

          {/* Cost of Sales */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Costo de Ventas</h3>
            {incomeStatement.costOfSales.map((r, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{r.accountName}</span>
                <span className="font-mono text-[var(--danger)]">{formatCurrency(r.amount)}</span>
              </div>
            ))}
            <div className="flex justify-between py-2 font-bold bg-[var(--bg3)] px-2 rounded mt-1">
              <span>Total Costo de Ventas</span>
              <span className="font-mono">{formatCurrency(totalCostSales)}</span>
            </div>
          </div>

          {/* Gross Profit */}
          <div className="flex justify-between py-2 border-2 border-[var(--accent)] px-3 rounded font-bold text-lg">
            <span>Utilidad Bruta</span>
            <span className="font-mono">{formatCurrency(incomeStatement.grossProfit)}</span>
          </div>

          {/* Operating Expenses */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Gastos Operativos</h3>
            {incomeStatement.operatingExpenses.map((r, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{r.accountName}</span>
                <span className="font-mono text-[var(--danger)]">{formatCurrency(r.amount)}</span>
              </div>
            ))}
            <div className="flex justify-between py-2 font-bold bg-[var(--bg3)] px-2 rounded mt-1">
              <span>Total Gastos Operativos</span>
              <span className="font-mono">{formatCurrency(totalOpExpenses)}</span>
            </div>
          </div>

          {/* Operating Income */}
          <div className="flex justify-between py-2 border border-[var(--bd)] px-3 rounded font-bold">
            <span>Utilidad Operativa</span>
            <span className="font-mono">{formatCurrency(incomeStatement.operatingIncome)}</span>
          </div>

          {/* Other Income/Expenses */}
          {(incomeStatement.otherIncome.length > 0 || incomeStatement.otherExpenses.length > 0) && (
            <div>
              <h3 className="font-bold text-[var(--accent)] mb-2">Otros Ingresos y Gastos</h3>
              {incomeStatement.otherIncome.map((r, i) => (
                <div key={`oi-${i}`} className="flex justify-between py-1 border-b border-[var(--bd)]">
                  <span>{r.accountName}</span>
                  <span className="font-mono text-[var(--success)]">{formatCurrency(r.amount)}</span>
                </div>
              ))}
              {incomeStatement.otherExpenses.map((r, i) => (
                <div key={`oe-${i}`} className="flex justify-between py-1 border-b border-[var(--bd)]">
                  <span>{r.accountName}</span>
                  <span className="font-mono text-[var(--danger)]">{formatCurrency(r.amount)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Net Income */}
          <div className={`flex justify-between py-3 border-2 px-3 rounded font-bold text-xl ${
            incomeStatement.netIncome >= 0 ? 'border-[var(--success)] bg-green-50 dark:bg-green-900/20' : 'border-[var(--danger)] bg-red-50 dark:bg-red-900/20'
          }`}>
            <span>{incomeStatement.netIncome >= 0 ? '✅ UTILIDAD NETA' : '❌ PÉRDIDA NETA'}</span>
            <span className="font-mono">{formatCurrency(incomeStatement.netIncome)}</span>
          </div>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// BALANCE TAB
// ============================================================
function BalanceTab() {
  const store = useAccountingStore();
  const balanceSheet = store.getBalanceSheet();

  return (
    <Card title="🏦 Balance General">
      {store.journalEntries.length === 0 ? (
        <p className="text-[var(--tx3)]">Sin datos. Escribe un problema en el chat.</p>
      ) : (
        <div className="space-y-4">
          {/* Current Assets */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Activos Corrientes</h3>
            {balanceSheet.currentAssets.map((a, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{a.accountName}</span>
                <span className="font-mono">{formatCurrency(a.amount)}</span>
              </div>
            ))}
          </div>

          {/* Non-Current Assets */}
          {balanceSheet.nonCurrentAssets.length > 0 && (
            <div>
              <h3 className="font-bold text-[var(--accent)] mb-2">Activos No Corrientes</h3>
              {balanceSheet.nonCurrentAssets.map((a, i) => (
                <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                  <span>{a.accountName}</span>
                  <span className="font-mono">{formatCurrency(a.amount)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between py-2 border-2 border-[var(--accent)] px-3 rounded font-bold text-lg">
            <span>TOTAL ACTIVO</span>
            <span className="font-mono">{formatCurrency(balanceSheet.totalAssets)}</span>
          </div>

          {/* Current Liabilities */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Pasivos Corrientes</h3>
            {balanceSheet.currentLiabilities.map((l, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{l.accountName}</span>
                <span className="font-mono">{formatCurrency(l.amount)}</span>
              </div>
            ))}
            {balanceSheet.currentLiabilities.length === 0 && <p className="text-[var(--tx3)] text-sm">Sin pasivos corrientes</p>}
          </div>

          {/* Non-Current Liabilities */}
          {balanceSheet.nonCurrentLiabilities.length > 0 && (
            <div>
              <h3 className="font-bold text-[var(--accent)] mb-2">Pasivos No Corrientes</h3>
              {balanceSheet.nonCurrentLiabilities.map((l, i) => (
                <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                  <span>{l.accountName}</span>
                  <span className="font-mono">{formatCurrency(l.amount)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between py-2 border-2 border-[var(--danger)] px-3 rounded font-bold">
            <span>TOTAL PASIVO</span>
            <span className="font-mono">{formatCurrency(balanceSheet.totalLiabilities)}</span>
          </div>

          {/* Equity */}
          <div>
            <h3 className="font-bold text-[var(--accent)] mb-2">Patrimonio</h3>
            {balanceSheet.equity.map((e, i) => (
              <div key={i} className="flex justify-between py-1 border-b border-[var(--bd)]">
                <span>{e.accountName}</span>
                <span className="font-mono">{formatCurrency(e.amount)}</span>
              </div>
            ))}
            <div className="flex justify-between py-1 border-b border-[var(--bd)]">
              <span>Utilidad del Ejercicio</span>
              <span className="font-mono">{formatCurrency(balanceSheet.netIncome)}</span>
            </div>
          </div>

          <div className="flex justify-between py-2 border-2 border-[var(--success)] px-3 rounded font-bold">
            <span>TOTAL PATRIMONIO</span>
            <span className="font-mono">{formatCurrency(balanceSheet.totalEquity)}</span>
          </div>

          <div className="flex justify-between py-2 border-2 border-[var(--accent)] px-3 rounded font-bold text-lg">
            <span>TOTAL PASIVO + PATRIMONIO</span>
            <span className="font-mono">{formatCurrency(balanceSheet.totalLiabilitiesAndEquity)}</span>
          </div>

          <div className={`text-center py-3 text-lg font-bold ${balanceSheet.isBalanced ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
            {balanceSheet.isBalanced ? '✅ Balance equilibrado: Activo = Pasivo + Patrimonio' : '❌ Desequilibrio detectado: Activo ≠ Pasivo + Patrimonio'}
          </div>
        </div>
      )}
    </Card>
  );
}

// ============================================================
// DASHBOARD TAB
// ============================================================
function DashboardTab() {
  const store = useAccountingStore();
  const balanceSheet = store.getBalanceSheet();
  const incomeStatement = store.getIncomeStatement();

  const kpis = [
    { label: 'Total Activo', value: balanceSheet.totalAssets, color: '#87CEEB' },
    { label: 'Total Pasivo', value: balanceSheet.totalLiabilities, color: '#FF6B6B' },
    { label: 'Patrimonio', value: balanceSheet.totalEquity, color: '#2ECC71' },
    { label: 'Ingresos', value: incomeStatement.revenue.reduce((s, r) => s + r.amount, 0), color: '#2ECC71' },
    { label: 'Gastos', value: incomeStatement.operatingExpenses.reduce((s, r) => s + r.amount, 0) + incomeStatement.costOfSales.reduce((s, r) => s + r.amount, 0), color: '#FF6B6B' },
    { label: 'Utilidad Neta', value: incomeStatement.netIncome, color: incomeStatement.netIncome >= 0 ? '#2ECC71' : '#FF6B6B' },
  ];

  return (
    <Card title="📊 Dashboard Financiero">
      {/* KPI Cards */}
      <div className="flex flex-wrap gap-4 mb-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="flex-1 min-w-[150px] bg-[var(--card-bg)] rounded-xl p-4 shadow-[var(--sh)] text-center border-t-4" style={{ borderTopColor: kpi.color }}>
            <div className="text-xs text-[var(--tx3)] mb-1">{kpi.label}</div>
            <div className="text-2xl font-bold" style={{ color: kpi.color }}>{formatCurrency(kpi.value)}</div>
          </div>
        ))}
      </div>

      {/* Simple Bar Chart */}
      <div className="mb-6">
        <h3 className="font-bold text-[var(--accent)] mb-3">Balance General - Resumen</h3>
        <div className="flex items-end gap-4 h-48 p-4 bg-[var(--bg3)] rounded-lg">
          {[
            { label: 'Activo', value: balanceSheet.totalAssets, color: '#87CEEB' },
            { label: 'Pasivo', value: balanceSheet.totalLiabilities, color: '#FF6B6B' },
            { label: 'Patrimonio', value: balanceSheet.totalEquity, color: '#2ECC71' },
          ].map((bar, i) => {
            const maxVal = Math.max(balanceSheet.totalAssets, 1);
            const height = Math.max((bar.value / maxVal) * 100, 2);
            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <span className="text-xs font-mono mb-1">{formatCurrency(bar.value)}</span>
                <div className="w-full rounded-t-md transition-all duration-500" style={{ height: `${height}%`, backgroundColor: bar.color, minHeight: '4px' }} />
                <span className="text-xs text-[var(--tx2)] mt-2">{bar.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Income vs Expenses Chart */}
      <div className="mb-6">
        <h3 className="font-bold text-[var(--accent)] mb-3">Ingresos vs Gastos</h3>
        <div className="flex items-end gap-4 h-40 p-4 bg-[var(--bg3)] rounded-lg">
          {[
            { label: 'Ingresos', value: incomeStatement.revenue.reduce((s, r) => s + r.amount, 0), color: '#2ECC71' },
            { label: 'Costo Ventas', value: incomeStatement.costOfSales.reduce((s, r) => s + r.amount, 0), color: '#f0ad4e' },
            { label: 'Gastos Op.', value: incomeStatement.operatingExpenses.reduce((s, r) => s + r.amount, 0), color: '#FF6B6B' },
            { label: 'Utilidad', value: incomeStatement.netIncome, color: incomeStatement.netIncome >= 0 ? '#1E90FF' : '#FF6B6B' },
          ].map((bar, i) => {
            const maxVal = Math.max(incomeStatement.revenue.reduce((s, r) => s + r.amount, 0), 1);
            const height = Math.max((Math.abs(bar.value) / maxVal) * 100, 2);
            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <span className="text-xs font-mono mb-1">{formatCurrency(bar.value)}</span>
                <div className="w-full rounded-t-md transition-all duration-500" style={{ height: `${height}%`, backgroundColor: bar.color, minHeight: '4px' }} />
                <span className="text-xs text-[var(--tx2)] mt-2">{bar.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Account Distribution */}
      <div>
        <h3 className="font-bold text-[var(--accent)] mb-3">Distribución de Cuentas</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { label: 'Activos Corrientes', value: balanceSheet.currentAssets.reduce((s, a) => s + a.amount, 0), color: '#87CEEB' },
            { label: 'Activos No Corrientes', value: balanceSheet.nonCurrentAssets.reduce((s, a) => s + a.amount, 0), color: '#5DADE2' },
            { label: 'Pasivos Corrientes', value: balanceSheet.currentLiabilities.reduce((s, l) => s + l.amount, 0), color: '#FF6B6B' },
            { label: 'Pasivos No Corrientes', value: balanceSheet.nonCurrentLiabilities.reduce((s, l) => s + l.amount, 0), color: '#E74C3C' },
            { label: 'Patrimonio', value: balanceSheet.totalEquity, color: '#2ECC71' },
            { label: 'Utilidad Neta', value: incomeStatement.netIncome, color: '#1E90FF' },
          ].map((item, i) => (
            <div key={i} className="p-3 bg-[var(--bg3)] rounded-lg">
              <div className="text-xs text-[var(--tx3)]">{item.label}</div>
              <div className="text-lg font-bold" style={{ color: item.color }}>{formatCurrency(item.value)}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ============================================================
// CHATBOX
// ============================================================
function Chatbox() {
  const store = useAccountingStore();
  const { chatMessages, addChatMessage, addJournalLines, isProcessing, setProcessing } = store;
  const [input, setInput] = useState('');
  const [visible, setVisible] = useState(true);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput('');
    
    addChatMessage({
      id: `msg-${Date.now()}`,
      role: 'user',
      content: userMsg,
      timestamp: Date.now(),
    });

    setProcessing(true);

    try {
      // Try LLM first
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });

      if (res.ok) {
        const data = await res.json();
        
        if (data.transactions && data.transactions.length > 0) {
          const allLines: JournalLine[] = [];
          const notes: string[] = [];
          
          for (const tx of data.transactions) {
            for (const line of tx.lines) {
              allLines.push({
                accountCode: line.accountCode || '',
                accountName: line.accountName || '',
                debit: parseFloat(line.debit) || 0,
                credit: parseFloat(line.credit) || 0,
              });
            }
            if (tx.explanation) notes.push(tx.explanation);
          }

          // Add custom accounts if needed
          if (data.newAccounts && data.newAccounts.length > 0) {
            for (const na of data.newAccounts) {
              addCustomAccount(na.name, na.category);
            }
          }

          // Add entries by transaction
          for (const tx of data.transactions) {
            if (tx.lines && tx.lines.length > 0) {
              addJournalLines(tx.lines, tx.description || 'Transacción');
            }
          }

          addChatMessage({
            id: `msg-${Date.now()}`,
            role: 'bot',
            content: `✅ ¡Resuelto! Se generaron ${allLines.length} movimientos en ${data.transactions.length} transacciones.${notes.length > 0 ? '\n\n' + notes.join('\n') : ''}${data.summary ? '\n\n📋 ' + data.summary : ''}`,
            timestamp: Date.now(),
          });
        } else if (data.summary) {
          addChatMessage({
            id: `msg-${Date.now()}`,
            role: 'bot',
            content: data.summary,
            timestamp: Date.now(),
          });
        } else {
          // Fallback to local parser
          fallbackToLocal(userMsg);
        }
      } else {
        // Fallback to local parser
        fallbackToLocal(userMsg);
      }
    } catch {
      // Fallback to local parser on error
      fallbackToLocal(userMsg);
    } finally {
      setProcessing(false);
    }
  };

  const fallbackToLocal = (text: string) => {
    const result = parseTransactionLocal(text);
    
    if (result.lines.length > 0) {
      addJournalLines(result.lines, text);
      addChatMessage({
        id: `msg-${Date.now()}`,
        role: 'bot',
        content: `✅ ¡Resuelto! Se generaron ${result.lines.length} movimientos.${result.notes.length > 0 ? '\n\n📝 Notas:\n' + result.notes.join('\n') : ''}`,
        timestamp: Date.now(),
      });
    } else {
      addChatMessage({
        id: `msg-${Date.now()}`,
        role: 'bot',
        content: '❌ No pude interpretar el ejercicio. Prueba con frases como:\n• "compró mercancía por 50000 y pagó con cheque"\n• "ventas de contado por 30000"\n• "se pagaron sueldos por 15000 con cheque"\n• "un cliente puso 2000 en caja con un cheque"',
        timestamp: Date.now(),
      });
    }
  };

  const loadExample = () => {
    const example = "Los saldos iniciales son: Caja 50,000, Bancos 100,000, Clientes 30,000, Documentos por cobrar 20,000, Inventario 60,000, Capital 260,000.\n\nTransacciones del periodo:\n1. Se compró mercancía por C$40,000 y se pagó con cheque.\n2. Ventas de contado por C$55,000.\n3. Ventas a crédito por C$25,000.\n4. Se pagaron gastos de administración con cheque por C$8,000.\n5. Se pagaron gastos de ventas con cheque por C$5,000.\n6. El banco envió nota de crédito por intereses ganados de C$1,500.\n7. El banco envió nota de débito por comisión bancaria de C$300.";
    setInput(example);
  };

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="fixed bottom-5 right-5 w-14 h-14 rounded-full bg-[var(--accent)] text-white text-2xl flex items-center justify-center shadow-lg z-50 hover:scale-110 transition-transform"
      >
        💬
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 w-[370px] bg-[var(--cd)] rounded-2xl shadow-2xl border border-[var(--bd)] z-[100] flex flex-col max-h-[480px] max-md:w-[90%] max-md:right-[5%]">
      {/* Header */}
      <div className="bg-[var(--accent)] text-white px-4 py-2.5 rounded-t-2xl font-bold flex justify-between items-center">
        💬 Asistente Contable IA
        <button onClick={() => setVisible(false)} className="bg-transparent text-white border-none text-xl cursor-pointer">✖</button>
      </div>
      
      {/* Messages */}
      <div ref={chatRef} className="p-3 flex flex-col gap-2 overflow-y-auto flex-1 max-h-[300px]">
        {chatMessages.length === 0 && (
          <div className="bg-[var(--bg3)] p-3 rounded-xl text-sm self-start text-[var(--tx)]">
            👋 Escribe tu ejercicio contable y lo resolveré completo. Puedes describir transacciones en lenguaje natural.
          </div>
        )}
        {chatMessages.map(msg => (
          <div key={msg.id} className={`p-2.5 rounded-xl text-sm max-w-[90%] whitespace-pre-wrap ${
            msg.role === 'user' ? 'bg-[var(--primary)] self-end text-[#1A1A1A]' : 'bg-[var(--bg3)] self-start text-[var(--tx)]'
          }`}>
            {msg.content}
          </div>
        ))}
        {isProcessing && (
          <div className="bg-[var(--bg3)] p-2.5 rounded-xl text-sm self-start text-[var(--tx)] animate-pulse">
            🤔 Analizando ejercicio contable...
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="flex gap-1 px-3 py-1">
        <button onClick={loadExample} className="bg-[var(--accent)] text-white px-2 py-1 rounded text-xs font-semibold hover:opacity-90">
          📋 Ejemplo
        </button>
        <button onClick={() => { store.clearAllEntries(); addChatMessage({ id: `msg-${Date.now()}`, role: 'bot', content: '🧹 Datos reiniciados.', timestamp: Date.now() }); }}
          className="bg-[var(--bg3)] text-[var(--tx)] border border-[var(--bd)] px-2 py-1 rounded text-xs font-semibold hover:border-[var(--accent)]">
          🧹 Limpiar
        </button>
      </div>
      
      {/* Input */}
      <div className="flex border-t border-[var(--bd)] p-2">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }}}
          placeholder="Describe la transacción..."
          className="flex-1 bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-2 py-1.5 text-sm resize-none h-11 font-[inherit]"
        />
        <button onClick={handleSend} disabled={isProcessing}
          className="bg-[var(--accent)] text-white px-3 py-1.5 rounded-md text-sm font-semibold ml-2 hover:opacity-90 disabled:opacity-50">
          ▶
        </button>
      </div>
    </div>
  );
}

// ============================================================
// PLACEHOLDER TABS (Simplified versions)
// ============================================================
function SpreadsheetTab() {
  const rows = Array.from({ length: 50 }, (_, i) => ({
    num: i + 1,
    date: `2025-0${(i % 3) + 1}-${String((i % 28) + 1).padStart(2, '0')}`,
    desc: `Concepto ${i + 1}`,
    cat: i % 2 === 0 ? 'Ventas' : 'Gastos',
    income: (Math.random() * 10000).toFixed(2),
    expense: (Math.random() * 5000).toFixed(2),
  }));

  return (
    <Card title="📋 Hoja de Cálculo (50 filas)">
      <div className="max-h-[450px] overflow-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">#</th>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">Fecha</th>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">Descripción</th>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">Categoría</th>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">Ingreso</th>
              <th className="bg-[var(--primary)] text-white px-2 py-1 border border-[var(--bd)]">Egreso</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.num} className="hover:bg-[var(--hover-row)]">
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.num}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.date}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.desc}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)]">{r.cat}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">${r.income}</td>
                <td className="px-2 py-1 border border-[var(--bd)] bg-[var(--card-bg)] text-right font-mono">${r.expense}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function InvoicesTab() {
  return (
    <Card title="🧾 Facturas">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Gestión de facturas con numeración automática, IVA y retenciones.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Facturas Emitidas', 'Facturas Recibidas', 'Facturas Pendientes'].map((title, i) => (
            <div key={i} className="p-4 bg-[var(--bg3)] rounded-lg text-center">
              <div className="text-2xl font-bold text-[var(--accent)]">{[12, 8, 3][i]}</div>
              <div className="text-sm text-[var(--tx2)]">{title}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function ClientsTab() {
  return (
    <Card title="👥 Clientes y Proveedores">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Gestión completa de clientes y proveedores con saldos y vencimientos.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-[var(--bg3)] rounded-lg">
            <h3 className="font-bold text-[var(--accent)] mb-2">👥 Clientes (15)</h3>
            <div className="text-sm text-[var(--tx2)]">Saldo total pendiente: <span className="font-mono text-[var(--accent)]">$45,200.00</span></div>
          </div>
          <div className="p-4 bg-[var(--bg3)] rounded-lg">
            <h3 className="font-bold text-[var(--accent)] mb-2">🏭 Proveedores (10)</h3>
            <div className="text-sm text-[var(--tx2)]">Saldo total pendiente: <span className="font-mono text-[var(--danger)]">$28,500.00</span></div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function BudgetsTab() {
  return (
    <Card title="💰 Presupuestos">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Comparación de presupuesto vs. ejecución real por departamento.</p>
        <div className="flex items-end gap-2 h-40 p-4 bg-[var(--bg3)] rounded-lg">
          {['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'].map((month, i) => {
            const budget = 20000 + Math.random() * 5000;
            const real = budget * (0.85 + Math.random() * 0.3);
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex gap-0.5 items-end justify-center" style={{ height: '100px' }}>
                  <div className="w-1/2 rounded-t" style={{ height: `${(budget / 25000) * 100}%`, backgroundColor: '#87CEEB' }} />
                  <div className="w-1/2 rounded-t" style={{ height: `${(real / 25000) * 100}%`, backgroundColor: real > budget ? '#FF6B6B' : '#2ECC71' }} />
                </div>
                <span className="text-xs">{month}</span>
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#87CEEB] inline-block" /> Presupuesto</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-[#2ECC71] inline-block" /> Real</span>
        </div>
      </div>
    </Card>
  );
}

function ReconTab() {
  return (
    <Card title="🏦 Conciliación Bancaria">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Conciliación automática de movimientos bancarios.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Conciliados', 'Pendientes', 'Diferencias'].map((t, i) => (
            <div key={i} className="p-4 bg-[var(--bg3)] rounded-lg text-center">
              <div className="text-2xl font-bold text-[var(--accent)]">{[14, 2, 0][i]}</div>
              <div className="text-sm text-[var(--tx2)]">{t}</div>
            </div>
          ))}
        </div>
        <button className="bg-[var(--accent)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90">🔄 Conciliar</button>
      </div>
    </Card>
  );
}

function TaxesTab() {
  return (
    <Card title="📑 Impuestos">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Cálculo automático de IVA, ISR e impuestos locales.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-[var(--bg3)] rounded-lg">
            <h3 className="font-bold mb-2">IVA</h3>
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span>IVA Trasladado:</span><span className="font-mono text-[var(--success)]">$8,500.00</span></div>
              <div className="flex justify-between"><span>IVA Acreditable:</span><span className="font-mono text-[var(--danger)]">$5,200.00</span></div>
              <div className="flex justify-between font-bold border-t border-[var(--bd)] pt-1"><span>IVA a Pagar:</span><span className="font-mono text-[var(--accent)]">$3,300.00</span></div>
            </div>
          </div>
          <div className="p-4 bg-[var(--bg3)] rounded-lg">
            <h3 className="font-bold mb-2">ISR</h3>
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span>Utilidad antes de ISR:</span><span className="font-mono">$45,000.00</span></div>
              <div className="flex justify-between"><span>Tasa:</span><span className="font-mono">30%</span></div>
              <div className="flex justify-between font-bold border-t border-[var(--bd)] pt-1"><span>ISR Estimado:</span><span className="font-mono text-[var(--accent)]">$13,500.00</span></div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

function ReportsTab() {
  return (
    <Card title="📁 Reportes">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Genera reportes financieros completos con un clic.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['Balance General', 'Estado de Resultados', 'Flujo de Efectivo', 'Balanza de Comprobación', 'Catálogo de Cuentas', 'Auxiliar de Cuentas'].map((r, i) => (
            <button key={i} className="p-4 bg-[var(--bg3)] rounded-lg text-left hover:bg-[var(--hv)] transition-colors border border-transparent hover:border-[var(--accent)]">
              <div className="font-semibold text-sm">{r}</div>
              <div className="text-xs text-[var(--tx3)] mt-1">Generar PDF</div>
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

function MarketTab() {
  return (
    <Card title="🛒 Marketplace">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Plantillas y add-ons descargables para potenciar tu contabilidad.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { name: 'Planilla de Nómina', price: 'Gratis', type: 'free' },
            { name: 'Control de Inventario', price: '$9.99', type: 'paid' },
            { name: 'Facturación Electrónica', price: '$19.99', type: 'paid' },
            { name: 'Reportes Gerenciales', price: 'Gratis', type: 'free' },
            { name: 'CRM Integrado', price: '$14.99', type: 'paid' },
            { name: 'Conciliación Auto', price: '$24.99', type: 'paid' },
          ].map((item, i) => (
            <div key={i} className="p-3 bg-[var(--bg3)] rounded-lg">
              <div className="font-semibold text-sm">{item.name}</div>
              <div className={`text-sm font-bold mt-1 ${item.type === 'free' ? 'text-[var(--success)]' : 'text-[var(--accent)]'}`}>{item.price}</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function BlogTab() {
  return (
    <Card title="📰 Blog">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Artículos sobre contabilidad, finanzas y gestión empresarial.</p>
        {['Principios de Contabilidad Generalmente Aceptados', 'Cómo hacer un Balance General', 'Depreciación: Métodos y Aplicación', 'Análisis de Estados Financieros', 'Contabilidad Electrónica: Guía Completa'].map((title, i) => (
          <div key={i} className="p-3 bg-[var(--bg3)] rounded-lg hover:bg-[var(--hv)] cursor-pointer transition-colors">
            <div className="font-semibold text-sm">{title}</div>
            <div className="text-xs text-[var(--tx3)] mt-1">Hace {i + 1} día{i > 0 ? 's' : ''} • 5 min lectura</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CreatorsTab() {
  return (
    <Card title="🎥 Creadores Financieros">
      <div className="space-y-4">
        <p className="text-[var(--tx2)]">Canales recomendados de educación financiera.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { name: 'Contabilidad Fácil', platform: 'YouTube', subs: '120K' },
            { name: 'Finanzas Personales', platform: 'YouTube', subs: '85K' },
            { name: 'El Contador Digital', platform: 'TikTok', subs: '200K' },
            { name: 'Impuestos al Día', platform: 'YouTube', subs: '45K' },
            { name: 'MBA en Casa', platform: 'YouTube', subs: '95K' },
            { name: 'Contador TikTok', platform: 'TikTok', subs: '150K' },
          ].map((c, i) => (
            <div key={i} className="p-3 bg-[var(--bg3)] rounded-lg text-center">
              <div className="font-semibold text-sm">{c.name}</div>
              <div className="text-xs text-[var(--tx3)] mt-1">{c.platform} • {c.subs} suscriptores</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function PricingTab() {
  return (
    <Card title="💎 Planes">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { name: 'Free', price: '$0', features: ['1 usuario', '50 asientos/mes', 'Reportes básicos', 'Chat limitado'], color: '#87CEEB' },
          { name: 'Pro', price: '$19/mes', features: ['5 usuarios', 'Asientos ilimitados', 'Reportes completos', 'Chat IA ilimitado', 'Exportar PDF', 'Facturación'], color: '#1E90FF', popular: true },
          { name: 'Enterprise', price: '$49/mes', features: ['Usuarios ilimitados', 'Todo Pro +', 'API Access', 'Soporte 24/7', 'Multi-empresa', 'Auditoría'], color: '#2ECC71' },
        ].map((plan, i) => (
          <div key={i} className={`p-5 bg-[var(--bg3)] rounded-xl text-center ${plan.popular ? 'ring-2 ring-[var(--accent)]' : ''}`}>
            {plan.popular && <div className="text-xs font-bold text-[var(--accent)] mb-2">⭐ MÁS POPULAR</div>}
            <div className="text-xl font-bold" style={{ color: plan.color }}>{plan.name}</div>
            <div className="text-2xl font-bold my-2">{plan.price}</div>
            <ul className="text-sm text-left space-y-2 mb-4">
              {plan.features.map((f, j) => <li key={j}>✅ {f}</li>)}
            </ul>
            <button className="bg-[var(--accent)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90 w-full">
              Elegir Plan
            </button>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ProfileTab() {
  return (
    <Card title="👤 Perfil">
      <div className="max-w-md space-y-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-2xl font-bold">CM</div>
          <div>
            <div className="font-bold text-lg">Carlos Mendoza García</div>
            <div className="text-sm text-[var(--tx2)]">Director Financiero</div>
          </div>
        </div>
        <div className="space-y-3">
          <div><label className="text-xs text-[var(--tx3)]">Email</label><input defaultValue="carlos@financeflow.es" className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-[var(--tx3)]">Empresa</label><input defaultValue="FinanceFlow S.A." className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-[var(--tx3)]">RFC</label><input defaultValue="FLO240101XXX" className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm" /></div>
        </div>
        <button className="bg-[var(--accent)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90">💾 Guardar Cambios</button>
      </div>
    </Card>
  );
}

function ContactTab() {
  return (
    <Card title="📞 Contacto">
      <div className="space-y-4 max-w-md">
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-[var(--bg3)] rounded-lg">
            <span>📧</span>
            <div><div className="font-semibold text-sm">Email</div><div className="text-sm text-[var(--tx2)]">soporte@financeflow.es</div></div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[var(--bg3)] rounded-lg">
            <span>📱</span>
            <div><div className="font-semibold text-sm">WhatsApp</div><div className="text-sm text-[var(--tx2)]">+34 612 345 678</div></div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[var(--bg3)] rounded-lg">
            <span>🕐</span>
            <div><div className="font-semibold text-sm">Horario</div><div className="text-sm text-[var(--tx2)]">Lun-Vie 9:00-18:00</div></div>
          </div>
        </div>
        <div className="space-y-3">
          <input placeholder="Tu nombre" className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm" />
          <input placeholder="Tu email" className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm" />
          <textarea placeholder="Tu mensaje..." className="w-full bg-[var(--input-bg)] text-[var(--tx)] border border-[var(--bd)] rounded-md px-3 py-2 text-sm h-24 resize-none" />
          <button className="bg-[var(--accent)] text-white px-4 py-2 rounded-md text-sm font-semibold hover:opacity-90 w-full">Enviar Mensaje</button>
        </div>
      </div>
    </Card>
  );
}
