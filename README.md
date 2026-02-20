# 💸 Expensio — Advanced Expense Tracker

> A production-grade, portfolio-ready expense tracking application built with React, Bootstrap 5, and Recharts.

![React](https://img.shields.io/badge/React-18.2-61dafb?logo=react) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?logo=bootstrap) ![Recharts](https://img.shields.io/badge/Recharts-2.8-ff6b6b) ![Context API](https://img.shields.io/badge/Context%20API-State%20Mgmt-success)

---

## ✨ Features

- **📊 Dashboard** — Overview with stat cards, line chart, donut chart, recent transactions
- **📋 Expense List** — Search, filter by category/month, sort, delete with confirm, export CSV
- **📈 Analytics** — Bar charts, stacked category breakdown, monthly trends, top categories
- **💰 Budgets** — Per-category budget tracking with progress bars, over-budget alerts
- **🔔 Budget Alerts** — Auto-triggered warnings at 80% and 100% budget usage
- **🌙 Dark Theme** — Professional dark UI with CSS variables for easy theming
- **💾 Persistence** — LocalStorage saves all data between sessions
- **📱 Responsive** — Works on desktop, tablet, and mobile

---

## 🏗️ Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── Sidebar.jsx         # Navigation sidebar
│   ├── Dashboard.jsx        # Dashboard page
│   ├── ExpenseList.jsx      # Expenses table page
│   ├── Analytics.jsx        # Analytics charts page
│   ├── Budgets.jsx          # Budget tracking page
│   ├── StatCard.jsx         # Stat card widget
│   ├── CategoryBadge.jsx    # Colored category pill
│   ├── AlertBanner.jsx      # Budget alert messages
│   ├── AddExpenseModal.jsx  # Add expense form modal
│   ├── BudgetModal.jsx      # Edit budgets modal
│   └── ChartTooltip.jsx     # Shared recharts tooltip
│
├── context/
│   └── ExpenseContext.js    # Context API — global state
│
├── hooks/
│   └── useExpenses.js       # Custom hooks (filter, stats, trends, etc.)
│
├── utils/
│   ├── constants.js         # Categories, colors, months
│   └── helpers.js           # Formatters, CSV export, seed data
│
├── styles/
│   ├── global.css           # Global styles + Bootstrap overrides
│   ├── Sidebar.css          # Sidebar-specific styles
│   └── Dashboard.css        # Dashboard/shared page styles
│
├── App.js                   # Root component
└── index.js                 # Entry point
```

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Open in browser
http://localhost:3000
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI framework |
| **Context API** | Global state management (no Redux needed) |
| **Custom Hooks** | Reusable logic (`useFilteredExpenses`, `useMonthlyStats`, etc.) |
| **Bootstrap 5** | Responsive grid and UI components |
| **Bootstrap Icons** | Icon library |
| **Recharts** | Charts (Line, Bar, Pie) |
| **LocalStorage** | Data persistence |

---

## 📚 Key Technical Highlights (for Resume)

- **Context API** for centralized state without third-party libraries
- **5 Custom Hooks**: `useFilteredExpenses`, `useMonthlyStats`, `useMonthlyTrends`, `useCategoryBreakdown`, `useBudgetAlerts`
- **useMemo / useCallback** for performance optimization
- **CSV Export** utility function
- **Form Validation** with inline error handling
- **Responsive Design** using Bootstrap grid + CSS custom properties
- **Seed Data Generator** for demo-ready presentations
- Component separation with single-responsibility principle

---

## 🎨 Design Decisions

- Dark theme using CSS custom properties (easy to switch to light)
- Bootstrap 5 overridden with CSS variables for cohesive dark palette
- DM Sans + DM Mono font pairing for professional finance aesthetic
- Color-coded categories consistent across all charts and badges

---

## 📄 License

MIT — free to use for portfolio, learning, and production projects.
