# Reporte de QA

- **Fecha:** `2026-12-11`
- **Registro de ejecución:** `C:\Sauce-Demo\qa-ejecucion\ejecucion_escenarios_automatizar_refinamiento_casos_plan_pruebas_analisis_requerimientos_requisitos-sauce-demo.json` (intento `1`)
- **Plan de pruebas:** `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.json`
- **Informe de análisis:** `C:\Sauce-Demo\qa-analysis\analisis_requerimientos_requisitos-sauce-demo_2026-12-10.md`

## 1. Resumen ejecutivo

- **Recomendación:** `Apto para continuar`
- **Regla aplicada:** `4` (sección 3.6 del SKILL.md: el veredicto de análisis no es `Bloqueado por Gaps Críticos` (regla 1), ERROR = 0 y BLOCKED = 0 (regla 2) y FAIL = 0 (regla 3); se aplica el caso «en cualquier otro caso»).
- Síntesis en tres frases: la ejecución del intento 1 cerró con 5 PASS sobre 5 escenarios en alcance (100.0 %) sin FAIL, ERROR ni BLOCKED; los 8 hallazgos de análisis siguen abiertos con veredicto vigente `Requiere Aclaración del Negocio`; el principal obstáculo es la cobertura del 71.4 % frente al plan, porque CP-006 y CP-007 no tienen escenario implementado.

## 2. Métricas de ejecución

| Métrica | Valor | Origen |
|---|---|---|
| Escenarios en alcance | `5` | registro de ejecución (`resumen.alcance_total`) |
| PASS | `5` | registro de ejecución (`resumen.pass`) |
| FAIL | `0` | registro de ejecución (`resumen.fail`) |
| ERROR | `0` | registro de ejecución (`resumen.error`) |
| BLOCKED | `0` | registro de ejecución (`resumen.blocked`) |
| % PASS | `100.0` | `pass × 100 / alcance_total` = 5 × 100 / 5 |
| Duración total | `29.3 s` | registro de ejecución (`resumen.duracion_total`) |

Integridad verificada: `pass + fail + error + blocked` = 5 + 0 + 0 + 0 = 5 = `alcance_total`.

## 3. Cobertura frente al plan

| Métrica | Valor | Origen |
|---|---|---|
| Casos en el plan | `7` | plan de pruebas (`resumen.casos_total`: CP-001..CP-007) |
| Casos con escenario implementado | `5` | mapeo de implementación (`mapeo[].casos_origen`: CP-001..CP-005) |
| Cobertura | `71.4` | `casos_implementados × 100 / casos_plan` = 5 × 100 / 7 |

CP-006 y CP-007 no figuran en el mapeo de implementación.

## 4. Hallazgos abiertos

| ID | Tipo | Severidad / impacto | Estado | Veredicto vigente |
|---|---|---|---|---|
| `GAP-001` | gap | Media | pendiente de verificación | Requiere Aclaración del Negocio |
| `GAP-002` | gap | Media | pendiente de verificación | Requiere Aclaración del Negocio |
| `GAP-003` | gap | Media | pendiente de verificación | Requiere Aclaración del Negocio |
| `GAP-004` | gap | Media | pendiente de verificación | Requiere Aclaración del Negocio |
| `RSK-001` | riesgo | Alto | No declarado | Requiere Aclaración del Negocio |
| `RSK-002` | riesgo | Medio | No declarado | Requiere Aclaración del Negocio |
| `AMB-001` | ambiguedad | Alto | No declarado | Requiere Aclaración del Negocio |
| `AMB-002` | ambiguedad | Medio | No declarado | Requiere Aclaración del Negocio |

Veredicto vigente tomado del informe de análisis (`veredicto`). El informe solo declara `estado` en los gaps; riesgos y ambigüedades figuran `No declarado` en esa columna.

## 5. Detalle por escenario

| ESC | Resultado | Intento | Evidencia | Nota |
|---|---|---|---|---|
| `ESC-001` | PASS | 1 | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-002` | PASS | 1 | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-003` | PASS | 1 | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-004` | PASS | 1 | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-005` | PASS | 1 | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |

## 6. Datos ausentes

| Dato | Valor |
|---|---|
| context.md | `No declarado` |
| Alcance (declarado por el usuario) | `No declarado` |
