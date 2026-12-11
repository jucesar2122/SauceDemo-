# Pilot: ciclo de QA completo (00–09) sobre Sauce Demo

Este repositorio contiene la **práctica de punta a punta de un ciclo de QA** ejecutado con el
[Framework agnóstico del ciclo de QA](https://github.com/jucesar2122/Framework-agnostico-qa)
sobre el proyecto de prueba [Sauce Demo](https://saucedemo.com), **con suite E2E real en
Playwright y ejecución multi-browser (15/15 PASS)**.

Todo el proceso está documentado: desde el descubrimiento del proyecto hasta el mantenimiento.
Cada etapa dejó su evidencia en `.md` (legible) y `.json` (estructurado) y su resultado de QA gate.

---

## Qué es Sauce Demo

Sitio de demostración de Sauce Labs para practicar testing de un e-commerce (login, catálogo,
carrito, checkout). El sitio se probó en su versión pública en línea; el proyecto no trae
`context.md` ni suite de pruebas — esa realidad es justamente lo que puso a prueba los gates del
framework.

> `docs\requisitos-sauce-demo.md` es un documento de requisitos **no oficial**, creado como
> dato de prueba para la etapa 01 porque el proyecto no trae ninguno.

## El proceso: 10 etapas con QA gate

| Etapa | Carpeta | Qué se hizo | Gate |
|---|---|---|---|
| 00 Discovery | `qa-discovery\` | Inventario del proyecto y detección de huecos | ✅ PASS |
| 01 Análisis | `qa-analysis\` | Requisitos, gaps, riesgos, ambigüedades y veredicto | ✅ PASS |
| 02 Planificación | `qa-planificacion\` | 7 casos de prueba con trazabilidad y prioridades | ✅ PASS |
| 03 Refinamiento | `qa-refinamiento\` | Depuración de duplicados y resultados no observables | ✅ PASS |
| 04 Diseño | `qa-diseno\` | 5 escenarios de automatización + **gate humano** | ✅ PASS (gate completado) |
| 05 Implementación | `qa-implementacion\` | 5 escenarios → `implementado` (mapeo al código) | ✅ PASS |
| 06 Ejecución | `qa-ejecucion\` | **Ejecución real: 15/15 PASS** (5 × 3 navegadores) | ✅ PASS |
| 07 Reporte | `qa-reporte\` | % PASS 100.0, cobertura 71.4 %, recomendación calculada | ✅ PASS |
| 08 Retro | `qa-retro\` | 3 puntos a favor, 2 en contra, 3 acciones (ACC-001..003) | ✅ PASS |
| 09 Mantenimiento | `qa-mantenimiento\` | Historial con 1 intento → `No verificado: historial insuficiente` | ✅ PASS |

**Resultado: 10 de 10 etapas completadas · +400 comprobaciones · 0 datos inventados · 0 sobrescrituras.**

> **Historial:** el primer ciclo quedó bloqueado en las etapas 05/06 por no existir suite de
> pruebas; esas salidas se conservan en `ciclo1-bloqueado/` dentro de cada carpeta (nada se
> borró). El ciclo 2 (este) corre con la suite real y cerró todas las etapas.

### Veredictos clave del ciclo

- **Análisis:** `Requiere Aclaración del Negocio` — 4 gaps, 2 riesgos, 2 ambigüedades
  (AMB-001: contradicción de sesión en RF-05), 5 preguntas abiertas (siguen abiertas: 8 hallazgos).
- **Planificación:** 7 casos (`CP-001`…`CP-007`), 5 Alta / 2 Media, 4 pendientes que citan los
  hallazgos que los bloquean (`GAP-002/003/004`, `AMB-001`).
- **Diseño:** 5 escenarios (`ESC-001`…`ESC-005`) aprobados por decisión humana (gate).
- **Implementación:** 5 × `implementado` — cada escenario trazado al test real en
  `tests\e2e.spec.ts` con su título `ESC-nnn CP-xxx`.
- **Ejecución:** `npx playwright test` contra `https://www.saucedemo.com` → **15/15 PASS**
  (Chromium, Firefox, WebKit), 29.3 s, intento 1. Evidencia: `qa-ejecucion\evidencia_ejecucion_intento1.log`.
- **Reporte:** `% PASS = 100.0`, cobertura `5/7 = 71.4 %`, integridad `5+0+0+0 = 5`,
  recomendación `Apto para continuar` (regla 4 de la precedencia, calculada).
- **Retro:** `escenarios_reintentados = 0` derivado del registro; acciones ACC-001 (aclarar
  preguntas), ACC-002 (implementar CP-006/007) y ACC-003 (acumular 2 ejecuciones más).
- **Mantenimiento:** con 1 solo intento, la regla de 3 ejecuciones mínimas da
  `No verificado: historial insuficiente` para ESC-001..005 — sin estimar tendencias.

## La suite E2E

```
tests\e2e.spec.ts        5 tests (ESC-001..ESC-005 / CP-001..CP-005), aserciones observables
playwright.config.ts     baseURL saucedemo.com, proyectos: chromium, firefox, webkit
package.json             script: npm test → playwright test
```

Reproducirla:

```bash
npm install
npx playwright install chromium firefox webkit
npx playwright test
```

## Cómo leer la evidencia

```
qa-<etapa>/
├── <salida>_<origen>.md                    ← informe legible (secciones de la plantilla)
├── <salida>_<origen>.json                  ← mismo contenido, validado contra su esquema
└── ciclo1-bloqueado/                       ← salidas del primer ciclo (bloqueado), solo lectura
```

- Cada caso `CP-nnn` cita su origen (requisito o hallazgo); cada escenario `ESC-nnn` cita sus
  casos; el reporte y la retro trazan métricas y hallazgos al registro de ejecución.
- Lo que no se pudo declarar figura como `No declarado`; nada se estimó ni se rellenó a mano.

## Trazabilidad de punta a punta

```
RF-01..RF-05  →  CP-001..CP-007  →  ESC-001..ESC-005  →  tests\e2e.spec.ts
     →  npx playwright test → 15/15 PASS  →  reporte_qa (% PASS 100.0)
     →  retrospectiva (ACC-001..003)  →  mantenimiento (historial insuficiente)
```

## Qué demostró este piloto

1. **Los gates frenan de verdad:** la etapa 01 se bloqueó sin documento de requisitos; en el
   ciclo 1 las etapas 05/06 se detuvieron antes de inventar aprobaciones o resultados.
2. **El gate humano es real:** la etapa 04 esperó decisión antes de continuar.
3. **El ciclo completo es reproducible:** con suite real, las 10 etapas produjeron salida y todas
   pasaron sus QA gates.
4. **Trazabilidad completa** entre requisitos, casos, escenarios, código, resultados y acciones.
5. **7 defectos detectados en el framework** durante el piloto y corregidos con sus validaciones.

## Requisitos para reproducirlo

- **Evidencia:** nada que instalar — todo es Markdown y JSON (los `.json` se validan contra los
  esquemas en `C:\Framework-Agnostico-QA\skills\<etapa>\assets\*-schema.json`).
- **Suite:** Node.js ≥ 20 y `npm install` + `npx playwright install` (arriba).
- Las salidas llevan las fechas `2026-12-10` / `2026-12-11`.

---

## Autor

**Julio Delamar** — QA Engineer
Taller de TesteandoYa LLC
Especialidad: Automatización E2E, Shift-Left Testing & Playwright

*Piloto ejecutado con el [Framework agnóstico del ciclo de QA](https://github.com/jucesar2122/Framework-agnostico-qa) (10 skills certificadas con SQAF, 0 ERROR/CRITICAL en 2 rondas).*
