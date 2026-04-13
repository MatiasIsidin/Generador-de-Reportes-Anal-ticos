export default function MetadataCards({ metadata }) {
  if (!metadata) return null;

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  const cards = [
    { label: 'Filas', value: metadata.totalRows.toLocaleString(), accent: true },
    { label: 'Columnas', value: metadata.totalColumns, accent: true },
    { label: 'Tamaño', value: formatSize(metadata.fileSize), accent: false },
    { label: 'Delimitador', value: metadata.delimiter === ',' ? 'Coma' : metadata.delimiter === ';' ? 'Punto y coma' : metadata.delimiter === '\t' ? 'Tab' : metadata.delimiter, accent: false },
  ];

  return (
    <div className="metadata-grid animate-in animate-in-delay-1" id="metadata-cards">
      {cards.map((card) => (
        <div className="metadata-card" key={card.label}>
          <div className="label">{card.label}</div>
          <div className={`value ${card.accent ? 'accent' : ''}`}>{card.value}</div>
        </div>
      ))}
    </div>
  );
}
