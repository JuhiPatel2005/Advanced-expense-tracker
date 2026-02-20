// ============================================================
// UTILITY HELPERS
// ============================================================

import { CATEGORIES, CATEGORY_COLORS, MONTHS_SHORT } from './constants';

/**
 * Generate a unique ID
 */
export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/**
 * Format number as USD currency
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format date string nicely
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/**
 * Get today's date as YYYY-MM-DD
 */
export function todayISO() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Generate seed data for demo purposes
 */
export function generateSeedData() {
  const now = new Date();
  const expenses = [];
  const descriptions = {
    Food: ['Grocery run', 'Restaurant dinner', 'Coffee & snacks', 'Lunch delivery', 'Farmers market'],
    Transport: ['Uber ride', 'Gas station', 'Parking fee', 'Bus pass', 'Train ticket'],
    Shopping: ['Amazon order', 'Clothing store', 'Electronics purchase', 'Home goods', 'Books'],
    Health: ['Pharmacy', 'Gym membership', 'Doctor visit', 'Vitamins', 'Dental checkup'],
    Entertainment: ['Netflix subscription', 'Movie tickets', 'Concert tickets', 'Streaming service', 'Game purchase'],
    Utilities: ['Internet bill', 'Electric bill', 'Water bill', 'Phone bill', 'Gas bill'],
    Rent: ['Monthly rent', 'Rental deposit', 'Maintenance fee'],
    Other: ['Miscellaneous', 'Gift', 'Donation', 'Subscription'],
  };

  for (let i = 5; i >= 0; i--) {
    const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const count = Math.floor(Math.random() * 10) + 8;
    for (let j = 0; j < count; j++) {
      const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
      const descList = descriptions[cat];
      const desc = descList[Math.floor(Math.random() * descList.length)];
      const day = Math.floor(Math.random() * 28) + 1;
      const amount = parseFloat((Math.random() * (cat === 'Rent' ? 1200 : 200) + 10).toFixed(2));
      expenses.push({
        id: generateId(),
        description: desc,
        amount,
        category: cat,
        date: new Date(month.getFullYear(), month.getMonth(), day).toISOString().split('T')[0],
        note: '',
        createdAt: Date.now(),
      });
    }
  }
  return expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Export array of expenses to CSV file download
 */
export function exportToCSV(expenses) {
  const headers = ['Date', 'Description', 'Category', 'Amount', 'Note'];
  const rows = expenses.map((e) => [
    e.date,
    `"${e.description.replace(/"/g, '""')}"`,
    e.category,
    e.amount.toFixed(2),
    `"${(e.note || '').replace(/"/g, '""')}"`,
  ]);
  const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expensio_export_${todayISO()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Build monthly trend data for the last N months
 */
export function buildMonthlyTrends(expenses, months = 6) {
  const now = new Date();
  return Array.from({ length: months }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (months - 1 - i), 1);
    const total = expenses
      .filter((e) => {
        const ed = new Date(e.date);
        return ed.getMonth() === d.getMonth() && ed.getFullYear() === d.getFullYear();
      })
      .reduce((sum, e) => sum + e.amount, 0);
    return { month: MONTHS_SHORT[d.getMonth()], total: parseFloat(total.toFixed(2)), year: d.getFullYear() };
  });
}

/**
 * Build category breakdown for a given month/year
 */
export function buildCategoryBreakdown(expenses, budgets, month, year) {
  const filtered = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === month && d.getFullYear() === year;
  });
  const map = {};
  filtered.forEach((e) => {
    map[e.category] = (map[e.category] || 0) + e.amount;
  });
  return CATEGORIES.map((cat) => ({
    category: cat,
    spent: parseFloat((map[cat] || 0).toFixed(2)),
    budget: budgets[cat] || 0,
    color: CATEGORY_COLORS[cat],
    percentage: budgets[cat] > 0 ? Math.round(((map[cat] || 0) / budgets[cat]) * 100) : 0,
  }));
}
