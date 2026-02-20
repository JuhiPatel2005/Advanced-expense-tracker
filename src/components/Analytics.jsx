// ============================================================
// ANALYTICS PAGE
// ============================================================

import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import ChartTooltip from '../components/ChartTooltip';
import { useMonthlyTrends, useCategoryBreakdown } from '../hooks/useExpenses';
import { useExpenseContext } from '../context/ExpenseContext';
import { formatCurrency } from '../utils/helpers';
import { MONTHS_SHORT } from '../utils/constants';
import '../styles/Dashboard.css';

export default function Analytics() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
  const [selectedYear] = useState(now.getFullYear());

  const trends = useMonthlyTrends(6);
  const breakdown = useCategoryBreakdown(selectedMonth, selectedYear);
  const { expenses } = useExpenseContext();

  const activeBreakdown = breakdown.filter((b) => b.spent > 0);

  // Compare: spending by month for each category (stacked bar)
  const stackedData = trends.map((t) => {
    const monthIdx = MONTHS_SHORT.indexOf(t.month);
    const monthExpenses = expenses.filter((e) => {
      const d = new Date(e.date);
      return d.getMonth() === monthIdx && d.getFullYear() === selectedYear;
    });
    const catMap = {};
    monthExpenses.forEach((e) => {
      catMap[e.category] = (catMap[e.category] || 0) + e.amount;
    });
    return { month: t.month, ...catMap };
  });

  const topCategories = [...activeBreakdown].sort((a, b) => b.spent - a.spent).slice(0, 4);

  return (
    <div className="fade-in-up">
      {/* Month selector */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>View month:</span>
        <div className="d-flex gap-1 flex-wrap">
          {MONTHS_SHORT.map((m, i) => (
            <button
              key={i}
              onClick={() => setSelectedMonth(i)}
              className="btn btn-sm"
              style={{
                padding: '5px 12px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                background: selectedMonth === i ? 'var(--accent)' : 'var(--bg-card)',
                color: selectedMonth === i ? '#fff' : 'var(--text-secondary)',
                border: `1px solid ${selectedMonth === i ? 'var(--accent)' : 'var(--border-color)'}`,
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="row g-4 mb-4">
        <div className="col-lg-8">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-bar-chart-fill" style={{ color: 'var(--accent)' }} />
              6-Month Spending Trend
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={trends} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="total" name="Total" fill="var(--accent)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-pie-chart-fill" style={{ color: '#a855f7' }} />
              Category Split
            </div>
            {activeBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={activeBreakdown}
                    dataKey="spent"
                    nameKey="category"
                    cx="50%"
                    cy="45%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {activeBreakdown.map((b, i) => (
                      <Cell key={i} fill={b.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v) => formatCurrency(v)}
                    contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, fontSize: 12, color: 'var(--text-primary)' }}
                  />
                  <Legend
                    formatter={(v) => <span style={{ color: 'var(--text-secondary)', fontSize: 10 }}>{v}</span>}
                    iconType="circle"
                    iconSize={7}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon"><i className="bi bi-pie-chart" /></div>
                <p className="empty-state-text">No data for selected month</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Breakdown bars */}
      <div className="row g-4 mb-4">
        <div className="col-lg-7">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-bar-chart-steps" style={{ color: 'var(--warning)' }} />
              Spending by Category — {MONTHS_SHORT[selectedMonth]}
            </div>
            {activeBreakdown.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={activeBreakdown} layout="vertical" margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" horizontal={false} />
                  <XAxis type="number" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} tickFormatter={(v) => `$${v}`} />
                  <YAxis type="category" dataKey="category" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} width={90} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="spent" name="Spent" radius={[0, 6, 6, 0]}>
                    {activeBreakdown.map((b, i) => (
                      <Cell key={i} fill={b.color} />
                    ))}
                  </Bar>
                  <Bar dataKey="budget" name="Budget" fill="var(--border-color)" radius={[0, 6, 6, 0]} opacity={0.4} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon"><i className="bi bi-bar-chart" /></div>
                <p className="empty-state-text">No spending data for this month</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-trophy" style={{ color: 'var(--warning)' }} />
              Top Categories
            </div>
            {topCategories.map((cat, i) => (
              <div key={cat.category} className="budget-progress-item">
                <div className="budget-progress-header">
                  <div className="budget-progress-label">
                    <span style={{ width: 10, height: 10, borderRadius: 3, background: cat.color, display: 'inline-block' }} />
                    <span style={{ fontSize: 13 }}>{cat.category}</span>
                  </div>
                  <span className="budget-progress-amounts">{formatCurrency(cat.spent)}</span>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${(cat.spent / topCategories[0].spent) * 100}%`,
                      backgroundColor: cat.color,
                    }}
                  />
                </div>
              </div>
            ))}
            {topCategories.length === 0 && (
              <div className="empty-state">
                <p className="empty-state-text">No data for this month</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
