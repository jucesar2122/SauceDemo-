# Retrospectiva del ciclo de QA

- **Origen:** `C:\Sauce-Demo\qa-reporte\reporte_qa_ejecucion_escenarios_automatizar_refinamiento_casos_plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md`
- **Fecha:** `2026-12-11`
- **Registro de ejecución:** `C:\Sauce-Demo\qa-ejecucion\ejecucion_escenarios_automatizar_refinamiento_casos_plan_pruebas_analisis_requerimientos_requisitos-sauce-demo.json`
- **Comentarios del equipo:** `No declarado`

## 1. Resumen del ciclo

| Métrica | Valor | Origen |
|---|---|---|
| % PASS | `100.0` | reporte |
| Recomendación | `Apto para continuar` | reporte |
| Hallazgos abiertos | `8` | reporte |
| Escenarios con más de un intento | `0` | ejecución |

## 2. Qué funcionó

| Punto | Evidencia (métrica, ESC-xxx, GAP-xxx) |
|---|---|
| La suite multi-browser ejecutó los 5 escenarios en chromium, firefox y webkit: 15/15 pruebas PASS en el intento 1 | métrica % PASS `100.0`; `ESC-001`, `ESC-002`, `ESC-003`, `ESC-004`, `ESC-005` |
| Los 5 escenarios aprobados quedaron implementados con trazabilidad ESC→CP en el título de cada test | `ESC-001`, `ESC-002`, `ESC-003`, `ESC-004`, `ESC-005` |
| El registro de ejecución pasó la comprobación de integridad: 5 + 0 + 0 + 0 = 5 = alcance_total | métrica alcance_total `5` |

## 3. Qué no funcionó

| Punto | Evidencia (métrica, ESC-xxx, GAP-xxx) |
|---|---|
| La cobertura frente al plan quedó en 71.4 %: CP-006 y CP-007 no tienen escenario implementado | métrica cobertura `71.4`; `CP-006`, `CP-007` |
| Los 8 hallazgos de análisis siguen abiertos con veredicto `Requiere Aclaración del Negocio` | `GAP-001`, `GAP-002`, `GAP-003`, `GAP-004`, `RSK-001`, `RSK-002`, `AMB-001`, `AMB-002` |

## 4. Causas

| Efecto | Causa | Evidencia |
|---|---|---|
| CP-006 y CP-007 sin escenario implementado (cobertura 71.4 %) | El diseño excluyó esos casos porque declaran flujo `No declarado` y RF-03 no figura entre los flujos principales de §3 del documento de requisitos; el usuario no declaró el flujo | `CP-006`, `CP-007` (informe de diseño, casos excluidos y dato ausente «Flujo declarado para RF-03 (Carrito), casos CP-006 y CP-007») |
| 8 hallazgos de análisis sin cerrar | Pendiente de verificación: las preguntas `PRG-001`..`PRG-005` al Product Owner siguen sin respuesta declarada | `GAP-001`, `GAP-002`, `GAP-003`, `GAP-004`, `AMB-001` |

## 5. Acciones de mejora

| ID | Acción (medible) | Evidencia origen | Responsable | Fecha |
|---|---|---|---|---|
| `ACC-001` | Obtener del Product Owner la respuesta a `PRG-001`..`PRG-005` y actualizar el informe de análisis; se comprobará cuando el veredicto deje de ser `Requiere Aclaración del Negocio` o los hallazgos cambien de estado | `AMB-001` | `No declarado` | `No declarado` |
| `ACC-002` | Diseñar, implementar y registrar en el mapeo los escenarios de `CP-006` y `CP-007`; se comprobará cuando la cobertura frente al plan alcance 7 de 7 casos (100.0 %) | métrica cobertura `71.4` (`CP-006`, `CP-007`) | `No declarado` | `No declarado` |
| `ACC-003` | Registrar al menos 2 ejecuciones adicionales de la suite en `C:\Sauce-Demo\qa-ejecucion\` (hasta 3 por escenario); se comprobará contando registros `ejecucion_*.json` con intento 2 y 3, lo que permite aplicar la regla de inestabilidad de 3 ejecuciones | métrica escenarios_reintentados `0` | `No declarado` | `No declarado` |

## 6. Datos ausentes

| Dato | Valor |
|---|---|
| Comentarios del equipo | `No declarado` |
| Responsable de las acciones | `No declarado` |
| Fecha de las acciones | `No declarado` |
| context.md | `No declarado` |
