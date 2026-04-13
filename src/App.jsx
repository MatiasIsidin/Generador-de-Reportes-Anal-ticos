import { useState, useRef, useCallback } from 'react';
import './styles/index.css';

// Services
import { parseCSV } from './services/csvParser';
import { analyzeColumns, generateMetadata } from './services/analyzer';
import { detectPII } from './services/piiDetector';
import { calculateQuality } from './services/qualityScore';
import { calculateCorrelations } from './services/correlations';
import { generateCharts } from './services/chartGenerator';

// Components
import FileUpload from './components/FileUpload';
import MetadataCards from './components/MetadataCards';
import QualityReport from './components/QualityReport';
import PiiAlert from './components/PiiAlert';
import DataPreview from './components/DataPreview';
import ColumnAnalysis from './components/ColumnAnalysis';
import Correlations from './components/Correlations';
import Charts from './components/Charts';
import ExportButton from './components/ExportButton';

function App() {
  const [state, setState] = useState({
    phase: 'landing', // 'landing' | 'upload' | 'processing' | 'report'
    error: null,
    parsedData: null,
    report: null,
  });

  const reportRef = useRef(null);

  // Full reset for session isolation
  const resetSession = useCallback(() => {
    setState({
      phase: 'upload',
      error: null,
      parsedData: null,
      report: null,
    });
  }, []);

  // Main pipeline: Parse → Analyze → Report
  const handleFileLoaded = useCallback(async (file) => {
    setState((prev) => ({ ...prev, phase: 'processing', error: null }));

    try {
      const parsedData = await parseCSV(file);
      const columnAnalysis = analyzeColumns(parsedData);
      const metadata = generateMetadata(parsedData);
      const piiDetection = detectPII(parsedData);
      const qualityReport = calculateQuality(parsedData, columnAnalysis);
      const correlations = calculateCorrelations(parsedData, columnAnalysis);
      const charts = generateCharts(columnAnalysis, correlations, parsedData);

      const report = {
        metadata,
        qualityReport,
        piiDetection,
        columnAnalysis,
        correlations,
        charts,
      };

      setState({
        phase: 'report',
        error: null,
        parsedData,
        report,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        phase: 'upload',
        error: err.message,
      }));
    }
  }, []);

  return (
    <div className="poly-app">
      {/* Navbar common to all phases */}
      <nav className="poly-nav">
        <div className="poly-logo">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="4" cy="4" r="2" fill="currentColor"/>
            <circle cx="12" cy="4" r="2" fill="currentColor"/>
            <circle cx="20" cy="4" r="2" fill="currentColor"/>
            <circle cx="4" cy="12" r="2" fill="currentColor"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
            <circle cx="20" cy="12" r="2" fill="currentColor"/>
            <circle cx="4" cy="20" r="2" fill="currentColor"/>
            <circle cx="12" cy="20" r="2" fill="currentColor"/>
            <circle cx="20" cy="20" r="2" fill="currentColor"/>
          </svg>
          Poly
        </div>
        <div className="poly-nav-links">
          <a href="#producto">Producto</a>
          <a href="#acerca">Acerca de</a>
          <a href="#socios">Socios</a>
          <button className="poly-demo-btn">Demo</button>
        </div>
      </nav>

      {state.phase === 'landing' && (
        <main className="poly-landing">
          <div className="poly-hero">
            <div className="poly-hero-text">
              <h1>Datos en vivo,<br/>fiables y rápidos</h1>
            </div>
            <div className="poly-hero-subtext">
              <p>Párrafo. Haz clic para agregar tu propio texto y editarlo. Haz que los usuarios te conozcan.</p>
              <button 
                className="poly-start-btn" 
                onClick={() => setState(prev => ({ ...prev, phase: 'upload' }))}
              >
                Empezar
              </button>
            </div>
          </div>
          <div className="poly-dashboard-mock">
            <div className="poly-mock-card">
              <div className="poly-mock-sidebar">
                <div className="poly-mock-dots">...</div>
                <div className="poly-mock-icons">
                  <span className="poly-mock-icon">⌂</span>
                  <span className="poly-mock-icon">✉</span>
                  <span className="poly-mock-icon">📞</span>
                  <span className="poly-mock-icon">👤</span>
                  <span className="poly-mock-icon">☁</span>
                  <span className="poly-mock-icon">⚙</span>
                </div>
              </div>
              <div className="poly-mock-content">
                <div className="poly-mock-header">
                  <div className="poly-mock-dot-line"></div>
                </div>
                <div className="poly-mock-chart">
                  <div className="poly-mock-bars">
                    <div className="poly-mock-bar-item"><div className="poly-mock-bar bg-1"></div><div className="poly-mock-bar-base"></div></div>
                    <div className="poly-mock-bar-item"><div className="poly-mock-bar bg-2"></div><div className="poly-mock-bar-base"></div></div>
                    <div className="poly-mock-bar-item"><div className="poly-mock-bar bg-3"></div><div className="poly-mock-bar-base"></div></div>
                    <div className="poly-mock-bar-item"><div className="poly-mock-bar bg-4"></div><div className="poly-mock-bar-base"></div></div>
                    <div className="poly-mock-bar-item"><div className="poly-mock-bar bg-5"></div><div className="poly-mock-bar-base"></div></div>
                  </div>
                  <div className="poly-mock-wave-1"></div>
                  <div className="poly-mock-wave-2"></div>
                </div>
              </div>
            </div>
          </div>
        </main>
      )}

      {state.phase !== 'landing' && (
        <div className="app-container">
          <div className="app-content">
            <header className="app-header">
              <h1 style={{ color: 'var(--text-primary)' }}>DataLens</h1>
              <p>Transforma tus datos CSV en insights visuales al instante</p>
            </header>

            {(state.phase === 'upload' || state.phase === 'processing') && (
              <FileUpload
                onFileLoaded={handleFileLoaded}
                isProcessing={state.phase === 'processing'}
                error={state.error}
              />
            )}

            {state.phase === 'report' && state.report && (
              <>
                <div className="dashboard-header">
                  <div>
                    <h2 style={{ color: 'var(--text-primary)' }}>📊 Reporte de Análisis</h2>
                    <div className="file-info">
                      <span className="file-info-item">📁 {state.report.metadata.fileName}</span>
                      <span className="file-info-item">📅 {new Date(state.report.metadata.uploadTimestamp).toLocaleString()}</span>
                    </div>
                  </div>
                  <button className="new-file-btn" onClick={resetSession} id="new-file-btn">
                    🔄 Nuevo Archivo
                  </button>
                </div>

                <div ref={reportRef} className="dashboard">
                  <MetadataCards metadata={state.report.metadata} />
                  <QualityReport qualityReport={state.report.qualityReport} />
                  <PiiAlert piiDetection={state.report.piiDetection} />
                  <DataPreview parsedData={state.parsedData} />
                  <ColumnAnalysis columnAnalysis={state.report.columnAnalysis} />
                  <Correlations correlations={state.report.correlations} />
                  <Charts charts={state.report.charts} />
                </div>

                <ExportButton reportRef={reportRef} />
              </>
            )}

            <footer style={{
              textAlign: 'center',
              padding: '2rem 0 1rem',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              borderTop: '1px solid var(--border-glass)',
              marginTop: '2rem',
            }}>
              <p>DataLens — Análisis 100% client-side. Tus datos nunca salen de tu navegador. 🔒</p>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
