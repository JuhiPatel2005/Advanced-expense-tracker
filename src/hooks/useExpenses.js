// ============================================================
// CUSTOM HOOKS
// ============================================================

import { useMemo, useState } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';
import { buildMonthlyTrends, buildCategoryBreakdown } from '../utils/helpers';

/**
 * useFilteredExpenses
 * Returns expenses filtered by search, category, month, year
 */
export function useFilteredExpenses({ search = '', category = 'All', month, year } = {}) {
  const { expenses } = useExpenseContext();
  return useMemo(() => {
    return expenses.filter((e) => {
      const d = new Date(e.date);
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        e.description.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q) ||
        (e.note && e.note.toLowerCase().includes(q));
      const matchCat = !category || category === 'All' || e.category === category;
      const matchMonth = month === undefined || month === null || d.getMonth() === month;
      const matchYear = !year || d.getFullYear() === year;
      return matchSearch && matchCat && matchMonth && matchYear;
    });
  }, [expenses, search, category, month, year]);
}

/**
 * useMonthlyStats
 * Returns stats for a specific month/year
 */
export function useMonthlyStats(month, year) {
  const { expenses, budgets } = useExpenseContext();
  return useMemo(() => {
    const monthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === month && d.getFullYear() === year;
    });
    const total = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const totalBudget = Object.values(budgets).reduce((s, v) => s + v, 0);
    const byCategory = {};
    monthExpenses.forEach((e) => {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
    });
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
    return {
      total: parseFloat(total.toFixed(2)),
      count: monthExpenses.length,
      totalBudget,
      budgetUsedPct: totalBudget > 0 ? Math.round((total / totalBudget) * 100) : 0,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      avgPerDay: parseFloat((total / 30).toFixed(2)),
    };
  }, [expenses, budgets, month, year]);
}

/**
 * useMonthlyTrends
 * Returns last 6 months of spending data for charts
 */
export function useMonthlyTrends(monthCount = 6) {
  const { expenses } = useExpenseContext();
  return useMemo(() => buildMonthlyTrends(expenses, monthCount), [expenses, monthCount]);
}

/**
 * useCategoryBreakdown
 * Returns category breakdown with budget comparison for a month
 */
export function useCategoryBreakdown(month, year) {
  const { expenses, budgets } = useExpenseContext();
  return useMemo(
    () => buildCategoryBreakdown(expenses, budgets, month, year),
    [expenses, budgets, month, year]
  );
}

/**
 * useBudgetAlerts
 * Returns categories that have exceeded 80% of budget
 */
export function useBudgetAlerts(month, year) {
  const breakdown = useCategoryBreakdown(month, year);
  return useMemo(
    () =>
      breakdown
        .filter((b) => b.budget > 0 && b.spent > 0 && b.spent / b.budget >= 0.8)
        .map((b) => ({
          ...b,
          pct: Math.round((b.spent / b.budget) * 100),
          isOver: b.spent > b.budget,
        }))
        .sort((a, b) => b.pct - a.pct),
    [breakdown]
  );
}

/**
 * useSearchAndFilter
 * Provides state management for expense list filters
 */
export function useSearchAndFilter() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [month, setMonth] = useState(null);
  const [sortBy, setSortBy] = useState('date_desc');

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setMonth(null);
    setSortBy('date_desc');
  };

  const hasActiveFilters = search || category !== 'All' || month !== null;

  return {
    search, setSearch,
    category, setCategory,
    month, setMonth,
    sortBy, setSortBy,
    resetFilters,
    hasActiveFilters,
  };
}
