export default function PiiAlert({ piiDetection }) {
  if (!piiDetection) return null;

  const typeLabels = {
    email: '📧 Email',
    phone: '📞 Teléfono',
    ssn: '🔒 SSN/Número Social',
    id: '🆔 Identificación',
    credit_card: '💳 Tarjeta de Crédito',
  };

  if (!piiDetection.detected) {
    return (
      <div className="section animate-in animate-in-delay-3" id="pii-section">
        <div className="section-header">
          <span className="section-icon">🔐</span>
          <h3 className="section-title">Detección de PII</h3>
        </div>
        <div className="pii-safe">
          ✅ No se detectó información personal identificable (PII) en los datos.
        </div>
      </div>
    );
  }

  return (
    <div className="section animate-in animate-in-delay-3" id="pii-section">
      <div className="section-header">
        <span className="section-icon">🔐</span>
        <h3 className="section-title">Detección de PII</h3>
        <span className="section-badge severity-high">⚠️ PII Detectado</span>
      </div>

      <div className="pii-alert">
        <div className="pii-alert-header">
          🚨 Se detectó Información Personal Identificable (PII)
        </div>
        <table className="pii-table">
          <thead>
            <tr>
              <th>Columna</th>
              <th>Tipo</th>
              <th>Coincidencias Est.</th>
              <th>Severidad</th>
            </tr>
          </thead>
          <tbody>
            {piiDetection.findings.map((finding, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 500, color: '#f1f5f9' }}>{finding.column}</td>
                <td>{typeLabels[finding.type] || finding.type}</td>
                <td>{finding.sampleCount.toLocaleString()}</td>
                <td>
                  <span className={`severity-badge severity-${finding.severity}`}>
                    {finding.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
