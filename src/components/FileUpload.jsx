import { useState, useRef } from 'react';

export default function FileUpload({ onFileLoaded, isProcessing, error }) {
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileLoaded(file);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) onFileLoaded(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const zoneClass = [
    'upload-zone',
    dragOver ? 'drag-over' : '',
    isProcessing ? 'processing' : '',
    error ? 'error' : '',
  ].filter(Boolean).join(' ');

  return (
    <div
      id="file-upload-zone"
      className={zoneClass}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={!isProcessing ? handleClick : undefined}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
        id="csv-file-input"
      />

      {isProcessing ? (
        <div className="processing-overlay">
          <div className="spinner" />
          <span className="processing-text">Analizando datos...</span>
        </div>
      ) : (
        <>
          <div className="upload-icon">📊</div>
          <h3 className="upload-title">Arrastra tu archivo CSV aquí</h3>
          <p className="upload-subtitle">
            O haz clic para seleccionar • Máximo 50MB • Formatos: .csv
          </p>
          <button className="upload-btn" type="button" id="select-file-btn">
            📁 Seleccionar Archivo
          </button>
        </>
      )}

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
}
