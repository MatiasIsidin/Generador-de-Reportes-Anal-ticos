import {
  min, max, mean, median, mode,
  standardDeviation, quantile,
  sampleSkewness,
} from 'simple-statistics';

/**
 * Infers the type of a column based on its non-null values.
 * @param {Array} values - Non-null values from the column
 * @returns {string} 'numeric' | 'categorical' | 'date' | 'boolean' | 'text'
 */
function inferType(values) {
  if (values.length === 0) return 'text';

  const sample = values.slice(0, 100);

  // Check boolean
  const boolValues = new Set(sample.map((v) => String(v).toLowerCase()));
  if (
    boolValues.size <= 2 &&
    [...boolValues].every((v) => ['true', 'false', '1', '0', 'yes', 'no', 'sí', 'si'].includes(v))
  ) {
    return 'boolean';
  }

  // Check numeric
  const numericCount = sample.filter((v) => typeof v === 'number' || (!isNaN(Number(v)) && String(v).trim() !== '')).length;
  if (numericCount / sample.length >= 0.8) return 'numeric';

  // Check date
  const datePatterns = [
    /^\d{4}[-/]\d{1,2}[-/]\d{1,2}$/,
    /^\d{1,2}[-/]\d{1,2}[-/]\d{2,4}$/,
    /^\d{1,2}\s+(ene|feb|mar|abr|may|jun|jul|ago|sep|oct|nov|dic|jan|apr|aug|dec)/i,
  ];
  const dateCount = sample.filter((v) => {
    const str = String(v);
    return datePatterns.some((p) => p.test(str)) || (!isNaN(Date.parse(str)) && str.length > 6);
  }).length;
  if (dateCount / sample.length >= 0.7) return 'date';

  // Check categorical vs text
  const uniqueRatio = new Set(sample.map(String)).size / sample.length;
  if (uniqueRatio < 0.5 || new Set(values.map(String)).size <= 30) return 'categorical';

  return 'text';
}

/**
 * Computes statistics for a numeric column.
 * @param {number[]} values - Numeric values (no nulls)
 * @returns {Object} stats object
 */
function computeNumericStats(values) {
  if (values.length === 0) return null;

  const sorted = [...values].sort((a, b) => a - b);

  let modeVal = null;
  try {
    modeVal = mode(sorted);
  } catch {
    modeVal = null;
  }

  let skewness = 0;
  try {
    skewness = values.length >= 3 ? sampleSkewness(values) : 0;
  } catch {
    skewness = 0;
  }

  return {
    min: min(sorted),
    max: max(sorted),
    mean: Number(mean(values).toFixed(4)),
    median: median(sorted),
    mode: modeVal,
    standardDeviation: Number(standardDeviation(values).toFixed(4)),
    q1: quantile(sorted, 0.25),
    q3: quantile(sorted, 0.75),
    skewness: Number(skewness.toFixed(4)),
  };
}

/**
 * Counts occurrences and returns top N values.
 * @param {Array} values - All values (including nulls)
 * @param {number} topN - Number of top values to return
 * @returns {Array<{value, count}>}
 */
function getTopValues(values, topN = 10) {
  const counts = {};
  values.forEach((v) => {
    if (v === null || v === undefined) return;
    const key = String(v);
    counts[key] = (counts[key] || 0) + 1;
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([value, count]) => ({ value, count }));
}

/**
 * Analyzes all columns in the parsed dataset.
 * @param {Object} parsedData - The parsed object from csvParser
 * @returns {Array} columnAnalysis array conforming to Output Schema
 */
export function analyzeColumns(parsedData) {
  const { headers, rows } = parsedData.parsed;

  return headers.map((name) => {
    const allValues = rows.map((row) => row[name]);
    const nonNullValues = allValues.filter((v) => v !== null && v !== undefined);
    const nullCount = allValues.length - nonNullValues.length;
    const nullPercentage = allValues.length > 0 ? Number(((nullCount / allValues.length) * 100).toFixed(2)) : 0;
    const uniqueValues = new Set(nonNullValues.map(String)).size;

    const inferredType = inferType(nonNullValues);

    let stats = null;
    if (inferredType === 'numeric') {
      const numericValues = nonNullValues
        .map((v) => (typeof v === 'number' ? v : Number(v)))
        .filter((v) => !isNaN(v));
      stats = computeNumericStats(numericValues);
    }

    const topValues = getTopValues(allValues);

    return {
      name,
      inferredType,
      nullCount,
      nullPercentage,
      uniqueValues,
      stats,
      topValues,
    };
  });
}

/**
 * Generates metadata for the analysis report.
 * @param {Object} parsedData - The parsed object from csvParser
 * @returns {Object} metadata conforming to Output Schema
 */
export function generateMetadata(parsedData) {
  return {
    fileName: parsedData.file.name,
    fileSize: parsedData.file.size,
    totalRows: parsedData.parsed.totalRows,
    totalColumns: parsedData.parsed.headers.length,
    uploadTimestamp: new Date().toISOString(),
    delimiter: parsedData.parsed.delimiter,
  };
}
