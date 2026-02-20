// ============================================================
// BUDGET MODAL COMPONENT
// ============================================================

import React, { useState, useEffect } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';
import { CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '../utils/constants';

export default function BudgetModal({ show, onClose }) {
  const { budgets, updateAllBudgets } = useExpenseContext();
  const [local, setLocal] = useState({ ...budgets });

  useEffect(() => {
    if (show) setLocal({ ...budgets });
  }, [show, budgets]);

  const handleSave = () => {
    updateAllBudgets(local);
    onClose();
  };

  if (!show) return null;

  const totalBudget = Object.values(local).reduce((s, v) => s + (parseFloat(v) || 0), 0);

  return (
    <div
      className="modal show d-block fade-in"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-wallet2 me-2" style={{ color: 'var(--accent)' }} />
              Monthly Budgets
            </h5>
            <button className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body p-4">
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
              Set a monthly spending limit per category. Alerts will trigger at 80% usage.
            </p>

            <div className="row g-3">
              {CATEGORIES.map((cat) => (
                <div key={cat} className="col-12">
                  <div className="d-flex align-items-center gap-3">
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: CATEGORY_COLORS[cat] + '22',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <i
                        className={`bi ${CATEGORY_ICONS[cat]}`}
                        style={{ color: CATEGORY_COLORS[cat], fontSize: 16 }}
                      />
                    </div>
                    <label
                      style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', margin: 0 }}
                    >
                      {cat}
                    </label>
                    <div className="input-group" style={{ maxWidth: 140 }}>
                      <span className="input-group-text">$</span>
                      <input
                        type="number"
                        min="0"
                        step="50"
                        className="form-control text-end"
                        value={local[cat]}
                        onChange={(e) => setLocal((prev) => ({ ...prev, [cat]: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 20,
                padding: '12px 16px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: 10,
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 14,
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>Total Monthly Budget</span>
              <strong style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                ${totalBudget.toLocaleString()}
              </strong>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
            <button className="btn btn-primary px-4" onClick={handleSave}>
              <i className="bi bi-check-lg me-1" />
              Save Budgets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
