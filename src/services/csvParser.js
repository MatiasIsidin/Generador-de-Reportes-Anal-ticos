import Papa from 'papaparse';

const MAX_FILE_SIZE = 52428800; // 50MB

/**
 * Validates file size before parsing.
 * @param {File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateFile(file) {
  if (!file) {
    return { valid: false, error: 'No se seleccionó ningún archivo.' };
  }
  if (!file.name.toLowerCase().endsWith('.csv')) {
    return { valid: false, error: 'El archivo debe ser de tipo CSV.' };
  }
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `El archivo excede el límite de 50MB (${(file.size / 1048576).toFixed(1)}MB).`,
    };
  }
  return { valid: true };
}

/**
 * Parses a CSV file using PapaParse.
 * Returns a promise that resolves with the parsed data conforming to the Input Schema.
 * @param {File} file
 * @returns {Promise<Object>}
 */
export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    const validation = validateFile(file);
    if (!validation.valid) {
      reject(new Error(validation.error));
      return;
    }

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: 'greedy',
      delimitersToGuess: [',', ';', '\t', '|'],
      complete: (results) => {
        const headers = results.meta.fields || [];
        const delimiter = results.meta.delimiter || ',';

        // Clean rows: convert undefined to null
        const rows = results.data.map((row) => {
          const cleaned = {};
          headers.forEach((h) => {
            cleaned[h] = row[h] === undefined || row[h] === '' ? null : row[h];
          });
          return cleaned;
        });

        resolve({
          file: {
            name: file.name,
            size: file.size,
            lastModified: file.lastModified,
          },
          parsed: {
            headers,
            rows,
            totalRows: rows.length,
            delimiter,
          },
        });
      },
      error: (error) => {
        reject(new Error(`Error al parsear CSV: ${error.message}`));
      },
    });
  });
}
