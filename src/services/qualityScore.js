/**
 * Calculates the overall data quality score and generates the quality report.
 * @param {Object} parsedData - The parsed object from csvParser
 * @param {Array} columnAnalysis - Array from analyzer.analyzeColumns()
 * @returns {Object} qualityReport conforming to Output Schema
 */
export function calculateQuality(parsedData, columnAnalysis) {
  const { rows, headers } = parsedData.parsed;
  const totalRows = rows.length;
  const totalColumns = headers.length;

  if (totalRows === 0 || totalColumns === 0) {
    return {
      overallScore: 0,
      nullPercentageByColumn: {},
      highNullAlert: false,
      duplicateRows: 0,
      emptyRows: 0,
    };
  }

  // 1. Null percentage by column
  const nullPercentageByColumn = {};
  let totalNullPercentage = 0;
  columnAnalysis.forEach((col) => {
    nullPercentageByColumn[col.name] = col.nullPercentage;
    totalNullPercentage += col.nullPercentage;
  });

  // 2. High null alert (any column >80%)
  const highNullAlert = columnAnalysis.some((col) => col.nullPercentage > 80);

  // 3. Duplicate rows
  const rowStrings = rows.map((row) => JSON.stringify(row));
  const uniqueRows = new Set(rowStrings);
  const duplicateRows = totalRows - uniqueRows.size;

  // 4. Empty rows (all values null)
  const emptyRows = rows.filter((row) =>
    headers.every((h) => row[h] === null || row[h] === undefined || row[h] === '')
  ).length;

  // 5. Overall score calculation (0-100)
  // Factors: null rate (40%), duplicates (25%), empty rows (15%), column completeness (20%)
  const avgNullRate = totalNullPercentage / totalColumns;
  const nullScore = Math.max(0, 100 - avgNullRate);

  const duplicateRate = (duplicateRows / totalRows) * 100;
  const duplicateScore = Math.max(0, 100 - duplicateRate * 2);

  const emptyRate = (emptyRows / totalRows) * 100;
  const emptyScore = Math.max(0, 100 - emptyRate * 3);

  const completeColumns = columnAnalysis.filter((col) => col.nullPercentage === 0).length;
  const completenessScore = (completeColumns / totalColumns) * 100;

  const overallScore = Math.round(
    nullScore * 0.4 +
    duplicateScore * 0.25 +
    emptyScore * 0.15 +
    completenessScore * 0.2
  );

  return {
    overallScore: Math.min(100, Math.max(0, overallScore)),
    nullPercentageByColumn,
    highNullAlert,
    duplicateRows,
    emptyRows,
  };
}
