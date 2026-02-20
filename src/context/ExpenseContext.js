// ============================================================
// EXPENSE CONTEXT - Global State Management via Context API
// ============================================================

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { generateSeedData } from '../utils/helpers';
import { DEFAULT_BUDGETS, STORAGE_KEYS } from '../utils/constants';

const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  // ── State ──────────────────────────────────────────────────
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.EXPENSES);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Failed to load expenses from storage', e);
    }
    return generateSeedData();
  });

  const [budgets, setBudgets] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.BUDGETS);
      if (stored) return { ...DEFAULT_BUDGETS, ...JSON.parse(stored) };
    } catch (e) {
      console.warn('Failed to load budgets from storage', e);
    }
    return DEFAULT_BUDGETS;
  });

  // ── Persist to localStorage ────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BUDGETS, JSON.stringify(budgets));
  }, [budgets]);

  // ── Actions ────────────────────────────────────────────────
  const addExpense = useCallback((expenseData) => {
    const newExpense = {
      ...expenseData,
      amount: parseFloat(expenseData.amount),
      createdAt: Date.now(),
    };
    setExpenses((prev) => [newExpense, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
  }, []);

  const updateExpense = useCallback((id, updates) => {
    setExpenses((prev) =>
      prev.map((e) => (e.id === id ? { ...e, ...updates, amount: parseFloat(updates.amount || e.amount) } : e))
    );
  }, []);

  const deleteExpense = useCallback((id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const updateBudget = useCallback((category, amount) => {
    setBudgets((prev) => ({ ...prev, [category]: parseFloat(amount) || 0 }));
  }, []);

  const updateAllBudgets = useCallback((newBudgets) => {
    setBudgets(newBudgets);
  }, []);

  const clearAllExpenses = useCallback(() => {
    if (window.confirm('Are you sure you want to delete all expenses? This cannot be undone.')) {
      setExpenses([]);
    }
  }, []);

  // ── Computed values ────────────────────────────────────────
  const totalAllTime = expenses.reduce((sum, e) => sum + e.amount, 0);

  const value = {
    expenses,
    budgets,
    totalAllTime,
    addExpense,
    updateExpense,
    deleteExpense,
    updateBudget,
    updateAllBudgets,
    clearAllExpenses,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenseContext() {
  const ctx = useContext(ExpenseContext);
  if (!ctx) throw new Error('useExpenseContext must be used within ExpenseProvider');
  return ctx;
}

export default ExpenseContext;
