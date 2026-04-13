import { sampleCorrelation } from 'simple-statistics';

/**
 * Calculates Pearson correlation matrix for numeric columns.
 * Only computes if there are ≥30 valid (non-null) row pairs.
 *
 * @param {Object} parsedData - The parsed object from csvParser
 * @param {Array} columnAnalysis - Array from analyzer.analyzeColumns()
 * @returns {Object} correlations conforming to Output Schema
 */
export function calculateCorrelations(parsedData, columnAnalysis) {
  const { rows } = parsedData.parsed;

  // Filter only numeric columns
  const numericColumns = columnAnalysis.filter((col) => col.inferredType === 'numeric');

  if (numericColumns.length < 2) {
    return {
      eligible: false,
      matrix: {},
      strongCorrelations: [],
    };
  }

  const matrix = {};
  const strongCorrelations = [];
  let hasEligiblePair = false;

  for (let i = 0; i < numericColumns.length; i++) {
    for (let j = i + 1; j < numericColumns.length; j++) {
      const col1 = numericColumns[i].name;
      const col2 = numericColumns[j].name;

      // Extract paired values where both are non-null and numeric
      const pairs = [];
      rows.forEach((row) => {
        const v1 = row[col1];
        const v2 = row[col2];
        if (
          v1 !== null && v1 !== undefined &&
          v2 !== null && v2 !== undefined &&
          !isNaN(Number(v1)) && !isNaN(Number(v2))
        ) {
          pairs.push([Number(v1), Number(v2)]);
        }
      });

      // Enforce ≥30 rule
      if (pairs.length < 30) continue;

      hasEligiblePair = true;

      const xValues = pairs.map((p) => p[0]);
      const yValues = pairs.map((p) => p[1]);

      let corr = 0;
      try {
        corr = Number(sampleCorrelation(xValues, yValues).toFixed(4));
      } catch {
        continue;
      }

      if (isNaN(corr)) continue;

      const key = `${col1}_vs_${col2}`;
      matrix[key] = corr;

      // Classify strength
      const absCorr = Math.abs(corr);
      let strength = 'weak';
      if (absCorr >= 0.7) strength = 'strong';
      else if (absCorr >= 0.4) strength = 'moderate';

      if (absCorr >= 0.4) {
        strongCorrelations.push({
          column1: col1,
          column2: col2,
          value: corr,
          strength,
        });
      }
    }
  }

  // Sort strong correlations by absolute value descending
  strongCorrelations.sort((a, b) => Math.abs(b.value) - Math.abs(a.value));

  return {
    eligible: hasEligiblePair,
    matrix,
    strongCorrelations,
  };
}
