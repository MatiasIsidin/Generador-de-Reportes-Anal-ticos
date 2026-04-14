import { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export default function ExportButton({ reportRef, fileName }) {
  const [exporting, setExporting] = useState(false);
  const [exportType, setExportType] = useState(null);

  const cleanFileName = fileName ? fileName.replace(/\.[^/.]+$/, "") : 'Reporte';
  const timestamp = new Date().toISOString().split('T')[0];

  const prepareForExport = () => {
    document.body.setAttribute('data-exporting', 'true');
    return new Promise(resolve => setTimeout(resolve, 500));
  };

  const finishExport = () => {
    document.body.removeAttribute('data-exporting');
  };

  const exportAsPNG = async () => {
    if (!reportRef?.current) return;
    setExporting(true);
    setExportType('png');

    try {
      await prepareForExport();
      
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: '#ffffff',
        scale: 3,
        useCORS: true,
        logging: false,
        windowWidth: 1440,
      });

      const link = document.createElement('a');
      link.download = `DataLens_${cleanFileName}_${timestamp}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();
    } catch (err) {
      console.error('Error exporting PNG:', err);
    } finally {
      finishExport();
      setExporting(false);
      setExportType(null);
    }
  };

  const exportAsPDF = async () => {
    if (!reportRef?.current) return;
    setExporting(true);
    setExportType('pdf');

    try {
      await prepareForExport();

      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: '#ffffff',
        scale: 2.5,
        useCORS: true,
        logging: false,
        windowWidth: 1200,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const pdfWidth = 595.28;
      const pdfHeight = (imgHeight * pdfWidth) / imgWidth;

      const pdf = new jsPDF({
        orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
        unit: 'pt',
        format: [pdfWidth, pdfHeight],
      });

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.setProperties({
        title: `Reporte DataLens - ${cleanFileName}`,
        subject: 'Análisis de Datos CSV',
        author: 'DataLens Tool',
        creator: 'DataLens'
      });

      pdf.save(`DataLens_${cleanFileName}_${timestamp}.pdf`);
    } catch (err) {
      console.error('Error exporting PDF:', err);
    } finally {
      finishExport();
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
            Generando Reporte Pro...
          </>
        ) : (
          <>📄 Exportar Reporte PDF</>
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
            Capturando Imagen HD...
          </>
        ) : (
          <>🖼️ Guardar como Imagen</>
        )}
      </button>
    </div>
  );
}
