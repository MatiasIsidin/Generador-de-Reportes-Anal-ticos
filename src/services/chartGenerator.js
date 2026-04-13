/**
 * Generates chart configurations for Recharts based on the analysis results.
 *
 * @param {Array} columnAnalysis - Array from analyzer.analyzeColumns()
 * @param {Object} correlations - Object from correlations.calculateCorrelations()
 * @param {Object} parsedData - The parsed object from csvParser
 * @returns {Array} charts array conforming to Output Schema
 */
export function generateCharts(columnAnalysis, correlations, parsedData) {
  const charts = [];
  let chartId = 0;

  const { rows } = parsedData.parsed;

  // 1. Histograms for numeric columns
  const numericColumns = columnAnalysis.filter((col) => col.inferredType === 'numeric' && col.stats);

  numericColumns.slice(0, 6).forEach((col) => {
    const values = rows
      .map((r) => r[col.name])
      .filter((v) => v !== null && v !== undefined && !isNaN(Number(v)))
      .map(Number);

    if (values.length === 0) return;

    const binCount = Math.min(20, Math.max(5, Math.ceil(Math.sqrt(values.length))));
    const minVal = col.stats.min;
    const maxVal = col.stats.max;
    const range = maxVal - minVal;

    if (range === 0) return;

    const binWidth = range / binCount;
    const bins = Array.from({ length: binCount }, (_, i) => ({
      range: `${(minVal + i * binWidth).toFixed(1)}-${(minVal + (i + 1) * binWidth).toFixed(1)}`,
      count: 0,
      binStart: minVal + i * binWidth,
      binEnd: minVal + (i + 1) * binWidth,
    }));

    values.forEach((v) => {
      const binIndex = Math.min(Math.floor((v - minVal) / binWidth), binCount - 1);
      bins[binIndex].count++;
    });

    charts.push({
      id: `histogram_${chartId++}`,
      type: 'histogram',
      title: `Distribución: ${col.name}`,
      dataKey: col.name,
      data: bins.map((b) => ({ name: b.range, value: b.count })),
    });
  });

  // 2. Bar charts for categorical columns (top values)
  const categoricalColumns = columnAnalysis.filter(
    (col) => col.inferredType === 'categorical' && col.topValues.length > 0
  );

  categoricalColumns.slice(0, 6).forEach((col) => {
    charts.push({
      id: `bar_${chartId++}`,
      type: 'bar',
      title: `Valores frecuentes: ${col.name}`,
      dataKey: col.name,
      data: col.topValues.slice(0, 10).map((tv) => ({
        name: String(tv.value).substring(0, 25),
        value: tv.count,
      })),
    });
  });

  // 3. Scatter plots for strong correlations
  if (correlations.strongCorrelations && correlations.strongCorrelations.length > 0) {
    correlations.strongCorrelations.slice(0, 3).forEach((sc) => {
      const scatterData = [];
      rows.forEach((row) => {
        const x = row[sc.column1];
        const y = row[sc.column2];
        if (x !== null && y !== null && !isNaN(Number(x)) && !isNaN(Number(y))) {
          scatterData.push({ x: Number(x), y: Number(y) });
        }
      });

      // Sample to avoid performance issues
      const sampled = scatterData.length > 500
        ? scatterData.filter((_, i) => i % Math.ceil(scatterData.length / 500) === 0)
        : scatterData;

      charts.push({
        id: `scatter_${chartId++}`,
        type: 'scatter',
        title: `${sc.column1} vs ${sc.column2} (r=${sc.value})`,
        dataKey: `${sc.column1}_${sc.column2}`,
        data: sampled,
      });
    });
  }

  // 4. Null distribution pie chart
  const columnsWithNulls = columnAnalysis.filter((col) => col.nullCount > 0);
  if (columnsWithNulls.length > 0) {
    charts.push({
      id: `pie_nulls_${chartId++}`,
      type: 'pie',
      title: 'Distribución de Valores Nulos por Columna',
      dataKey: 'nulls',
      data: columnsWithNulls
        .sort((a, b) => b.nullCount - a.nullCount)
        .slice(0, 10)
        .map((col) => ({
          name: col.name,
          value: col.nullCount,
        })),
    });
  }

  // 5. Data types distribution
  const typeCounts = {};
  columnAnalysis.forEach((col) => {
    typeCounts[col.inferredType] = (typeCounts[col.inferredType] || 0) + 1;
  });

  charts.push({
    id: `pie_types_${chartId++}`,
    type: 'pie',
    title: 'Distribución de Tipos de Datos',
    dataKey: 'types',
    data: Object.entries(typeCounts).map(([name, value]) => ({ name, value })),
  });

  return charts;
}
