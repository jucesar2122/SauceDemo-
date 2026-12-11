# Plan de pruebas

- **Origen:** `C:\Sauce-Demo\qa-analysis\analisis_requerimientos_requisitos-sauce-demo_2026-12-10.md` (veredicto: `Requiere Aclaración del Negocio`)
- **Fecha:** `2026-12-11`
- **context.md:** `No declarado`

## 1. Alcance

**Incluido**

| Requisito / flujo | Origen |
|---|---|
| RF-01 Inicio de sesión (flujo principal declarado en §3) | `RF-01` / `RB-01` |
| RF-02 Selección de productos (flujo principal declarado en §3) | `RF-02` / `GAP-001` |
| RF-03 Carrito | `RF-03` |
| RF-04 Checkout (flujo principal declarado en §3) | `RF-04` |
| RF-05 Sesión (bloqueado por AMB-001, ver pendientes) | `AMB-001` |

**Excluido**

| Elemento | Motivo |
|---|---|
| Pagos reales con tarjeta | Declarado fuera de alcance en §1 «Fuera de alcance» del documento de requisitos. |
| Creación de cuentas por parte del usuario | Declarado fuera de alcance en §1 «Fuera de alcance» del documento de requisitos. |

## 2. Estrategia

- **Enfoque:** `No declarado` — el usuario no declaró enfoque; no se aplicó ningún valor por defecto.
- **Justificación:** `No declarado`.
- **Priorización:** regla fija de la sección 3.5 del `SKILL.md` (Alta: flujo principal declarado o hallazgo Alta/Crítico; Media: flujo secundario declarado o hallazgo Media; Baja: resto).
- **Datos:** sintéticos.
- **Restricciones:** `No declarado`.

## 3. Resumen

| Métrica | Valor |
|---|---|
| Casos totales | `7` |
| Prioridad Alta | `5` |
| Prioridad Media | `2` |
| Prioridad Baja | `0` |
| Pendientes (gaps abiertos) | `4` |

## 4. Casos de prueba

| ID | Origen | Flujo | Prioridad | Precondiciones | Pasos (resumen) | Resultado esperado |
|---|---|---|---|---|---|---|
| `CP-001` | `RF-01` / `RB-01` | Inicio de sesión (principal) | `Alta` | Usuario con credenciales válidas (sintético). | 1. Abrir el login. 2. Ingresar usuario y contraseña. 3. Presionar "Login". | Se muestra la página de inventario con el catálogo de productos. |
| `CP-002` | `RF-01` | Inicio de sesión (principal) | `Alta` | Formulario con el usuario completado y la contraseña vacía. | 1. Dejar la contraseña vacía. 2. Presionar "Login". | Se muestra "Password is required" y no se navega al inventario. |
| `CP-003` | `RF-01` | Inicio de sesión (principal) | `Alta` | Datos sintéticos que no coinciden con ningún usuario. | 1. Ingresar usuario inexistente y contraseña. 2. Presionar "Login". | Se muestra "Username and password do not match any user" y se permanece en el login. |
| `CP-004` | `RF-02` / `GAP-001` | Selección de productos (principal) | `Alta` | Sesión iniciada en el inventario. | 1. Elegir un producto. 2. Presionar "Add to cart". | El producto queda agregado: su acción "Add to cart" ya no está disponible para ese producto. |
| `CP-005` | `RF-04` | Checkout (principal) | `Alta` | Sesión iniciada y carrito con un producto agregado. | 1. Abrir "Your Cart". 2. Presionar Checkout. 3. Completar nombre, apellido y código postal. 4. Continuar a "Checkout: Overview". 5. Finalizar. | Se muestra "Checkout: Overview" con los productos y el total; tras finalizar, "Checkout Complete" confirma la compra. |
| `CP-006` | `RF-03` | `No declarado` | `Media` | Sesión iniciada y carrito con un producto agregado. | 1. Abrir "Your Cart". | El producto agregado aparece en la lista de "Your Cart". |
| `CP-007` | `RF-03` | `No declarado` | `Media` | Sesión iniciada y carrito con dos productos agregados. | 1. Abrir "Your Cart". 2. Eliminar un producto. | El producto eliminado ya no aparece en la lista y el restante permanece. |

Si no hay: `Sin casos`.

## 5. Pendientes (no convertidos en casos)

| ID origen | Descripción | Motivo |
|---|---|---|
| `GAP-002` | RF-03: no se declara el comportamiento del carrito vacío. | Sin requisito declarado: escribir el caso exigiría inventar qué ve el usuario. |
| `GAP-003` | RF-04: el código postal no declara formato ni límite. | No hay criterio observable: asertar el formato sería completar el requisito por cuenta propia. |
| `GAP-004` | RF-04: no se declaran mensajes de error por campo obligatorio vacío. | El resultado esperado del caso de validación dependería de un mensaje que el documento no declara. |
| `AMB-001` | RF-05: contradicción entre sesión permanente y caducidad a 30 minutos. | Ambigüedad abierta de impacto Alto: sin aclaración del negocio no existe resultado esperado determinista. |

Entra solo si el hallazgo bloquea la generación del caso; si no, se cita como origen del caso (sección 4).

Si no hay: `Sin pendientes`.

## 6. Datos ausentes

| Dato | Valor |
|---|---|
| `context.md` | `No declarado` |
| Enfoque de prueba declarado por el usuario | `No declarado` |
| Restricciones de ejecución (navegadores, dispositivos) | `No declarado` |
