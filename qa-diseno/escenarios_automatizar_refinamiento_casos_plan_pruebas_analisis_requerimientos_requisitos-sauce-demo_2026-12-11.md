# Escenarios a automatizar — Diseño (Gate humano)

- **Origen:** `C:\Sauce-Demo\qa-refinamiento\refinamiento_casos_plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11_2026-12-11.md`
- **Fecha:** `2026-12-11`
- **Gate humano:** `completado`

## 1. Resumen

| Métrica | Valor |
|---|---|
| Casos activos evaluados | `7` |
| Escenarios propuestos | `5` |
| Aprobados | `5` |
| Rechazados | `0` |
| Pendientes de decisión | `0` |
| Casos no elegibles | `2` |

## 2. Escenarios propuestos

| ID | Casos de origen | Prioridad | Criterio cumplido | Estado | Decisor | Fecha | Motivo de rechazo |
|---|---|---|---|---|---|---|---|
| `ESC-001` | `CP-001` | `Alta` | Los cuatro criterios fijos: resultado observable y determinista; datos sintéticos sin credenciales reales; sin dependencia de hallazgo abierto; flujo declarado «Inicio de sesión (principal)» (§3). | `aprobado` | `Usuario del piloto` | `2026-12-11` | `No declarado` |
| `ESC-002` | `CP-002` | `Alta` | Los cuatro criterios fijos: resultado observable y determinista; datos sintéticos sin credenciales reales; sin dependencia de hallazgo abierto; flujo declarado «Inicio de sesión (principal)» (§3). | `aprobado` | `Usuario del piloto` | `2026-12-11` | `No declarado` |
| `ESC-003` | `CP-003` | `Alta` | Los cuatro criterios fijos: resultado observable y determinista; datos sintéticos sin credenciales reales; sin dependencia de hallazgo abierto; flujo declarado «Inicio de sesión (principal)» (§3). | `aprobado` | `Usuario del piloto` | `2026-12-11` | `No declarado` |
| `ESC-004` | `CP-004` | `Alta` | Los cuatro criterios fijos: resultado observable y determinista; datos sintéticos sin credenciales reales; sin dependencia de hallazgo abierto (GAP-001 citado como origen no se aserta: no se verifica precio); flujo declarado «Selección de productos (principal)» (§3). | `aprobado` | `Usuario del piloto` | `2026-12-11` | `No declarado` |
| `ESC-005` | `CP-005` | `Alta` | Los cuatro criterios fijos: resultado observable y determinista; datos sintéticos sin credenciales reales; sin dependencia de hallazgo abierto (GAP-003 y GAP-004 no se asertan); flujo declarado «Checkout (principal)» (§3). | `aprobado` | `Usuario del piloto` | `2026-12-11` | `No declarado` |

Si no hay: `Sin escenarios propuestos`.

## 3. Casos no elegibles

| Caso | Criterio incumplido | Hallazgo origen |
|---|---|---|
| `CP-006` | No pertenece a un flujo declarado: el caso declara flujo `No declarado` y RF-03 no figura entre los flujos principales de §3 del documento de requisitos; el usuario no lo declaró al responder. | `No declarado` |
| `CP-007` | No pertenece a un flujo declarado: el caso declara flujo `No declarado` y RF-03 no figura entre los flujos principales de §3 del documento de requisitos; el usuario no lo declaró al responder. | `No declarado` |

Si no hay: `Sin casos no elegibles`.

## 4. Casos bloqueados (no entran a la propuesta)

| Caso | Hallazgo origen | Qué falta |
|---|---|---|

Sin casos bloqueados.

Si no hay: `Sin casos bloqueados`.

## 5. Registro del Gate humano

| Fecha | Decisor | Escenarios decididos | Observación |
|---|---|---|---|
| `2026-12-11` | `Usuario del piloto` | `ESC-001`, `ESC-002`, `ESC-003`, `ESC-004`, `ESC-005` | Aprobación de los 5 escenarios propuestos para continuar el ciclo. |

## 6. Datos ausentes

| Dato | Valor |
|---|---|
| Flujo declarado para RF-03 (Carrito), casos `CP-006` y `CP-007` | `No declarado` |
| `context.md` | `No declarado` |
