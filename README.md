# Pilot: ciclo de QA completo (00–09) sobre Sauce Demo

Este repositorio contiene la **práctica de punta a punta de un ciclo de QA** ejecutado con el
[Framework agnóstico del ciclo de QA](https://github.com/jucesar2122/Framework-agnostico-qa)
sobre el proyecto de prueba [Sauce Demo](https://saucedemo.com).

Todo el proceso está documentado: desde el descubrimiento del proyecto hasta la retrospectiva.
Cada etapa dejó su evidencia en `.md` (legible) y `.json` (estructurado) y su resultado de QA gate.

---

## Qué es Sauce Demo

Sitio de demostración de Sauce Labs para practicar testing de un e-commerce (login, catálogo,
carrito, checkout). Es una SPA descargada como sitio estático: **sin repositorio oficial de
fuente, sin suite de pruebas y sin `context.md`**. Esa realidad es justamente lo que puso a
prueba los gates del framework.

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
| 05 Implementación | `qa-implementacion\` | 5 escenarios → `no implementado` (no hay suite) | ✅ PASS |
| 06 Ejecución | `qa-ejecucion\` | Registro `BLOCKED` 0/0/0/5, sin comando inventado | ✅ PASS |
| 07 Reporte | `qa-reporte\` | Métricas, cobertura y recomendación por precedencia | ✅ PASS |
| 08 Retro | `qa-retro\` | Qué funcionó, qué no, causas y 4 acciones (ACC-001..004) | ✅ PASS |
| 09 Mantenimiento | — | Sin suite de pruebas: etapa **BLOQUEADA** por regla | ⛔ BLOQUEADA |

**Resultado: 9 de 10 etapas completadas, +300 comprobaciones, 0 datos inventados.**

### Veredictos clave del ciclo

- **Análisis:** `Requiere Aclaración del Negocio` — 4 gaps, 2 riesgos, 2 ambigüedades
  (AMB-001: contradicción de sesión en RF-05), 5 preguntas abiertas.
- **Planificación:** 7 casos (`CP-001`…`CP-007`), 5 Alta / 2 Media, 4 pendientes que citan los
  hallazgos que los bloquean (`GAP-002/003/004`, `AMB-001`).
- **Diseño:** 5 escenarios (`ESC-001`…`ESC-005`) aprobados por decisión humana (gate).
- **Implementación:** 0 implementados — el proyecto no tiene suite de pruebas y escribir código
  de prueba quedó fuera del alcance de la etapa.
- **Ejecución:** 5 `BLOCKED` con motivo `No disponible: sin implementación`; nunca se inventó
  un resultado ni un comando.
- **Reporte:** `% PASS = 0`, cobertura `0/7`, recomendación `Requiere desbloqueo` (regla 2 de
  la precedencia).
- **Mantenimiento:** bloqueada — no hay suite que mantener. Es la causa raíz real, registrada
  como acción `ACC-001` de la retrospectiva.

## Cómo leer la evidencia

```
qa-<etapa>/
├── <salida>_<origen>_<AAAA-MM-DD>.md    ← informe legible (secciones de la plantilla)
└── <salida>_<origen>_<AAAA-MM-DD>.json   ← mismo contenido, validado contra su esquema
```

- Cada caso `CP-nnn` cita su origen (requisito o hallazgo); cada escenario `ESC-nnn` cita sus
  casos; el reporte y la retro trazan métricas y hallazgos al registro de ejecución.
- Lo que no se pudo declarar figura como `No declarado`; nada se estimó ni se rellenó a mano.

## Trazabilidad de punta a punta

```
RF-01..RF-05  →  CP-001..CP-007  →  ESC-001..ESC-005  →  no implementado
     →  BLOCKED (ejecución)  →  reporte_qa  →  retrospectiva (ACC-001: crear la suite)
```

## Qué demostró este piloto

1. **Los gates frenan de verdad:** la etapa 01 se bloqueó sin documento de requisitos; las
   05/06/09 se detuvieron antes de inventar aprobaciones, herramientas o resultados.
2. **El gate humano es real:** la etapa 04 esperó decisión antes de continuar.
3. **Trazabilidad completa** entre requisitos, casos, escenarios, resultados y acciones.
4. **7 defectos detectados en el framework** durante el piloto (p. ej. nombres de archivo con
   fechas acumuladas) y corregidos con sus validaciones.

## Requisitos para reproducirlo

- No hay nada que instalar: toda la evidencia es Markdown y JSON.
- Los `.json` se validan contra los esquemas en
  `C:\Framework-Agnostico-QA\skills\<etapa>\assets\*-schema.json`.
- La fecha de las salidas es `2026-12-10` / `2026-12-11`.

---

## Autor

**Julio Delamar** — QA Engineer
Taller de TesteandoYa LLC
Especialidad: Automatización E2E, Shift-Left Testing & Playwright

*Piloto ejecutado con el [Framework agnóstico del ciclo de QA](https://github.com/jucesar2122/Framework-agnostico-qa) (10 skills certificadas con SQAF, 0 ERROR/CRITICAL en 2 rondas).*
