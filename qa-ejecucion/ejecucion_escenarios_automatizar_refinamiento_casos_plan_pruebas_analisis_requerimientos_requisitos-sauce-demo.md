# Registro de ejecución

- **Suite:** `C:\Sauce-Demo\tests\e2e.spec.ts` (proyecto `C:\Sauce-Demo`)
- **Entorno:** `https://www.saucedemo.com (sitio público de demostración de Sauce Labs)`
- **Alcance:** `todos`
- **Intento:** `1`
- **Fecha:** `2026-12-11`
- **Evidencia (log):** `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log`
- **Comando declarado y ejecutado:** `npx playwright test` (en `C:\Sauce-Demo`, sin instalar nada)
- **Evidencia (reporter JSON):** `C:\Sauce-Demo\test-results\ejecucion-playwright.json`

## 1. Resumen

| Métrica | Valor |
|---|---|
| Escenarios en alcance | `5` |
| PASS | `5` |
| FAIL | `0` |
| ERROR | `0` |
| BLOCKED | `0` |
| Duración total | `29.3 s` (medida por la ejecución: 29341.213 ms según reporter; 15 pruebas = 5 escenarios × 3 navegadores: chromium, firefox, webkit) |

## 2. Resultados

| ESC | Prueba (identificador) | Resultado | Intento | Duración (s) | Evidencia | Nota |
|---|---|---|---|---|---|---|
| `ESC-001` | `ESC-001 CP-001: login correcto muestra el inventario` | `PASS` | `1` | `14.072` | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-002` | `ESC-002 CP-002: login inválido muestra mensaje de error y permanece en el login` | `PASS` | `1` | `7.133` | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-003` | `ESC-003 CP-003: logout regresa a la pantalla de login` | `PASS` | `1` | `10.178` | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-004` | `ESC-004 CP-004: agregar al carrito actualiza el contador` | `PASS` | `1` | `6.428` | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |
| `ESC-005` | `ESC-005 CP-005: quitar del carrito deja el contador vacío` | `PASS` | `1` | `6.858` | `C:\Sauce-Demo\qa-ejecucion\evidencia_ejecucion_intento1.log` | 3/3 pruebas (chromium, firefox, webkit); duración = suma medida de los 3 navegadores |

Los 5 escenarios del alcance tienen resultado y evidencia. Todas las duraciones provienen de la ejecución real (reporter JSON de Playwright), ninguna fue estimada.

## 3. Intentos anteriores

| ESC | Intento | Resultado | Fecha |
|---|---|---|---|
| | | | |

Sin intentos previos.

Nota: el número de intento es el contador de ejecuciones previas registradas para el mismo alcance más uno. En el directorio de salida `C:\Sauce-Demo\qa-ejecucion\` no hay registro previo (los registros del ciclo 1 están archivados en `ciclo1-bloqueado\` y corresponden a un ciclo distinto, bloqueado, sin ejecución real); por tanto, intento `1`.

## 4. Incidencias de ejecución

| Descripción | Escenarios afectados | Categoría |
|---|---|---|
| | | |

Sin incidencias.

## 5. Datos ausentes

| Dato | Valor |
|---|---|
| Alcance (declarado por el usuario) | `No declarado` |

Nota: el alcance no fue declarado por el usuario; por regla de la skill se ejecutó todo (`todos`), es decir los 5 escenarios aprobados e implementados.
