// ============================================================
// EXPENSE LIST PAGE
// ============================================================

import React, { useState } from 'react';
import CategoryBadge from '../components/CategoryBadge';
import { useFilteredExpenses, useSearchAndFilter } from '../hooks/useExpenses';
import { useExpenseContext } from '../context/ExpenseContext';
import { formatCurrency, formatDate, exportToCSV } from '../utils/helpers';
import { CATEGORIES, MONTHS_SHORT } from '../utils/constants';
import '../styles/Dashboard.css';

export default function ExpenseList() {
  const { deleteExpense } = useExpenseContext();
  const {
    search, setSearch,
    category, setCategory,
    month, setMonth,
    sortBy, setSortBy,
    resetFilters,
    hasActiveFilters,
  } = useSearchAndFilter();

  const now = new Date();
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useFilteredExpenses({
    search,
    category,
    month,
    year: now.getFullYear(),
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'date_desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date_asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amount_desc') return b.amount - a.amount;
    if (sortBy === 'amount_asc') return a.amount - b.amount;
    return 0;
  });

  const total = filtered.reduce((sum, e) => sum + e.amount, 0);

  const handleDelete = (id) => {
    deleteExpense(id);
    setConfirmDelete(null);
  };

  return (
    <div className="fade-in-up">
      {/* Filters */}
      <div className="chart-card mb-4">
        <div className="row g-3 align-items-end">
          {/* Search */}
          <div className="col-md-4">
            <label className="form-label">Search</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-search" /></span>
              <input
                type="text"
                className="form-control"
                placeholder="Description, category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Category */}
          <div className="col-md-3">
            <label className="form-label">Category</label>
            <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Month */}
          <div className="col-md-2">
            <label className="form-label">Month</label>
            <select
              className="form-select"
              value={month === null ? '' : month}
              onChange={(e) => setMonth(e.target.value === '' ? null : +e.target.value)}
            >
              <option value="">All Months</option>
              {MONTHS_SHORT.map((m, i) => <option key={i} value={i}>{m}</option>)}
            </select>
          </div>

          {/* Sort */}
          <div className="col-md-2">
            <label className="form-label">Sort By</label>
            <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date_desc">Date (Newest)</option>
              <option value="date_asc">Date (Oldest)</option>
              <option value="amount_desc">Amount (High)</option>
              <option value="amount_asc">Amount (Low)</option>
            </select>
          </div>

          {/* Actions */}
          <div className="col-md-1 d-flex gap-2">
            {hasActiveFilters && (
              <button className="btn btn-outline-secondary btn-sm w-100" onClick={resetFilters} title="Reset filters">
                <i className="bi bi-x-circle" />
              </button>
            )}
          </div>
        </div>

        {/* Results summary + Export */}
        <div className="d-flex justify-content-between align-items-center mt-3 pt-3" style={{ borderTop: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>{sorted.length}</strong> expense{sorted.length !== 1 ? 's' : ''} ·
            Total: <strong style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{formatCurrency(total)}</strong>
          </span>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={() => exportToCSV(sorted)}
            disabled={sorted.length === 0}
          >
            <i className="bi bi-download me-1" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="chart-card p-0" style={{ overflow: 'hidden' }}>
        {sorted.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><i className="bi bi-funnel" /></div>
            <p className="empty-state-text">No expenses match your filters.</p>
            {hasActiveFilters && (
              <button className="btn btn-outline-secondary btn-sm mt-3" onClick={resetFilters}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table mb-0">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th className="text-end">Amount</th>
                  <th style={{ width: 50 }}></th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((e) => (
                  <tr key={e.id} style={{ transition: 'background 0.15s' }}>
                    <td style={{ color: 'var(--text-secondary)', fontSize: 13, whiteSpace: 'nowrap' }}>
                      {formatDate(e.date)}
                    </td>
                    <td>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>{e.description}</div>
                      {e.note && (
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                          <i className="bi bi-chat-left-text me-1" />
                          {e.note}
                        </div>
                      )}
                    </td>
                    <td><CategoryBadge category={e.category} /></td>
                    <td className="text-end" style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 14 }}>
                      −{formatCurrency(e.amount)}
                    </td>
                    <td>
                      {confirmDelete === e.id ? (
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-danger btn-sm"
                            style={{ fontSize: 11, padding: '2px 8px' }}
                            onClick={() => handleDelete(e.id)}
                          >
                            Yes
                          </button>
                          <button
                            className="btn btn-outline-secondary btn-sm"
                            style={{ fontSize: 11, padding: '2px 8px' }}
                            onClick={() => setConfirmDelete(null)}
                          >
                            No
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          style={{ border: 'none', background: 'none', padding: '4px 8px' }}
                          onClick={() => setConfirmDelete(e.id)}
                          title="Delete"
                        >
                          <i className="bi bi-trash3" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
