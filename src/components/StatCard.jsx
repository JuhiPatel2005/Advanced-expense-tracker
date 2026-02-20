// ============================================================
// STAT CARD COMPONENT
// ============================================================

import React from 'react';
import '../styles/Dashboard.css';

export default function StatCard({ label, value, sub, iconClass, iconBg = 'var(--accent-soft)', iconColor = 'var(--accent)' }) {
  return (
    <div className="stat-card fade-in-up">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <div className="stat-card-label">{label}</div>
          <div className="stat-card-value">{value}</div>
          {sub && <div className="stat-card-sub">{sub}</div>}
        </div>
        <div
          className="stat-card-icon"
          style={{ background: iconBg }}
        >
          <i className={`bi ${iconClass}`} style={{ color: iconColor, fontSize: 20 }} />
        </div>
      </div>
    </div>
  );
}
