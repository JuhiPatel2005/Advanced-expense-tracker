// ============================================================
// DASHBOARD PAGE
// ============================================================

import React from 'react';
import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import StatCard from '../components/StatCard';
import AlertBanner from '../components/AlertBanner';
import CategoryBadge from '../components/CategoryBadge';
import ChartTooltip from '../components/ChartTooltip';
import { useMonthlyStats, useMonthlyTrends, useCategoryBreakdown, useBudgetAlerts } from '../hooks/useExpenses';
import { useExpenseContext } from '../context/ExpenseContext';
import { formatCurrency, formatDate } from '../utils/helpers';
import { CATEGORY_EMOJIS } from '../utils/constants';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const now = new Date();
  const { expenses } = useExpenseContext();
  const stats = useMonthlyStats(now.getMonth(), now.getFullYear());
  const trends = useMonthlyTrends(6);
  const breakdown = useCategoryBreakdown(now.getMonth(), now.getFullYear());
  const alerts = useBudgetAlerts(now.getMonth(), now.getFullYear());

  const pieData = breakdown.filter((b) => b.spent > 0).map((b) => ({
    name: b.category,
    value: b.spent,
    color: b.color,
  }));

  const recentExpenses = expenses.slice(0, 8);

  return (
    <div className="fade-in-up">
      {/* Budget Alerts */}
      <AlertBanner alerts={alerts} />

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="This Month"
            value={formatCurrency(stats.total)}
            sub={`${stats.count} transactions`}
            iconClass="bi-credit-card"
            iconBg="rgba(79,142,247,0.12)"
            iconColor="var(--accent)"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Monthly Budget"
            value={formatCurrency(stats.totalBudget)}
            sub={`${stats.budgetUsedPct}% consumed`}
            iconClass="bi-wallet2"
            iconBg="rgba(34,197,94,0.12)"
            iconColor="var(--success)"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Daily Average"
            value={formatCurrency(stats.avgPerDay)}
            sub="Based on this month"
            iconClass="bi-calendar3"
            iconBg="rgba(245,158,11,0.12)"
            iconColor="var(--warning)"
          />
        </div>
        <div className="col-sm-6 col-xl-3">
          <StatCard
            label="Top Category"
            value={stats.topCategory?.name || '—'}
            sub={stats.topCategory ? formatCurrency(stats.topCategory.amount) : 'No data'}
            iconClass="bi-star"
            iconBg="rgba(168,85,247,0.12)"
            iconColor="#a855f7"
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-4 mb-4">
        {/* Line Chart */}
        <div className="col-lg-7">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-graph-up" style={{ color: 'var(--accent)' }} />
              Monthly Spending Trend
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <LineChart data={trends} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="month" stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} tickFormatter={(v) => `$${v}`} />
                <Tooltip content={<ChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Spending"
                  stroke="var(--accent)"
                  strokeWidth={2.5}
                  dot={{ fill: 'var(--accent)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: 'var(--accent)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="col-lg-5">
          <div className="chart-card h-100">
            <div className="chart-card-title">
              <i className="bi bi-pie-chart" style={{ color: 'var(--warning)' }} />
              This Month by Category
            </div>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={230}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 10, fontSize: 12, color: 'var(--text-primary)' }} />
                  <Legend
                    formatter={(v) => <span style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{v}</span>}
                    iconType="circle"
                    iconSize={8}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon"><i className="bi bi-pie-chart" /></div>
                <p className="empty-state-text">No expenses this month</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="chart-card">
        <div className="chart-card-title">
          <i className="bi bi-clock-history" style={{ color: 'var(--success)' }} />
          Recent Transactions
        </div>
        {recentExpenses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><i className="bi bi-inbox" /></div>
            <p className="empty-state-text">No expenses yet. Add your first one!</p>
          </div>
        ) : (
          recentExpenses.map((e) => (
            <div key={e.id} className="transaction-row">
              <div
                className="transaction-icon"
                style={{ background: 'rgba(79,142,247,0.1)' }}
              >
                {CATEGORY_EMOJIS[e.category]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="transaction-desc text-truncate">{e.description}</div>
                <div className="transaction-meta">{formatDate(e.date)}</div>
              </div>
              <CategoryBadge category={e.category} />
              <div className="transaction-amount ms-3">−{formatCurrency(e.amount)}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
