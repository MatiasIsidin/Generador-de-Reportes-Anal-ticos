export default function Correlations({ correlations }) {
  if (!correlations) return null;

  return (
    <div className="section animate-in animate-in-delay-4" id="correlations-section">
      <div className="section-header">
        <span className="section-icon">🔗</span>
        <h3 className="section-title">Correlaciones</h3>
      </div>

      {!correlations.eligible ? (
        <div className="glass-card">
          <div className="no-correlations">
            <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📊</p>
            <p>No se pueden calcular correlaciones.</p>
            <p style={{ color: '#64748b', marginTop: '0.25rem', fontSize: '0.8rem' }}>
              Se requieren al menos 2 columnas numéricas con ≥30 filas válidas sin nulos.
            </p>
          </div>
        </div>
      ) : (
        <div className="glass-card">
          {correlations.strongCorrelations.length === 0 ? (
            <div className="no-correlations">
              <p>No se encontraron correlaciones moderadas o fuertes (|r| ≥ 0.4).</p>
            </div>
          ) : (
            <div className="correlation-list">
              {correlations.strongCorrelations.map((sc, i) => (
                <div className="correlation-item" key={i}>
                  <div className="correlation-pair">
                    <strong>{sc.column1}</strong> ↔ <strong>{sc.column2}</strong>
                  </div>
                  <span className={`correlation-value ${sc.strength}`}>
                    {sc.value > 0 ? '+' : ''}{sc.value}
                  </span>
                  <span className={`strength-badge ${sc.strength}`}>
                    {sc.strength === 'strong' ? 'Fuerte' : 'Moderada'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {Object.keys(correlations.matrix).length > 0 && (
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Matriz Completa
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {Object.entries(correlations.matrix).map(([key, value]) => {
                  const absVal = Math.abs(value);
                  let color = '#64748b';
                  if (absVal >= 0.7) color = '#6366f1';
                  else if (absVal >= 0.4) color = '#f59e0b';
                  return (
                    <div key={key} style={{
                      padding: '0.25rem 0.5rem',
                      background: 'rgba(255,255,255,0.04)',
                      borderRadius: '0.375rem',
                      fontSize: '0.7rem',
                      color: '#94a3b8',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}>
                      <span>{key.replace('_vs_', ' ↔ ')}: </span>
                      <span style={{ fontWeight: 600, color }}>{value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
