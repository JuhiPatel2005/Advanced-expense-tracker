// ============================================================
// CHART TOOLTIP COMPONENT (shared by all charts)
// ============================================================

import React from 'react';
import { formatCurrency } from '../utils/helpers';

export default function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="custom-tooltip">
      {label && (
        <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--text-primary)' }}>{label}</div>
      )}
      {payload.map((entry, i) => (
        <div key={i} style={{ color: entry.color || 'var(--accent)', fontSize: 13 }}>
          {entry.name && (
            <span style={{ color: 'var(--text-secondary)', marginRight: 4 }}>{entry.name}:</span>
          )}
          <strong>{formatCurrency(entry.value)}</strong>
        </div>
      ))}
    </div>
  );
}
