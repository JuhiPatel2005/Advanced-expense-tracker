// ============================================================
// SIDEBAR COMPONENT
// ============================================================

import React from 'react';
import '../styles/Sidebar.css';
import { useMonthlyStats } from '../hooks/useExpenses';
import { formatCurrency } from '../utils/helpers';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2' },
  { id: 'expenses',  label: 'Expenses',  icon: 'bi-list-ul' },
  { id: 'analytics', label: 'Analytics', icon: 'bi-bar-chart' },
  { id: 'budgets',   label: 'Budgets',   icon: 'bi-wallet2' },
];

export default function Sidebar({ activeTab, onTabChange }) {
  const now = new Date();
  const stats = useMonthlyStats(now.getMonth(), now.getFullYear());
  const pct = Math.min(stats.budgetUsedPct, 100);
  const isOver = stats.total > stats.totalBudget;

  const progressColor = isOver
    ? 'var(--danger)'
    : pct > 80
    ? 'var(--warning)'
    : 'var(--accent)';

  return (
    <aside className="sidebar-wrapper">
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-logo">
          <div className="sidebar-brand-icon">
            <i className="bi bi-graph-up-arrow" />
          </div>
          <div>
            <div className="sidebar-brand-name">Expensio</div>
            <div className="sidebar-brand-tagline">Finance Tracker</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-section-label">Navigation</div>
      <nav>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
          >
            <i className={`bi ${item.icon} nav-icon`} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer budget summary */}
      <div className="sidebar-footer">
        <div className="budget-summary-label">Monthly Budget</div>
        <div className="budget-summary-box">
          <div className="budget-summary-amounts">
            <span className="budget-summary-spent">{formatCurrency(stats.total)}</span>
            <span
              className="budget-summary-total"
              style={{ color: isOver ? 'var(--danger)' : 'var(--success)' }}
            >
              {stats.budgetUsedPct}%
            </span>
          </div>
          <div className="progress">
            <div
              className="progress-bar"
              style={{ width: `${pct}%`, backgroundColor: progressColor }}
            />
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6, textAlign: 'right' }}>
            of {formatCurrency(stats.totalBudget)}
          </div>
        </div>
      </div>
    </aside>
  );
}
