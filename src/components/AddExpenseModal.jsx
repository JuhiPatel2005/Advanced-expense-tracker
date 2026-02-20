// ============================================================
// ADD EXPENSE MODAL COMPONENT
// ============================================================

import React, { useState } from 'react';
import { useExpenseContext } from '../context/ExpenseContext';
import { CATEGORIES } from '../utils/constants';
import { generateId, todayISO } from '../utils/helpers';

const initialForm = {
  description: '',
  amount: '',
  category: 'Food',
  date: todayISO(),
  note: '',
};

export default function AddExpenseModal({ show, onClose }) {
  const { addExpense } = useExpenseContext();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required.';
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) errs.amount = 'Enter a valid positive amount.';
    if (!form.date) errs.date = 'Date is required.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) return setErrors(errs);
    setSaving(true);
    setTimeout(() => {
      addExpense({ ...form, id: generateId(), amount: parseFloat(form.amount) });
      setForm(initialForm);
      setErrors({});
      setSaving(false);
      onClose();
    }, 300);
  };

  const handleClose = () => {
    setForm(initialForm);
    setErrors({});
    onClose();
  };

  if (!show) return null;

  return (
    <div
      className="modal show d-block fade-in"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-plus-circle me-2" style={{ color: 'var(--accent)' }} />
              Add New Expense
            </h5>
            <button type="button" className="btn-close" onClick={handleClose} />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              <div className="row g-3">
                {/* Description */}
                <div className="col-12">
                  <label className="form-label">Description *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                    name="description"
                    placeholder="e.g. Grocery run at Trader Joe's"
                    value={form.description}
                    onChange={handleChange}
                    autoFocus
                  />
                  {errors.description && (
                    <div className="invalid-feedback" style={{ color: 'var(--danger)' }}>
                      {errors.description}
                    </div>
                  )}
                </div>

                {/* Amount + Category */}
                <div className="col-6">
                  <label className="form-label">Amount ($) *</label>
                  <div className="input-group">
                    <span className="input-group-text">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      className={`form-control ${errors.amount ? 'is-invalid' : ''}`}
                      name="amount"
                      placeholder="0.00"
                      value={form.amount}
                      onChange={handleChange}
                    />
                  </div>
                  {errors.amount && (
                    <small style={{ color: 'var(--danger)', fontSize: 12 }}>{errors.amount}</small>
                  )}
                </div>

                <div className="col-6">
                  <label className="form-label">Category *</label>
                  <select
                    className="form-select"
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div className="col-12">
                  <label className="form-label">Date *</label>
                  <input
                    type="date"
                    className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    max={todayISO()}
                  />
                  {errors.date && (
                    <div className="invalid-feedback" style={{ color: 'var(--danger)' }}>
                      {errors.date}
                    </div>
                  )}
                </div>

                {/* Note */}
                <div className="col-12">
                  <label className="form-label">Note (optional)</label>
                  <textarea
                    className="form-control"
                    name="note"
                    rows={2}
                    placeholder="Any additional details..."
                    value={form.note}
                    onChange={handleChange}
                    style={{ resize: 'vertical' }}
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-outline-secondary" onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary px-4" disabled={saving}>
                {saving ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-lg me-1" />
                    Add Expense
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
