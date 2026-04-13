import { useState } from 'react';

export default function DataPreview({ parsedData }) {
  const [page, setPage] = useState(0);
  const rowsPerPage = 25;

  if (!parsedData) return null;

  const { headers, rows } = parsedData.parsed;
  const totalPages = Math.ceil(Math.min(rows.length, 100) / rowsPerPage);
  const displayRows = rows.slice(0, 100); // Show max 100 rows
  const pageRows = displayRows.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <div className="section animate-in animate-in-delay-2" id="data-preview">
      <div className="section-header">
        <span className="section-icon">📋</span>
        <h3 className="section-title">Vista Previa de Datos</h3>
        <span className="section-badge" style={{
          background: 'rgba(99, 102, 241, 0.15)',
          color: '#818cf8',
          border: '1px solid rgba(99, 102, 241, 0.3)'
        }}>
          Mostrando {Math.min(rows.length, 100)} de {rows.length.toLocaleString()} filas
        </span>
      </div>

      <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="data-preview-wrapper" style={{ maxHeight: '500px', overflowY: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                {headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ color: '#64748b', fontWeight: 500 }}>
                    {page * rowsPerPage + idx + 1}
                  </td>
                  {headers.map((h) => (
                    <td key={h} className={row[h] === null ? 'null-cell' : ''}>
                      {row[h] === null ? 'NULL' : String(row[h])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>
              ← Anterior
            </button>
            <span>Página {page + 1} de {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}>
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
