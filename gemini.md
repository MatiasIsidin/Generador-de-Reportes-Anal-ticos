# 📜 Project Constitution — gemini.md

> **This file is LAW.** All code, tools, and architecture must conform to the rules defined here.  
> **Created:** 2026-04-13  
> **Last Updated:** 2026-04-13

---

## 1. Data Schemas

### Input Schema (CSV → Parsed)
```json
{
  "file": {
    "name": "string — nombre del archivo CSV",
    "size": "number — tamaño en bytes (máx 52428800 = 50MB)",
    "lastModified": "number — timestamp de última modificación"
  },
  "parsed": {
    "headers": ["string — nombres de columnas detectados"],
    "rows": [
      {
        "<columnName>": "string | number | null — valor de cada celda"
      }
    ],
    "totalRows": "number — cantidad total de filas (excluyendo header)",
    "delimiter": "string — delimitador detectado (, ; \\t)"
  }
}
```

### Output Schema (Analysis Report)
```json
{
  "metadata": {
    "fileName": "string",
    "fileSize": "number (bytes)",
    "totalRows": "number",
    "totalColumns": "number",
    "uploadTimestamp": "string (ISO 8601)",
    "delimiter": "string"
  },
  "qualityReport": {
    "overallScore": "number (0-100)",
    "nullPercentageByColumn": {
      "<columnName>": "number (0-100)"
    },
    "highNullAlert": "boolean — true si alguna columna >80% nulos",
    "duplicateRows": "number",
    "emptyRows": "number"
  },
  "piiDetection": {
    "detected": "boolean",
    "findings": [
      {
        "column": "string",
        "type": "string — 'email' | 'phone' | 'id' | 'ssn'",
        "sampleCount": "number",
        "severity": "string — 'high' | 'medium' | 'low'"
      }
    ]
  },
  "columnAnalysis": [
    {
      "name": "string",
      "inferredType": "string — 'numeric' | 'categorical' | 'date' | 'text' | 'boolean'",
      "nullCount": "number",
      "nullPercentage": "number",
      "uniqueValues": "number",
      "stats": {
        "_comment": "Solo para tipo 'numeric'",
        "min": "number",
        "max": "number",
        "mean": "number",
        "median": "number",
        "mode": "number | null",
        "standardDeviation": "number",
        "q1": "number",
        "q3": "number",
        "skewness": "number"
      },
      "topValues": [
        { "value": "string | number", "count": "number" }
      ]
    }
  ],
  "correlations": {
    "eligible": "boolean — true si ≥30 filas válidas",
    "matrix": {
      "<col1>_vs_<col2>": "number (-1 a 1)"
    },
    "strongCorrelations": [
      {
        "column1": "string",
        "column2": "string",
        "value": "number",
        "strength": "string — 'strong' | 'moderate' | 'weak'"
      }
    ]
  },
  "charts": [
    {
      "id": "string",
      "type": "string — 'bar' | 'line' | 'scatter' | 'pie' | 'histogram' | 'heatmap'",
      "title": "string",
      "dataKey": "string",
      "data": ["array — datos formateados para Recharts"]
    }
  ]
}
```

---

## 2. Behavioral Rules

1. **Data-First:** No tool code is written until the data schema is defined and approved.
2. **Deterministic Tools:** All scripts in `tools/` must be deterministic — no probabilistic logic in execution layer.
3. **Self-Annealing:** On any error → Analyze → Patch → Test → Update Architecture docs.
4. **SOP Before Code:** If logic changes, update the architecture SOP **before** updating the code.
5. **Intermediates vs. Deliverables:**
   - `.tmp/` → Ephemeral files (logs, scraped data, temp files). Can be deleted.
   - Cloud/Final destination → The Payload. Project is only "Complete" when payload is delivered.
6. **Environment Variables:** All tokens, keys, and credentials live in `.env` — never hardcoded.
7. **Client-Side Only:** Zero datos transmitidos fuera del navegador. Sin llamadas a APIs externas.
8. **Rechazo >50MB:** Archivo mayor a 50MB = rechazo inmediato con mensaje claro.
9. **Alerta Nulos >80%:** Columnas con >80% nulos generan alertas visuales prominentes.
10. **PII Obligatorio:** Detección de PII (emails, IDs, teléfonos) es automática y no-opcional.
11. **Correlación ≥30:** No calcular correlaciones si hay menos de 30 filas válidas (sin nulos).
12. **Aislamiento de Sesión:** Cada nueva carga de CSV resetea completamente el estado anterior.

---

## 3. Architectural Invariants

- **3-Layer Architecture:**
  - **Layer 1 — Architecture (`architecture/`):** Technical SOPs in Markdown.
  - **Layer 2 — Navigation:** Reasoning & routing layer (decision-making).
  - **Layer 3 — Tools (`tools/`):** Atomic, testable Python scripts.
- **File Operations:** All intermediate file I/O uses `.tmp/` directory.
- **Progress Tracking:** After any meaningful task, update `progress.md`.
- **Findings:** Store all discoveries in `findings.md`.
- **Constitution Updates:** Only update `gemini.md` when a schema changes, a rule is added, or architecture is modified.

### Tech Stack (Locked)
| Layer | Technology |
|-------|------------|
| Build | Vite |
| UI Framework | React |
| CSV Parsing | PapaParse |
| Statistics | Simple-Statistics |
| Charts | Recharts |
| PDF Export | jsPDF + html2canvas |
| Styling | Vanilla CSS |

---

## 4. Maintenance Log

> _No maintenance entries yet. This section will be populated during Phase 5 (Trigger/Deployment)._

---

> ⛔ **REMINDER:** No scripts in `tools/` until Discovery is answered, Data Schema is defined here, and `task_plan.md` Blueprint is approved.
