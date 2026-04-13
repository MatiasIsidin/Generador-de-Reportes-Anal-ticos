import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function ExportButton({ reportRef }) {
  const [exporting, setExporting] = useState(false);
  const [exportType, setExportType] = useState(null);

  const exportAsPNG = async () => {
    if (!reportRef?.current) return;
    setExporting(true);
    setExportType('png');

    try {
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: '#0a0e1a',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const link = document.createElement('a');
      link.download = `DataLens_Report_${new Date().toISOString().split('T')[0]}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Error exporting PNG:', err);
    } finally {
      setExporting(false);
      setExportType(null);
    }
  };

  const exportAsPDF = async () => {
    if (!reportRef?.current) return;
    setExporting(true);
    setExportType('pdf');

    try {
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: '#0a0e1a',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // A4 dimensions in points
      const pdfWidth = 595.28;
      const pdfHeight = (imgHeight * pdfWidth) / imgWidth;

      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'pt',
        format: [pdfWidth, pdfHeight],
      });

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`DataLens_Report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (err) {
      console.error('Error exporting PDF:', err);
    } finally {
      setExporting(false);
      setExportType(null);
    }
  };

  return (
    <div className="export-section" id="export-section">
      <button
        className="export-btn primary"
        onClick={exportAsPDF}
        disabled={exporting}
        id="export-pdf-btn"
      >
        {exporting && exportType === 'pdf' ? (
          <>
            <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
            Generando PDF...
          </>
        ) : (
          <>📄 Exportar PDF</>
        )}
      </button>

      <button
        className="export-btn secondary"
        onClick={exportAsPNG}
        disabled={exporting}
        id="export-png-btn"
      >
        {exporting && exportType === 'png' ? (
          <>
            <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
            Capturando...
          </>
        ) : (
          <>🖼️ Exportar Imagen</>
        )}
      </button>
    </div>
  );
}
