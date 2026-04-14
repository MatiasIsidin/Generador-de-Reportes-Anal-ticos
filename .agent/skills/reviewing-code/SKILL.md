---
name: reviewing-code
description: Realiza revisiones de código estructuradas sobre archivos o cambios. Úsalo cuando el usuario pida revisar código, verificar un archivo, auditar calidad o buscar bugs.
---

# Revisión Estructurada de Código

## Cuándo usar este skill
- El usuario pide revisar un archivo o Pull Request (PR).
- El usuario pide encontrar bugs o problemas en el código.
- El usuario pide verificar la calidad del código.

## NO usar cuando
- El usuario quiere escribir o generar código nuevo.
- El usuario quiere refactorizar código existente.

## Workflow
- [ ] **Lectura Completa**: Leer el/los archivo(s) objetivo completamente antes de analizar.
- [ ] **Categorización de Análisis**:
  - **Bugs**: Errores de lógica, off-by-one, riesgos de null/undefined.
  - **Seguridad**: SQL injection, XSS, secrets hardcodeados, input sin validar.
  - **Performance**: Consultas N+1, loops innecesarios, índices faltantes.
  - **Legibilidad**: Nombres confusos, tipos faltantes, código muerto.
  - **Edge cases**: Arrays vacíos, acceso concurrente, valores límite.
- [ ] **Generación de Reporte**: Seguir el formato de salida estructurado.

## Instrucciones de Revisión
Para cada issue encontrado, proveer:
- **Severidad**: 🔴 Crítico | 🟡 Advertencia | 🔵 Sugerencia
- **Referencia**: Archivo y línea específica.
- **Explicación**: Qué está mal y por qué.
- **Solución**: Sugerencia concreta de fix con bloque de código si es posible.

## Formato de Salida
1. **Resumen**: Una sola línea: `"X issues encontrados (N críticos, N advertencias, N sugerencias)"`.
2. **Listado**: Issues agrupados por severidad (Críticos primero).
3. **Cierre**: Una observación positiva sobre el código analizado.
