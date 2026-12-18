# Sprint 01: evidencia parcial de certificación

Fecha: 2026-12-18. Rama `feature/jobpilot-core-v0.1.0`; HEAD
`fc9a2e58f97c9756d26738ce5eaafb726523a1c0`. El árbol estaba limpio al
comenzar. Node 24.21.0 y npm 11.19.0. El informe histórico D.1 conserva
sus resultados para aquella revisión; no acredita el estado actual.

La línea base ejecutó 346 pruebas, todas aprobadas, sin omisiones indicadas;
cobertura: sentencias 100 %, ramas 98,61 %, funciones 100 %, líneas 100 %.
`validate` falló inicialmente en formato de `ACCEPTANCE_CRITERIA.md` y
`AGENSI_REQUIREMENTS.md`. Después de formatearlos, `validate` pasó con 348
pruebas y las mismas métricas. `test:compatibility` pasó 52 pruebas y
`test:acceptance` 123. El esquema de entrada sigue siendo preliminar: las
adiciones de campos no demuestran conformidad con el runtime y todavía falta
el esquema de salida. No usar el esquema como validador completo.

## Casos adicionales

Precondiciones comunes: Node 24 y dependencias instaladas. Prioridad alta;
archivo `tests/integration/shortlist-cli.test.js`. Evidencia reproducible:
`npm run test -- tests/integration/shortlist-cli.test.js`, cinco pruebas
aprobadas.

| ID                 | Título y datos                                                                                  | Pasos y resultado esperado por paso                                                                                                       | Resultado obtenido                | Estado | AC    |
| ------------------ | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------ | ----- |
| TC-JP-S01-AC12-001 | Ruta con espacios y datos sintéticos de `examples/input.json`                                   | Escribir el archivo temporal, ejecutar el proceso CLI y comparar su JSON con el adaptador; esperar salida igual, código 0 y stderr vacío. | Coincidió y terminó con código 0. | PASSED | AC-12 |
| TC-JP-S01-AC12-002 | Archivos vacío, JSON truncado, UTF-8 inválido y mayor de 5 MiB; directorio y opción desconocida | Ejecutar el proceso CLI para cada caso; esperar código 2; para archivos inválidos, stdout vacío y error sin eco del marcador.             | Resultados esperados observados.  | PASSED | AC-12 |

## Decisión provisional

AC-02, AC-03, AC-04, AC-12 y AC-17 no están certificados. Los contratos y
la trazabilidad siguen incompletos; las pruebas anteriores no cubren todos
los escenarios solicitados. No se ha demostrado el objetivo de cobertura de
ramas ni se ha completado la auditoría de seguridad y documentación. Estos
son trabajos pendientes, no bloqueos externos demostrados. La matriz de
compatibilidad identifica C01, C02, C03, C07, C08, C09, C10, C11 y C16;
su evaluación previa no sustituye la certificación integral solicitada.

CORE CERTIFICATION: NO-GO. ADAPTER CERTIFICATION: NO-GO. SPRINT 01: OPEN.
PHASE 02 TECHNICAL READINESS: NO-GO. COMMERCIAL RELEASE: NOT EVALUATED.

## Avance posterior de AC-04

Se añadió un esquema de salida draft-07 y se amplió el de entrada, con
validación separada del sobre y de cada vacante. La suite
`tests/integration/shortlist-contract.test.js` compila ambos con Ajv 6 y
prueba respuestas reales y alteraciones negativas. La dependencia de
desarrollo ya existía transitivamente y se declaró directamente. El runtime
sigue aplicando reglas semánticas que los esquemas no garantizan, descritas
en `ADAPTER_CONTRACT.md`; faltan evidencias individuales y conformidad
integral. AC-04 permanece IN PROGRESS. Los demás criterios conservan sus
estados anteriores.

### Remediación adicional

Las pruebas de `contract-remediation.test.js` verifican límites Unicode UTF-16,
URLs mediante el parser local, precedencia de filtros y respuestas reales. El
esquema comprueba las condiciones expresables de filtros y límites heredados.
El inventario individual de 55 familias está en `TRACEABILITY_MATRIX.md`;
048 y 055 permanecen sin evidencia integral. La separación entre estructura y
semántica está documentada; AC-04 permanece IN PROGRESS hasta completar esas
evidencias y la revisión integral. No se alteraron los demás criterios.

## Certificación individual AC-04: evaluación posterior

Esta sección sustituye las decisiones provisionales de AC-04 anteriores; no modifica las decisiones de otros criterios. La conformidad combina esquema estructural, validación semántica del adaptador y esquema de respuesta. El caso negativo de puntuación numérica con `displayScore` nulo inicialmente pasó el esquema; se corrigió y su regresión ahora exige rechazo.

| Requisito                  | Estado anterior | Estado final | Evidencia y observación                                                                      |
| -------------------------- | --------------- | ------------ | -------------------------------------------------------------------------------------------- |
| 01. Inventario             | Parcial         | PASSED       | 33 rutas agrupadas y 22 códigos en `TRACEABILITY_MATRIX.md`.                                 |
| 02. Entrada                | Parcial         | PASSED       | Esquema global y definición de fila; validaciones semánticas identificadas.                  |
| 03. Salida                 | Realizado       | PASSED       | Esquema y variantes reales en `contract-output-conformance.test.js`.                         |
| 04. Compilación            | Realizado       | PASSED       | Ajv draft-07 y `strictKeywords`; suites de contrato.                                         |
| 05. Campos                 | Parcial         | PASSED       | Inventario en `ADAPTER_CONTRACT.md` y ambos esquemas.                                        |
| 06. Límites                | Parcial         | PASSED       | `contract-remediation.test.js`, matriz A–F y pruebas de límites existentes.                  |
| 07. Éxito                  | Realizado       | PASSED       | Rutas S01–S11.                                                                               |
| 08. Parcial                | Realizado       | PASSED       | S03, S04 y matriz D.                                                                         |
| 09. Errores                | Parcial         | PASSED       | Rutas G01–G16 y R01–R06.                                                                     |
| 10. Procesamiento por fila | Realizado       | PASSED       | Matriz D y lote de 500 filas inválidas.                                                      |
| 11. Negativas              | Realizado       | PASSED       | Mutaciones en las suites de contrato y regresión de score.                                   |
| 12. Runtime                | Pendiente       | PASSED       | `contract-runtime-conformance.test.js`, categorías A–F; diferencias semánticas documentadas. |
| 13. CLI JSON               | Realizado       | PASSED       | `shortlist-contract.test.js` ejecuta el proceso real.                                        |
| 14. Ejemplo                | Realizado       | PASSED       | Ejemplo ejecutado y validado contra adaptador y esquema.                                     |
| 15. Regresión              | Realizado       | PASSED       | `npm run validate` y suites de aceptación y compatibilidad.                                  |
| 16. Trazabilidad           | Parcial         | PASSED       | 55 familias y rutas en `TRACEABILITY_MATRIX.md`.                                             |
| 17. Discrepancias críticas | Pendiente       | PASSED       | D01/02: validación semántica verificada; D03 y D04: resueltas para el contrato descrito.     |

AC-04: PASSED. AC-02, AC-03, AC-12 y AC-17 no fueron certificados en esta intervención. Esta decisión individual no cierra el Sprint 01 ni autoriza una publicación comercial.
