/**
 * PII Detection Patterns
 * Each pattern includes a regex, the type label, and severity.
 */
const PII_PATTERNS = [
  {
    type: 'email',
    regex: /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/,
    severity: 'high',
  },
  {
    type: 'phone',
    regex: /(\+?\d{1,3}[\s\-]?)?\(?\d{2,4}\)?[\s\-]?\d{3,4}[\s\-]?\d{3,4}/,
    severity: 'medium',
  },
  {
    type: 'ssn',
    regex: /\b\d{3}[\s\-]?\d{2}[\s\-]?\d{4}\b/,
    severity: 'high',
  },
  {
    type: 'id',
    regex: /\b[A-Z]{2,4}\d{6,13}\b/,
    severity: 'medium',
  },
  {
    type: 'credit_card',
    regex: /\b(?:\d{4}[\s\-]?){3}\d{4}\b/,
    severity: 'high',
  },
];

/**
 * Scans a single column for PII matches.
 * @param {string} columnName
 * @param {Array} values - All values in the column
 * @returns {Array} findings for this column
 */
function scanColumn(columnName, values) {
  const findings = [];
  const nonNullValues = values.filter((v) => v !== null && v !== undefined).map(String);

  if (nonNullValues.length === 0) return findings;

  // Sample up to 500 values for performance
  const sample = nonNullValues.slice(0, 500);

  PII_PATTERNS.forEach(({ type, regex, severity }) => {
    const matchCount = sample.filter((v) => regex.test(v)).length;

    if (matchCount > 0) {
      // Extrapolate to full dataset
      const estimatedCount = Math.round((matchCount / sample.length) * nonNullValues.length);

      findings.push({
        column: columnName,
        type,
        sampleCount: estimatedCount,
        severity,
      });
    }
  });

  return findings;
}

/**
 * Detects PII across all columns in the dataset.
 * @param {Object} parsedData - The parsed object from csvParser
 * @returns {Object} piiDetection conforming to Output Schema
 */
export function detectPII(parsedData) {
  const { headers, rows } = parsedData.parsed;
  const allFindings = [];

  headers.forEach((header) => {
    const values = rows.map((row) => row[header]);
    const columnFindings = scanColumn(header, values);
    allFindings.push(...columnFindings);
  });

  // Also check column names for PII-suggestive names
  const piiColumnNames = ['email', 'correo', 'phone', 'telefono', 'teléfono', 'ssn', 'dni',
    'curp', 'rfc', 'passport', 'pasaporte', 'cedula', 'cédula', 'credit_card',
    'tarjeta', 'cpf', 'nif', 'id_number', 'social_security'];

  headers.forEach((header) => {
    const lowerHeader = header.toLowerCase().replace(/[\s_\-]/g, '');
    const isPiiName = piiColumnNames.some((name) => lowerHeader.includes(name.replace(/[\s_\-]/g, '')));

    if (isPiiName && !allFindings.some((f) => f.column === header)) {
      allFindings.push({
        column: header,
        type: 'id',
        sampleCount: rows.filter((r) => r[header] !== null && r[header] !== undefined).length,
        severity: 'medium',
      });
    }
  });

  return {
    detected: allFindings.length > 0,
    findings: allFindings,
  };
}
