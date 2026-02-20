// ============================================================
// APP.JS - Root Component
// ============================================================

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import Analytics from './components/Analytics';
import Budgets from './components/Budgets';
import AddExpenseModal from './components/AddExpenseModal';
import BudgetModal from './components/BudgetModal';
import { MONTHS } from './utils/constants';

const TAB_TITLES = {
  dashboard: { title: 'Dashboard', sub: 'Overview of your finances' },
  expenses:  { title: 'Expenses',  sub: 'Search, filter and manage all transactions' },
  analytics: { title: 'Analytics', sub: 'Charts and spending insights' },
  budgets:   { title: 'Budgets',   sub: 'Track spending limits by category' },
};

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  const now = new Date();
  const tabInfo = TAB_TITLES[activeTab];

  return (
    <>
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="main-wrapper" style={{ marginLeft: 'var(--sidebar-width)', minHeight: '100vh', padding: '28px 32px' }}>
        {/* Page Header */}
        <div className="page-header">
          <div>
            <h1 className="page-title">{tabInfo.title}</h1>
            <p className="page-subtitle">{tabInfo.sub}</p>
          </div>
          <div className="d-flex gap-2 align-items-center">
            <span style={{ fontSize: 13, color: 'var(--text-muted)', marginRight: 4 }}>
              {MONTHS[now.getMonth()]} {now.getFullYear()}
            </span>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setShowBudgetModal(true)}
            >
              <i className="bi bi-wallet2 me-1" />
              Budgets
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setShowAddModal(true)}
            >
              <i className="bi bi-plus-lg me-1" />
              Add Expense
            </button>
          </div>
        </div>

        {/* Pages */}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'expenses'  && <ExpenseList />}
        {activeTab === 'analytics' && <Analytics />}
        {activeTab === 'budgets'   && <Budgets onOpenBudgetModal={() => setShowBudgetModal(true)} />}
      </main>

      {/* Modals */}
      <AddExpenseModal show={showAddModal} onClose={() => setShowAddModal(false)} />
      <BudgetModal show={showBudgetModal} onClose={() => setShowBudgetModal(false)} />
    </>
  );
}
