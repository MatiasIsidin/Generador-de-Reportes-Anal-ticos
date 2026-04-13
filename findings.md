# 🔍 Findings — Research, Discoveries & Constraints

> **Created:** 2026-04-13  
> **Last Updated:** 2026-04-13

---

## Discovery Answers ✅

| # | Question | Answer |
|---|----------|--------|
| 1 | **North Star** | Crear una herramienta web autónoma que transforme datos crudos (CSV) en un reporte analítico visual y profesional de forma instantánea, permitiendo a usuarios no técnicos obtener insights profundos sin usar código. |
| 2 | **Integrations** | Ninguna externa. Procesamiento 100% client-side. Librerías JS: PapaParse (parsing CSV), Simple-Statistics (análisis), Recharts (visualización). |
| 3 | **Source of Truth** | Archivo CSV cargado localmente por el usuario en cada sesión. Sin base de datos persistente externa. La "verdad" reside en la memoria de la sesión actual. |
| 4 | **Delivery Payload** | Aplicación Web React interactiva con dashboard dinámico + exportación del reporte final como PDF o Imagen. |
| 5 | **Behavioral Rules** | Seguridad: Aislamiento total entre sesiones. Calidad: Rechazar >50MB, alertar >80% nulos. Privacidad: Detección obligatoria de PII. Rigor: No correlaciones con <30 filas válidas. UX: Tono profesional, analítico y preventivo. |

---

## Research Notes

### Librerías Clave

| Librería | Propósito | Versión | CDN/NPM |
|----------|-----------|---------|---------|
| **PapaParse** | Parsing CSV robusto, streaming, detección automática de delimitadores | ^5.x | npm: papaparse |
| **Simple-Statistics** | Estadísticas descriptivas, correlación, regresión, percentiles | ^7.x | npm: simple-statistics |
| **Recharts** | Gráficos React (bar, line, scatter, pie, area) declarativos | ^2.x | npm: recharts |
| **html2canvas** | Captura de dashboard como imagen PNG | ^1.x | npm: html2canvas |
| **jsPDF** | Generación de PDF client-side | ^2.x | npm: jspdf |

### Herramienta de Build
- **Vite + React** — Build rápido, HMR instantáneo, óptimo para SPA client-side.

---

## Constraints & Limitations

1. **Tamaño máximo de archivo:** 50MB (rechazar con mensaje claro si excede).
2. **Calidad de datos:** Alertar si >80% de valores son nulos en cualquier columna.
3. **PII Detection:** Expresiones regulares para emails (`/\S+@\S+\.\S+/`) e IDs numéricos largos. Alertas visuales obligatorias.
4. **Correlaciones:** Solo calcular si hay ≥30 filas válidas (sin nulos en ambas columnas).
5. **Privacidad:** Ningún dato sale del navegador. Cero transmisión de red.
6. **Aislamiento de sesión:** Cada carga de CSV resetea completamente el estado anterior.

---

## Key Discoveries

1. PapaParse soporta `worker: true` para parsing en Web Worker (no bloquea UI en archivos grandes).
2. Recharts es 100% declarativo con componentes React — ideal para dashboard dinámico.
3. html2canvas + jsPDF permite exportar secciones del DOM como PDF sin servidor.
4. Simple-Statistics incluye: mean, median, mode, standardDeviation, sampleCorrelation, linearRegression, quantile.
