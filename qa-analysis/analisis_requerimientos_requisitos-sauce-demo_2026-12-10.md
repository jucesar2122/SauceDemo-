# Informe de análisis de requerimientos

- **Documento analizado:** `C:\Sauce-Demo\docs\requisitos-sauce-demo.md`
- **Fecha:** `2026-12-10`
- **Fuente de UI:** `No disponible`

## 1. Contexto del proyecto

`No declarado`

## 2. Resumen

| Métrica | Valor |
|---|---|
| Gaps totales | `4` |
| Gaps severidad Alta | `0` |
| Gaps severidad Media | `4` |
| Riesgos totales | `2` |
| Riesgos nivel Crítico | `0` |
| Ambigüedades totales | `2` |
| Total de hallazgos | `8` |
| Veredicto | `Requiere Aclaración del Negocio` |

## 3. Matriz de Gaps

| ID | Sección / requisito | Descripción | Severidad | Estado | Evidencia (cita o sección) | UI observada | Acción |
|---|---|---|---|---|---|---|---|
| GAP-001 | §4 RF-02 | El precio del producto no declara formato (moneda, decimales ni redondeo): no se puede asertar su presentación. | `Media` | `pendiente de verificación` | §4 RF-02: «Se lista el catálogo de productos con su precio.» | `No verificado: sin fuente de UI` | Pregunta PRG-001 al Product Owner. |
| GAP-002 | §4 RF-03 | No se declara qué ocurre al entrar a «Your Cart» con el carrito vacío (mensaje, estado ni bloqueo). | `Media` | `pendiente de verificación` | §4 RF-03: «"Your Cart" muestra los productos agregados.» | `No verificado: sin fuente de UI` | Pregunta PRG-002 al Product Owner. |
| GAP-003 | §4 RF-04 | El código postal es obligatorio pero no declara formato, longitud ni límite de caracteres. | `Media` | `pendiente de verificación` | §4 RF-04: «pide nombre, apellido y código postal; los tres son obligatorios.» | `No verificado: sin fuente de UI` | Pregunta PRG-003 al Product Owner. |
| GAP-004 | §4 RF-04 | Declara los tres campos obligatorios sin mensajes de error por campo vacío (solo RF-01 declara mensajes). | `Media` | `pendiente de verificación` | §4 RF-04: «los tres son obligatorios»; §4 RF-01 solo declara «Password is required». | `No verificado: sin fuente de UI` | Pregunta PRG-004 al Product Owner. |

## 4. Matriz de Riesgos

| ID | Descripción | Probabilidad | Impacto | Nivel | Evidencia |
|---|---|---|---|---|---|
| RSK-001 | La contradicción de la RF-05 impide determinar cuándo caduca la sesión: una prueba puede fallar por tiempo o pasar por accidente. | `Media` | `Alto` | `Alto` | AMB-001 |
| RSK-002 | Sin formato de código postal, la UI puede aceptar valores que la validación posterior rechace. | `Media` | `Medio` | `Medio` | GAP-003 |

## 5. Matriz de Ambigüedades

| ID | Secciones citadas | Texto ambiguo | Impacto | Evidencia |
|---|---|---|---|---|
| AMB-001 | RF-05 párrafo 1; RF-05 párrafo 2 | «El usuario permanece conectado mientras navega por el sitio» frente a «La sesión expira a los 30 minutos de inactividad»: no se define si navegar reinicia el conteo o si la sesión es permanente. | `Alto` | §4 RF-05: los dos enunciados del mismo requisito se contradicen para una aserción determinista. |
| AMB-002 | RF-03 | «"Your Cart" muestra los productos agregados» no define qué detalle muestra (nombre, precio, cantidad, total). | `Medio` | §4 RF-03: la frase admite varias lecturas verificables. |

## 6. Preguntas para el Product Owner

| ID | Hallazgo origen | Pregunta | Opción A) | Opción B) |
|---|---|---|---|---|
| PRG-001 | GAP-001 | ¿Con qué formato se muestra el precio en el inventario? | A) Moneda local con dos decimales (ej. `$15.99`). | B) Solo el número sin símbolo ni decimales fijos. |
| PRG-002 | GAP-002 | ¿Qué ve el usuario al abrir «Your Cart» sin productos? | A) Un mensaje «Your cart is empty» y el checkout deshabilitado. | B) La página vacía con el checkout habilitado. |
| PRG-003 | GAP-003 | ¿Qué formato se exige al código postal? | A) Solo dígitos, 5 caracteres. | B) Alfanumérico de 4 a 10 caracteres. |
| PRG-004 | GAP-004 | ¿Qué mensaje se muestra por campo obligatorio vacío en el checkout? | A) «<Campo> is required» por cada campo. | B) Un solo mensaje general bajo el formulario. |
| PRG-005 | AMB-001 | ¿Cómo se comporta la sesión según la RF-05? | A) La sesión expira a los 30 minutos de inactividad (navegar no reinicia el conteo). | B) La sesión es permanente mientras se navega y la regla de 30 minutos no aplica. |

## 7. Síntesis del veredicto

**Veredicto:** `Requiere Aclaración del Negocio`

Veredicto **preliminar** determinado por AMB-001: la contradicción interna de la RF-05 sobre la duración de la sesión impide una aserción determinista y ningún otro hallazgo alcanza el umbral de bloqueo.

## 8. Datos ausentes

| Dato | Valor |
|---|---|
| `context.md` | `No declarado` |
| Restricciones del proyecto (accesibilidad, rendimiento, navegadores) | `No declarado` |
