// ============================================================
// FinanceFlow - Zustand Store
// Global state management for the accounting application
// ============================================================

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  JournalEntry,
  JournalLine,
  ChatMessage,
  TrialBalanceRow,
  IncomeStatement,
  BalanceSheet,
  LedgerAccount,
} from './accounting/types';
import {
  generateLedger,
  generateTrialBalance,
  generateIncomeStatement,
  generateBalanceSheet,
} from './accounting/engine';

interface AccountingState {
  // Journal entries
  journalEntries: JournalEntry[];
  
  // Chat messages
  chatMessages: ChatMessage[];
  
  // Active tab
  activeTab: string;
  
  // Theme
  isDark: boolean;
  
  // Chatbox visibility
  chatVisible: boolean;
  
  // Loading state
  isProcessing: boolean;
  
  // Actions
  addJournalEntry: (entry: JournalEntry) => void;
  addJournalLines: (lines: JournalLine[], description: string) => void;
  removeJournalEntry: (id: string) => void;
  clearAllEntries: () => void;
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;
  setActiveTab: (tab: string) => void;
  toggleTheme: () => void;
  setChatVisible: (visible: boolean) => void;
  setProcessing: (processing: boolean) => void;
  
  // Computed
  getLedger: () => LedgerAccount[];
  getTrialBalance: () => TrialBalanceRow[];
  getIncomeStatement: () => IncomeStatement;
  getBalanceSheet: () => BalanceSheet;
}

let entryCounter = 0;

export const useAccountingStore = create<AccountingState>()(
  persist(
    (set, get) => ({
      journalEntries: [],
      chatMessages: [],
      activeTab: 'landing',
      isDark: false,
      chatVisible: true,
      isProcessing: false,
      
      addJournalEntry: (entry) => set((state) => ({
        journalEntries: [...state.journalEntries, entry],
      })),
      
      addJournalLines: (lines, description) => {
        if (lines.length === 0) return;
        entryCounter++;
        const entry: JournalEntry = {
          id: `entry-${Date.now()}-${entryCounter}`,
          date: new Date().toISOString().slice(0, 10),
          description,
          lines,
          isBalanced: lines.reduce((s, l) => s + l.debit, 0) === lines.reduce((s, l) => s + l.credit, 0),
        };
        set((state) => ({
          journalEntries: [...state.journalEntries, entry],
        }));
      },
      
      removeJournalEntry: (id) => set((state) => ({
        journalEntries: state.journalEntries.filter(e => e.id !== id),
      })),
      
      clearAllEntries: () => set({ journalEntries: [] }),
      
      addChatMessage: (msg) => set((state) => ({
        chatMessages: [...state.chatMessages, msg],
      })),
      
      clearChat: () => set({ chatMessages: [] }),
      
      setActiveTab: (tab) => set({ activeTab: tab }),
      
      toggleTheme: () => set((state) => {
        const newDark = !state.isDark;
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', newDark);
        }
        return { isDark: newDark };
      }),
      
      setChatVisible: (visible) => set({ chatVisible: visible }),
      
      setProcessing: (processing) => set({ isProcessing: processing }),
      
      getLedger: () => generateLedger(get().journalEntries),
      getTrialBalance: () => generateTrialBalance(get().journalEntries),
      getIncomeStatement: () => generateIncomeStatement(get().journalEntries),
      getBalanceSheet: () => generateBalanceSheet(get().journalEntries),
    }),
    {
      name: 'financeflow-storage',
      partialize: (state) => ({
        journalEntries: state.journalEntries,
        chatMessages: state.chatMessages,
        isDark: state.isDark,
      }),
    }
  )
);
