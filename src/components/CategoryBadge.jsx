// ============================================================
// CATEGORY BADGE COMPONENT
// ============================================================

import React from 'react';
import { CATEGORY_COLORS } from '../utils/constants';

export default function CategoryBadge({ category }) {
  const color = CATEGORY_COLORS[category] || '#8b5cf6';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '3px 10px',
        borderRadius: 99,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.04em',
        background: color + '22',
        color: color,
        border: `1px solid ${color}44`,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: color,
          display: 'inline-block',
          flexShrink: 0,
        }}
      />
      {category}
    </span>
  );
}
