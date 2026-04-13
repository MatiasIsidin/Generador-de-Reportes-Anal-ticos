import { useState } from 'react';

export default function ColumnAnalysis({ columnAnalysis }) {
  const [expandedCols, setExpandedCols] = useState(new Set());

  if (!columnAnalysis || columnAnalysis.length === 0) return null;

  const toggleExpand = (colName) => {
    setExpandedCols((prev) => {
      const next = new Set(prev);
      if (next.has(colName)) next.delete(colName);
      else next.add(colName);
      return next;
    });
  };

  const formatNumber = (n) => {
    if (n === null || n === undefined) return '—';
    if (typeof n !== 'number') return String(n);
    return Number.isInteger(n) ? n.toLocaleString() : n.toFixed(4);
  };

  const getNullBarClass = (pct) => {
    if (pct > 80) return 'high';
    if (pct > 30) return 'medium';
    return 'low';
  };

  return (
    <div className="section animate-in animate-in-delay-3" id="column-analysis">
      <div className="section-header">
        <span className="section-icon">🔬</span>
        <h3 className="section-title">Análisis por Columna</h3>
        <span className="section-badge" style={{
          background: 'rgba(99, 102, 241, 0.15)',
          color: '#818cf8',
          border: '1px solid rgba(99, 102, 241, 0.3)'
        }}>
          {columnAnalysis.length} columnas
        </span>
      </div>

      <div className="column-grid">
        {columnAnalysis.map((col) => {
          const isExpanded = expandedCols.has(col.name);

          return (
            <div
              className="column-card"
              key={col.name}
              onClick={() => toggleExpand(col.name)}
              style={{ cursor: 'pointer' }}
            >
              <div className="column-card-header">
                <span className="column-name">{col.name}</span>
                <span className={`type-badge ${col.inferredType}`}>{col.inferredType}</span>
              </div>

              <div className="column-stats">
                <div className="column-stat">
                  <span className="stat-label">Nulos</span>
                  <span className="stat-value">{col.nullCount.toLocaleString()} ({col.nullPercentage}%)</span>
                </div>
                <div className="column-stat">
                  <span className="stat-label">Únicos</span>
                  <span className="stat-value">{col.uniqueValues.toLocaleString()}</span>
                </div>
              </div>

              <div className="null-bar">
                <div
                  className={`null-bar-fill ${getNullBarClass(col.nullPercentage)}`}
                  style={{ width: `${Math.max(col.nullPercentage, 1)}%` }}
                />
              </div>

              {/* Expanded stats for numeric columns */}
              {isExpanded && col.stats && (
                <div className="column-stats" style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="column-stat">
                    <span className="stat-label">Mín</span>
                    <span className="stat-value">{formatNumber(col.stats.min)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Máx</span>
                    <span className="stat-value">{formatNumber(col.stats.max)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Media</span>
                    <span className="stat-value">{formatNumber(col.stats.mean)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Mediana</span>
                    <span className="stat-value">{formatNumber(col.stats.median)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Moda</span>
                    <span className="stat-value">{formatNumber(col.stats.mode)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Desv. Est.</span>
                    <span className="stat-value">{formatNumber(col.stats.standardDeviation)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Q1</span>
                    <span className="stat-value">{formatNumber(col.stats.q1)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Q3</span>
                    <span className="stat-value">{formatNumber(col.stats.q3)}</span>
                  </div>
                  <div className="column-stat">
                    <span className="stat-label">Asimetría</span>
                    <span className="stat-value">{formatNumber(col.stats.skewness)}</span>
                  </div>
                </div>
              )}

              {/* Top values */}
              {isExpanded && col.topValues.length > 0 && (
                <div className="top-values">
                  <div className="top-values-title">Top Valores</div>
                  {col.topValues.slice(0, 5).map((tv, i) => (
                    <div className="top-value-item" key={i}>
                      <span className="top-value-name">{String(tv.value)}</span>
                      <span className="top-value-count">{tv.count}</span>
                    </div>
                  ))}
                </div>
              )}

              {!isExpanded && (
                <div style={{ textAlign: 'center', marginTop: '0.5rem', fontSize: '0.7rem', color: '#64748b' }}>
                  Clic para expandir detalles
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
