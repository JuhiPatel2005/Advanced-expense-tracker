// ============================================================
// BUDGETS PAGE
// ============================================================

import React from 'react';
import { useCategoryBreakdown, useBudgetAlerts } from '../hooks/useExpenses';
import AlertBanner from '../components/AlertBanner';
import { formatCurrency } from '../utils/helpers';
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../utils/constants';
import '../styles/Dashboard.css';

export default function Budgets({ onOpenBudgetModal }) {
  const now = new Date();
  const breakdown = useCategoryBreakdown(now.getMonth(), now.getFullYear());
  const alerts = useBudgetAlerts(now.getMonth(), now.getFullYear());

  const totalSpent = breakdown.reduce((s, b) => s + b.spent, 0);
  const totalBudget = breakdown.reduce((s, b) => s + b.budget, 0);
  const overallPct = totalBudget > 0 ? Math.min(Math.round((totalSpent / totalBudget) * 100), 100) : 0;

  return (
    <div className="fade-in-up">
      <AlertBanner alerts={alerts} />

      {/* Overall Summary */}
      <div className="chart-card mb-4">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h6 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 8 }}>
              Overall Monthly Budget
            </h6>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
              <span style={{ fontSize: 28, fontWeight: 800, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                {formatCurrency(totalSpent)}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>of {formatCurrency(totalBudget)}</span>
            </div>
            <div className="progress mb-2" style={{ height: 8 }}>
              <div
                className="progress-bar"
                style={{
                  width: `${overallPct}%`,
                  backgroundColor: overallPct > 100 ? 'var(--danger)' : overallPct > 80 ? 'var(--warning)' : 'var(--accent)',
                }}
              />
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{overallPct}% of total budget used</div>
          </div>
          <div className="col-md-6 d-flex justify-content-md-end mt-3 mt-md-0">
            <button className="btn btn-primary" onClick={onOpenBudgetModal}>
              <i className="bi bi-pencil me-2" />
              Edit Budgets
            </button>
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="row g-3">
        {CATEGORIES.map((cat) => {
          const b = breakdown.find((x) => x.category === cat) || {
            category: cat,
            spent: 0,
            budget: 0,
            color: CATEGORY_COLORS[cat],
            percentage: 0,
          };
          const pct = b.budget > 0 ? Math.min(Math.round((b.spent / b.budget) * 100), 100) : 0;
          const isOver = b.budget > 0 && b.spent > b.budget;
          const isWarning = !isOver && pct >= 80;
          const barColor = isOver ? 'var(--danger)' : isWarning ? 'var(--warning)' : b.color;
          const remaining = b.budget - b.spent;

          return (
            <div key={cat} className="col-sm-6 col-xl-3">
              <div
                className="chart-card"
                style={{
                  borderColor: isOver ? 'rgba(239,68,68,0.35)' : isWarning ? 'rgba(245,158,11,0.25)' : 'var(--border-color)',
                  transition: 'var(--transition)',
                  height: '100%',
                }}
              >
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        background: b.color + '22',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <i className={`bi ${CATEGORY_ICONS[cat]}`} style={{ color: b.color, fontSize: 15 }} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{cat}</span>
                  </div>
                  {isOver && (
                    <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--danger)', background: 'rgba(239,68,68,0.12)', padding: '2px 7px', borderRadius: 99, letterSpacing: '0.05em' }}>
                      OVER
                    </span>
                  )}
                  {isWarning && (
                    <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--warning)', background: 'rgba(245,158,11,0.12)', padding: '2px 7px', borderRadius: 99, letterSpacing: '0.05em' }}>
                      {pct}%
                    </span>
                  )}
                </div>

                {/* Amount */}
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 800, color: isOver ? 'var(--danger)' : 'var(--text-primary)', marginBottom: 4 }}>
                  {formatCurrency(b.spent)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
                  Budget: {formatCurrency(b.budget)}
                </div>

                {/* Progress */}
                <div className="progress mb-2">
                  <div className="progress-bar" style={{ width: `${pct}%`, backgroundColor: barColor }} />
                </div>

                {/* Remaining */}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)' }}>
                  <span>{pct}% used</span>
                  <span style={{ color: isOver ? 'var(--danger)' : 'var(--success)', fontWeight: 600 }}>
                    {isOver ? `${formatCurrency(Math.abs(remaining))} over` : `${formatCurrency(remaining)} left`}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
