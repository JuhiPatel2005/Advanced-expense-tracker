// ============================================================
// ALERT BANNER COMPONENT - Budget Alerts
// ============================================================

import React, { useState } from 'react';
import { formatCurrency } from '../utils/helpers';

export default function AlertBanner({ alerts }) {
  const [dismissed, setDismissed] = useState(false);

  if (!alerts.length || dismissed) return null;

  return (
    <div className="mb-4 fade-in">
      {alerts.slice(0, 3).map((alert, i) => (
        <div
          key={alert.category}
          className="alert-banner mb-2"
          style={{
            background: alert.isOver ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)',
            borderColor: alert.isOver ? 'rgba(239,68,68,0.35)' : 'rgba(245,158,11,0.35)',
          }}
        >
          <i
            className={`bi ${alert.isOver ? 'bi-exclamation-triangle-fill' : 'bi-exclamation-circle-fill'}`}
            style={{ color: alert.isOver ? 'var(--danger)' : 'var(--warning)', fontSize: 15, flexShrink: 0 }}
          />
          <span style={{ flex: 1 }}>
            <strong style={{ color: alert.isOver ? 'var(--danger)' : 'var(--warning)' }}>
              {alert.category}
            </strong>{' '}
            — {alert.isOver ? 'over budget!' : `${alert.pct}% used`} · {formatCurrency(alert.spent)} of{' '}
            {formatCurrency(alert.budget)}
          </span>
          {i === 0 && (
            <button
              onClick={() => setDismissed(true)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: 16,
                padding: '0 4px',
                flexShrink: 0,
              }}
            >
              ✕
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
