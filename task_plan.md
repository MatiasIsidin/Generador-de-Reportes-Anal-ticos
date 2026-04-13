# 📋 Task Plan — DataLens (BLAST Framework)

> **Status:** 🟡 AWAITING BLUEPRINT APPROVAL  
> **Created:** 2026-04-13  
> **Last Updated:** 2026-04-13

---

## Phase 0: Initialization ✅
- [x] Create `task_plan.md`
- [x] Create `findings.md`
- [x] Create `progress.md`
- [x] Create `gemini.md` (Project Constitution)
- [x] Create directory structure (`architecture/`, `tools/`, `.tmp/`)

## Phase 1: B — Blueprint (Vision & Logic) 🟡
- [x] **Discovery:** Answer 5 questions
- [x] **Data-First:** Define JSON Data Schema (Input/Output) in `gemini.md`
- [x] **Research:** Identify libraries and resources
- [x] **Blueprint:** Create `implementation_plan.md`
- [ ] **Blueprint approved by user** ⏳

## Phase 2: L — Link (Connectivity)
> _N/A — No external APIs. 100% client-side._
- [ ] Scaffold Vite + React project
- [ ] Install all npm dependencies
- [ ] Verify project compiles and runs

## Phase 3: A — Architect (3-Layer Build)
### Layer 1 — Architecture SOPs
- [ ] Write `architecture/csv-parsing.md`
- [ ] Write `architecture/analysis-engine.md`
- [ ] Write `architecture/pii-detection.md`
- [ ] Write `architecture/quality-scoring.md`
- [ ] Write `architecture/correlation-engine.md`
- [ ] Write `architecture/chart-generation.md`

### Layer 3 — Services (Deterministic Logic)
- [ ] Build `src/services/csvParser.js`
- [ ] Build `src/services/analyzer.js`
- [ ] Build `src/services/piiDetector.js`
- [ ] Build `src/services/qualityScore.js`
- [ ] Build `src/services/correlations.js`
- [ ] Build `src/services/chartGenerator.js`

## Phase 4: S — Stylize (Refinement & UI)
### Design System
- [ ] Create `src/styles/index.css` (dark theme, variables, glassmorphism)

### Components
- [ ] Build `FileUpload` (drag & drop, validation)
- [ ] Build `Dashboard` (layout, grid, navigation)
- [ ] Build `DataPreview` (table, pagination, type highlighting)
- [ ] Build `QualityReport` (gauge, alerts, counters)
- [ ] Build `PiiAlert` (banner, badge severity)
- [ ] Build `ColumnAnalysis` (cards, stats, mini charts)
- [ ] Build `Correlations` (heatmap, strong correlations list)
- [ ] Build `Charts` (histogram, bar, scatter gallery)
- [ ] Build `ExportButton` (PDF/Image export)

### Assembly
- [ ] Integrate App.jsx with full pipeline
- [ ] Polish animations and responsive design

## Phase 5: T — Trigger (Deployment)
- [ ] Final build (`npm run build`)
- [ ] User testing and feedback
- [ ] Finalize Maintenance Log in `gemini.md`

---

> ⛔ **HALT:** Waiting for user approval of `implementation_plan.md` before proceeding to Phase 2.
