// ============================================================
// CONSTANTS - Categories, Colors, Months
// ============================================================

export const CATEGORY_COLORS = {
  Food: '#4f8ef7',
  Transport: '#22c55e',
  Shopping: '#a855f7',
  Health: '#ef4444',
  Entertainment: '#f59e0b',
  Utilities: '#06b6d4',
  Rent: '#f97316',
  Other: '#8b5cf6',
};

export const CATEGORY_EMOJIS = {
  Food: '🍔',
  Transport: '🚗',
  Shopping: '🛍️',
  Health: '💊',
  Entertainment: '🎬',
  Utilities: '⚡',
  Rent: '🏠',
  Other: '📦',
};

export const CATEGORY_ICONS = {
  Food: 'bi-basket2',
  Transport: 'bi-car-front',
  Shopping: 'bi-bag',
  Health: 'bi-heart-pulse',
  Entertainment: 'bi-controller',
  Utilities: 'bi-lightning-charge',
  Rent: 'bi-house',
  Other: 'bi-box',
};

export const CATEGORIES = Object.keys(CATEGORY_COLORS);

export const MONTHS = [
  'January', 'February', 'March', 'April',
  'May', 'June', 'July', 'August',
  'September', 'October', 'November', 'December',
];

export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const DEFAULT_BUDGETS = {
  Food: 500,
  Transport: 200,
  Shopping: 300,
  Health: 150,
  Entertainment: 200,
  Utilities: 250,
  Rent: 1200,
  Other: 200,
};

export const STORAGE_KEYS = {
  EXPENSES: 'expensio_expenses_v2',
  BUDGETS: 'expensio_budgets_v2',
};
