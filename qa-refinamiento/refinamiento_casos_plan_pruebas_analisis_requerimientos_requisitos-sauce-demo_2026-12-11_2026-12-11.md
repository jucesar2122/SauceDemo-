# Refinamiento de casos de prueba

- **Origen:** `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md`
- **Fecha:** `2026-12-11`
- **Referencia de análisis:** `C:\Sauce-Demo\qa-analysis\analisis_requerimientos_requisitos-sauce-demo_2026-12-10.md`

## 1. Resumen

| Métrica | Valor |
|---|---|
| Casos de entrada | `7` |
| Casos activos tras el refinamiento | `7` |
| Fusionados | `0` |
| Ajustados | `0` |
| Bloqueados | `0` |
| Sin cambios | `7` |

## 2. Casos refinados

| ID | Origen | Flujo | Prioridad | Estado | Resultado esperado | Nota |
|---|---|---|---|---|---|---|
| `CP-001` | `RF-01` / `RB-01` | Inicio de sesión (principal) | `Alta` | `activo` | Se muestra la página de inventario con el catálogo de productos. | Sin cambios: resultado observable y determinista; sin duplicados. |
| `CP-002` | `RF-01` | Inicio de sesión (principal) | `Alta` | `activo` | Se muestra "Password is required" y no se navega al inventario. | Sin cambios: mensaje y ausencia de navegación declarados en RF-01; sin duplicados. |
| `CP-003` | `RF-01` | Inicio de sesión (principal) | `Alta` | `activo` | Se muestra "Username and password do not match any user" y se permanece en el login. | Sin cambios: mensaje y permanencia declarados en RF-01; sin duplicados. |
| `CP-004` | `RF-02` / `GAP-001` | Selección de productos (principal) | `Alta` | `activo` | El producto queda agregado: su acción "Add to cart" ya no está disponible para ese producto. | Sin cambios: no aserta el precio, por lo que GAP-001 (citado como origen) no bloquea el caso. |
| `CP-005` | `RF-04` | Checkout (principal) | `Alta` | `activo` | Se muestra "Checkout: Overview" con los productos y el total; tras finalizar, "Checkout Complete" confirma la compra. | Sin cambios: no aserta formato de código postal (GAP-003) ni mensajes de error por campo vacío (GAP-004). |
| `CP-006` | `RF-03` | `No declarado` | `Media` | `activo` | El producto agregado aparece en la lista de "Your Cart". | Sin cambios: no aserta el detalle del carrito (AMB-002); el flujo figura como `No declarado` en el plan. |
| `CP-007` | `RF-03` | `No declarado` | `Media` | `activo` | El producto eliminado ya no aparece en la lista y el restante permanece. | Sin cambios: no aserta el detalle del carrito (AMB-002); el flujo figura como `No declarado` en el plan. |

Estados válidos del caso: `activo`, `fusionado`, `bloqueado`. La **acción** registrada (`mantener`, `fusionar`, `ajustar`, `bloquear`) está en la sección 3: son campos distintos y no se intercambian.

Si no hay: `Sin casos`.

## 3. Registro de cambios

| ID | Acción | Motivo | Origen | IDs afectados |
|---|---|---|---|---|
| `CP-001` | `mantener` | Resultado esperado observable (inventario con catálogo) y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-002` | `mantener` | Resultado esperado observable y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-003` | `mantener` | Resultado esperado observable y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-004` | `mantener` | Resultado esperado observable y determinista; el hallazgo GAP-001 citado como origen no afecta la aserción (no se aserta precio). | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-005` | `mantener` | Resultado esperado observable y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-006` | `mantener` | Resultado esperado observable y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |
| `CP-007` | `mantener` | Resultado esperado observable y determinista; sin duplicados. | `C:\Sauce-Demo\qa-planificacion\plan_pruebas_analisis_requerimientos_requisitos-sauce-demo_2026-12-11.md` | |

Acciones válidas: `mantener`, `fusionar`, `ajustar`, `bloquear`.

## 4. Casos bloqueados (dependen de un hallazgo abierto)

| ID | Hallazgo origen | Qué falta |
|---|---|---|

Sin casos bloqueados.

## 5. Datos ausentes

| Dato | Valor |
|---|---|
| `context.md` | `No declarado` |
| Flujo declarado para RF-03 (Carrito), casos `CP-006` y `CP-007` | `No declarado` |
| Resolución de los hallazgos abiertos `GAP-001`, `GAP-002`, `GAP-003`, `GAP-004`, `AMB-001` y `AMB-002` | `No declarado` |
