export default function QualityReport({ qualityReport }) {
  if (!qualityReport) return null;

  const { overallScore, duplicateRows, emptyRows, highNullAlert, nullPercentageByColumn } = qualityReport;

  // Determine gauge color
  let gaugeColor = '#10b981'; // green
  if (overallScore < 50) gaugeColor = '#ef4444'; // red
  else if (overallScore < 75) gaugeColor = '#f59e0b'; // yellow

  const circumference = 2 * Math.PI * 68;
  const offset = circumference - (overallScore / 100) * circumference;

  // Find high null columns
  const highNullColumns = Object.entries(nullPercentageByColumn)
    .filter(([, pct]) => pct > 80)
    .sort((a, b) => b[1] - a[1]);

  return (
    <div className="section animate-in animate-in-delay-2" id="quality-report">
      <div className="section-header">
        <span className="section-icon">🎯</span>
        <h3 className="section-title">Calidad de Datos</h3>
        {highNullAlert && (
          <span className="section-badge severity-high">⚠️ Alerta</span>
        )}
      </div>

      {highNullAlert && (
        <div className="high-null-alert">
          ⚠️ Se detectaron columnas con más del 80% de valores nulos: {highNullColumns.map(([name]) => name).join(', ')}
        </div>
      )}

      <div className="glass-card">
        <div className="quality-gauge">
          <div className="gauge-circle">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle className="gauge-bg" cx="80" cy="80" r="68" />
              <circle
                className="gauge-fill"
                cx="80"
                cy="80"
                r="68"
                stroke={gaugeColor}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="gauge-value">
              <span className="gauge-number" style={{ color: gaugeColor }}>{overallScore}</span>
              <span className="gauge-label">/ 100</span>
            </div>
          </div>

          <div className="quality-details">
            <div className="quality-stat">
              <span className="stat-label">Puntuación General</span>
              <span className="stat-value" style={{ color: gaugeColor }}>
                {overallScore >= 75 ? '✅ Buena' : overallScore >= 50 ? '⚠️ Regular' : '❌ Baja'}
              </span>
            </div>
            <div className="quality-stat">
              <span className="stat-label">Filas Duplicadas</span>
              <span className="stat-value">{duplicateRows.toLocaleString()}</span>
            </div>
            <div className="quality-stat">
              <span className="stat-label">Filas Vacías</span>
              <span className="stat-value">{emptyRows.toLocaleString()}</span>
            </div>
            <div className="quality-stat">
              <span className="stat-label">Columnas con Alto % Nulos (&gt;80%)</span>
              <span className="stat-value" style={{ color: highNullColumns.length > 0 ? '#ef4444' : '#10b981' }}>
                {highNullColumns.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
