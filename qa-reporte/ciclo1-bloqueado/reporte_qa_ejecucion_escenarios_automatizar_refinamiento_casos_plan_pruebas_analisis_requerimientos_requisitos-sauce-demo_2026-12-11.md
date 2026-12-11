# Reporte de QA

- **Fecha:** `2026-12-11`
- **Registro de ejecución:** `C:\Sauce-Demo\qa-ejecucion\ejecucion_escenarios_automatizar_refinamiento_casos_plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.json` (intento `1`)
- **Plan de pruebas:** `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | `No declarado`
- **Informe de análisis:** `C:\Sauce-Demo\qa-analysis\analisis_requerimientos_requisitos-sauce-demo_2026-12-10.md` | `No declarado`

## 1. Resumen ejecutivo

- **Recomendación:** `Requiere desbloqueo`
- **Regla aplicada:** `2` (sección 3.6 del SKILL.md: ejecución con `ERROR` o `BLOCKED` mayores que 0 → `Requiere desbloqueo`; `blocked` = 5 > 0, la regla 1 no se cumple porque el veredicto de análisis es `Requiere Aclaración del Negocio`, no `Bloqueado por Gaps Críticos`).
- Síntesis en tres frases como máximo: estado de ejecución, estado de hallazgos, principal obstáculo.

Los 5 escenarios del alcance quedaron `BLOCKED` (0 % PASS) porque no existe suite de pruebas implementada. Los 8 hallazgos del análisis siguen abiertos con veredicto vigente `Requiere Aclaración del Negocio`. El principal obstáculo es la ausencia de implementación de pruebas, que impide obtener cualquier resultado PASS/FAIL.

## 2. Métricas de ejecución

| Métrica | Valor | Origen |
|---|---|---|
| Escenarios en alcance | `5` | registro de ejecución |
| PASS | `0` | registro de ejecución |
| FAIL | `0` | registro de ejecución |
| ERROR | `0` | registro de ejecución |
| BLOCKED | `5` | registro de ejecución |
| % PASS | `0.0` | `pass × 100 / alcance_total` = 0 × 100 / 5 |
| Duración total | `No declarado` \| `No declarado` | registro de ejecución (`duracion_total: "No declarado"`) |

**Integridad:** `0 + 0 + 0 + 5 = 5 = alcance_total` ✓.

## 3. Cobertura frente al plan

| Métrica | Valor | Origen |
|---|---|---|
| Casos en el plan | `7` | plan de pruebas (`resumen.casos_total`, CP-001…CP-007) |
| Casos con escenario implementado | `0` | mapeo de implementación (ESC-001…ESC-005 con estado `no implementado`) |
| Cobertura | `0.0` \| `No declarado` | `casos_implementados × 100 / casos_plan` = 0 × 100 / 7 |

Si no hay plan: `No declarado`.

## 4. Hallazgos abiertos

| ID | Tipo | Severidad / impacto | Estado | Veredicto vigente |
|---|---|---|---|---|
| `GAP-001` | `gap` | Media | pendiente de verificación | `Requiere Aclaración del Negocio` |
| `GAP-002` | `gap` | Media | pendiente de verificación | `Requiere Aclaración del Negocio` |
| `GAP-003` | `gap` | Media | pendiente de verificación | `Requiere Aclaración del Negocio` |
| `GAP-004` | `gap` | Media | pendiente de verificación | `Requiere Aclaración del Negocio` |
| `RSK-001` | `riesgo` | Impacto Alto (nivel Alto) | `No declarado` | `Requiere Aclaración del Negocio` |
| `RSK-002` | `riesgo` | Impacto Medio (nivel Medio) | `No declarado` | `Requiere Aclaración del Negocio` |
| `AMB-001` | `ambiguedad` | Impacto Alto | `No declarado` | `Requiere Aclaración del Negocio` |
| `AMB-002` | `ambiguedad` | Impacto Medio | `No declarado` | `Requiere Aclaración del Negocio` |

Si no hay informe: `No declarado`.

## 5. Detalle por escenario

| ESC | Resultado | Intento | Evidencia | Nota |
|---|---|---|---|---|
| `ESC-001` | `BLOCKED` | `1` | `No disponible` | No disponible: sin implementación |
| `ESC-002` | `BLOCKED` | `1` | `No disponible` | No disponible: sin implementación |
| `ESC-003` | `BLOCKED` | `1` | `No disponible` | No disponible: sin implementación |
| `ESC-004` | `BLOCKED` | `1` | `No disponible` | No disponible: sin implementación |
| `ESC-005` | `BLOCKED` | `1` | `No disponible` | No disponible: sin implementación |

Si no hay: `Sin resultados`.

## 6. Datos ausentes

| Dato | Valor |
|---|---|
| `context.md` | `No declarado` |
| `Entorno (nombre y URL o ruta)` | `No declarado` |
| `Comando o ejecutor de la suite` | `No declarado` |
| `Duración total` | `No declarado` |
