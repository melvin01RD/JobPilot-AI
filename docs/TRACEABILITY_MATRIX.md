# Matriz de trazabilidad 01.1.C

| Requisitos                 | Implementacion                          | Evidencia                                                                                                                |
| -------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| C01, C06–C10, C13–C14, C16 | src/adapters/qa-job-shortlist/index.js  | tests/acceptance/phase-c.test.js; tests/unit/adapter-validation.test.js; tests/integration/adapter-compatibility.test.js |
| C02–C03, C07, C15          | src/adapters/qa-job-shortlist/skills.js | pruebas de terminos y contexto en acceptance                                                                             |
| C04, C17                   | adaptador y src/core/ranking.js         | TC-JP-C-024/025                                                                                                          |
| C05, C11–C12               | src/index.js, src/core/filters.js       | TC-JP-C-001–006, 012/013, contradiccion y grafo                                                                          |
| C18                        | scripts/benchmark-phase-c.js            | PERFORMANCE_REPORT.md                                                                                                    |

Los puntos parciales y bloqueados, incluidos los riesgos de identidad e historial, figuran en COMPATIBILITY_DECISIONS.md. Los 50 casos anteriores y 46 comparaciones historicas permanecen en tests/regression; DIFF-46 refleja el cambio intencional y el informe historico conserva la observacion previa.

## Fase 01.1.D

Las nuevas pruebas de identidad, limites y contratos estan trazadas en PHASE_01_1_D_TESTS.md y P0_RESOLUTION_MATRIX.md. Los datos exactos y aserciones estan en tests/regression/phase-d-identity.test.js, tests/acceptance/phase-d-limits.test.js, tests/acceptance/phase-d-boundaries.test.js y tests/unit/phase-d-defensive.test.js. El informe JSON esta en la cache local ignorada .npm/phase-d-results.json y debe regenerarse para auditoria independiente.

## Fase 01.1.D.1

Las pruebas de cadenas y ciclos estan en `tests/regression/phase-d1-identity.test.js`; las de limites inyectados y perfil en `tests/acceptance/phase-d1-configuration.test.js` y `tests/acceptance/phase-d1-profile.test.js`. El estado parcial y los escenarios aun no cerrados figuran en `PHASE_01_1_D_1_CERTIFICATION.md`.

## AC-04: avance de contratos

| Requisito                                                         | Implementación                                            | Evidencia automatizada                                                                                    | Estado                                |
| ----------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Estructura global, perfil, límites básicos y aislamiento de filas | `src/contracts/shortlist-input-v1.schema.json`; adaptador | `tests/integration/shortlist-contract.test.js`, TC-JP-AC04-001–030 y 053, según IDs citados en el archivo | Parcial                               |
| Respuestas y mutaciones negativas                                 | `src/contracts/shortlist-output-v1.schema.json`           | TC-JP-AC04-031–047 y 055, según IDs citados en el archivo                                                 | Parcial                               |
| Ejemplo, inmutabilidad, determinismo y CLI JSON                   | Adaptador y `scripts/shortlist.js`                        | TC-JP-AC04-048–052                                                                                        | Parcial                               |
| Reglas semánticas fuera del esquema                               | Validación manual del adaptador                           | TC-JP-AC04-054; ver `ADAPTER_CONTRACT.md`                                                                 | Pendiente de correspondencia integral |

La tabla anterior conserva el estado de la evaluación previa. La matriz individual y las rutas siguientes registran la evaluación posterior de AC-04.

### Inventario individual AC-04

Precondiciones comunes: Node 24 y dependencias del lockfile instaladas; prioridad P0. Los datos son sintéticos. Pasos: ejecutar `npm test -- tests/integration/shortlist-contract.test.js tests/integration/contract-remediation.test.js` y verificar las aserciones del nombre o familia indicada. Salvo indicación contraria, archivo `tests/integration/shortlist-contract.test.js`; `remediation` refiere a `tests/integration/contract-remediation.test.js`. PASSED significa que el escenario indicado se ejecutó, no que cubra todas las variantes imaginables. NOT RUN identifica evidencia insuficiente para la familia integral.

| ID TC-JP-AC04- | Requisito y datos                 | Test / resultado esperado y obtenido                         | Estado |
| -------------- | --------------------------------- | ------------------------------------------------------------ | ------ |
| 001            | Entrada mínima                    | representative requests: aceptación                          | PASSED |
| 002            | Entrada completa                  | representative requests: aceptación del ejemplo              | PASSED |
| 003            | Objeto vacío                      | rejects invalid global input: error                          | PASSED |
| 004            | Raíz nula                         | rejects invalid global input: error                          | PASSED |
| 005            | Raíz incorrecta                   | rejects invalid global input: error                          | PASSED |
| 006            | Jobs ausente                      | rejects invalid global input: error                          | PASSED |
| 007            | Jobs incorrecto                   | rejects invalid global input: error                          | PASSED |
| 008            | Keywords ausentes                 | rejects invalid global input: error                          | PASSED |
| 009            | Keywords inválidas                | rejects invalid global input: error                          | PASSED |
| 010            | Fila inválida                     | isolates invalid rows: rechazo individual                    | PASSED |
| 011            | Filas mixtas                      | isolates invalid rows: conserva fila válida                  | PASSED |
| 012            | Perfil válido                     | representative requests: aceptación                          | PASSED |
| 013            | Perfil inválido                   | rejects invalid global input: error                          | PASSED |
| 014            | Experiencia inválida              | rejects invalid global input: error                          | PASSED |
| 015            | Historial válido                  | representative requests: aceptación                          | PASSED |
| 016            | Historial inválido                | rejects invalid global input: error                          | PASSED |
| 017            | ProcessedKeys inválido            | rejects invalid global input: error                          | PASSED |
| 018            | Applied inválido                  | rejects invalid global input: error                          | PASSED |
| 019            | Elegibilidad desconocida          | real response variants / remediation: pendiente              | PASSED |
| 020            | Propiedades adicionales           | representative requests: aceptación                          | PASSED |
| 021            | Unicode                           | remediation AC04-D01: límites UTF-16                         | PASSED |
| 022            | Valores vacíos                    | rejects invalid global input: error                          | PASSED |
| 023            | Límite mínimo                     | field boundaries: límite 1 aceptado                          | PASSED |
| 024            | Límite máximo                     | field boundaries: límite 50 aceptado                         | PASSED |
| 025            | Máximo más uno                    | field boundaries: rechazo                                    | PASSED |
| 026            | Mínimo menos uno                  | rejects invalid global input: rechazo                        | PASSED |
| 027            | 500 ofertas                       | remediation TC-JP-AC04-027: lote aceptado y filas aisladas   | PASSED |
| 028            | 501 ofertas                       | rejects invalid global input: rechazo                        | PASSED |
| 029            | Configuración en JSON             | isolates invalid rows: propiedad ignorada                    | PASSED |
| 030            | Estructuras anidadas inválidas    | rejects invalid global input: perfil rechazado               | PASSED |
| 031            | Salida exitosa                    | real response variants: esquema acepta                       | PASSED |
| 032            | Sin coincidencias                 | real response variants: esquema acepta                       | PASSED |
| 033            | Salida parcial                    | real response variants: esquema acepta                       | PASSED |
| 034            | Error global                      | real response variants: esquema acepta                       | PASSED |
| 035            | Error por fila                    | real response variants: esquema acepta                       | PASSED |
| 036            | Índice original                   | isolates invalid rows: índice 1                              | PASSED |
| 037            | Elegibilidad desconocida          | real response variants: esquema acepta                       | PASSED |
| 038            | Conflicto de identidad            | real response variants: esquema acepta                       | PASSED |
| 039            | Puntuación válida                 | real response variants: esquema acepta                       | PASSED |
| 040            | Puntuación fuera de rango         | rejects corrupted real responses: rechazo                    | PASSED |
| 041            | Versión incorrecta                | rejects corrupted real responses: rechazo                    | PASSED |
| 042            | Propiedad obligatoria ausente     | rejects corrupted real responses: rechazo                    | PASSED |
| 043            | Tipo incorrecto                   | rejects corrupted real responses: rechazo                    | PASSED |
| 044            | Error mal estructurado            | rejects corrupted real responses: rechazo                    | PASSED |
| 045            | Propiedad inesperada              | rejects corrupted real responses: rechazo                    | PASSED |
| 046            | Compilación entrada               | compilación al cargar la suite                               | PASSED |
| 047            | Compilación salida                | compilación al cargar la suite                               | PASSED |
| 048            | Correspondencia entrada y runtime | `contract-runtime-conformance.test.js`, categorías A–F       | PASSED |
| 049            | Adaptador y CLI                   | deterministic adapter and real CLI: igualdad                 | PASSED |
| 050            | Ejemplo oficial                   | representative requests: aceptación                          | PASSED |
| 051            | Inmutabilidad                     | deterministic adapter and real CLI: igualdad de entrada      | PASSED |
| 052            | Determinismo                      | deterministic adapter and real CLI: igualdad de resultado    | PASSED |
| 053            | Procesamiento parcial             | isolates invalid rows: filas preservadas                     | PASSED |
| 054            | Códigos de error                  | remediation AC04-D04: respuestas reales verificadas          | PASSED |
| 055            | Variantes públicas                | `contract-output-conformance.test.js` y remediation AC04-D04 | PASSED |

### Rutas públicas de AC-04

Precondiciones: Node 24 y dependencias instaladas. Datos sintéticos; prioridad P0. Ejecutar `npm test -- tests/integration/contract-output-conformance.test.js tests/integration/contract-runtime-conformance.test.js tests/integration/contract-remediation.test.js`. En cada ruta el adaptador real produce la respuesta, la prueba verifica su resultado funcional y Ajv valida el esquema de salida. S01–S11 corresponden a los nombres de prueba de `contract-output-conformance.test.js`; G y R corresponden a los códigos verificados por `contract-remediation.test.js`.

| Ruta | Condición en `adaptShortlist`        | Respuesta o código          | Test / estado                      |
| ---- | ------------------------------------ | --------------------------- | ---------------------------------- |
| S01  | Varias filas elegibles               | éxito con varios resultados | multiple ranked results / PASSED   |
| S02  | Título sin coincidencia              | `skipped`                   | no matching title / PASSED         |
| S03  | Una fila inválida                    | éxito parcial               | partially invalid / PASSED         |
| S04  | Todas las filas inválidas            | sin resultados              | all rows invalid / PASSED          |
| S05  | Elegibilidad desconocida             | `pending`                   | unknown eligibility / PASSED       |
| S06  | Identidad contradictoria             | `IDENTITY_CONFLICT`         | conflicting identity / PASSED      |
| S07  | Duplicados compatibles               | duplicados y procedencia    | duplicates and provenance / PASSED |
| S08  | Historial fuente e ID                | previously processed        | scoped history / PASSED            |
| S09  | Historial no scoped                  | `AMBIGUOUS_HISTORY`         | ambiguous history / PASSED         |
| S10  | Título excluido                      | excluded-title              | excluded title / PASSED            |
| S11  | Múltiples errores                    | errores acumulados          | multiple global errors / PASSED    |
| G01  | Raíz incorrecta                      | `INVALID_INPUT`             | global error table / PASSED        |
| G02  | Perfil inválido                      | `INVALID_PROFILE`           | global error table / PASSED        |
| G03  | Lote inválido                        | `INVALID_JOBS`              | global error table / PASSED        |
| G04  | Keywords inválidas                   | `INVALID_KEYWORDS`          | global error table / PASSED        |
| G05  | Skills inválidas                     | `INVALID_SKILLS`            | global error table / PASSED        |
| G06  | Exclusiones inválidas                | `INVALID_EXCLUDE`           | global error table / PASSED        |
| G07  | Filtro inválido                      | `INVALID_FILTER`            | global error table / PASSED        |
| G08  | Modalidad inválida                   | `INVALID_MODALITY`          | global error table / PASSED        |
| G09  | Modalidades contradictorias          | `CONFLICTING_FILTERS`       | global error table / PASSED        |
| G10  | Historial inválido                   | `INVALID_HISTORY`           | global error table / PASSED        |
| G11  | Límite inválido                      | `INVALID_LIMIT`             | global error table / PASSED        |
| G12  | RemoteOnly inválido                  | `INVALID_REMOTE`            | global error table / PASSED        |
| G13  | Configuración confiable inválida     | `INVALID_CONFIGURATION`     | trusted configuration / PASSED     |
| G14  | Datos no JSON o profundidad excesiva | `INVALID_JSON`              | resource y depth tests / PASSED    |
| G15  | Payload excesivo                     | `PAYLOAD_TOO_LARGE`         | trusted configuration / PASSED     |
| G16  | Salida excesiva                      | `OUTPUT_TOO_LARGE`          | trusted configuration / PASSED     |
| R01  | Fila o campos inválidos              | `INVALID_JOB`               | row error table / PASSED           |
| R02  | URL inválida                         | `INVALID_URL`               | row error table / PASSED           |
| R03  | Fuente inválida                      | `INVALID_SOURCE`            | row error table / PASSED           |
| R04  | ID inválido                          | `INVALID_ID`                | row error table / PASSED           |
| R05  | Sin URL ni ID                        | `MISSING_IDENTITY`          | row error table / PASSED           |
| R06  | Evidencia excesiva                   | `EVIDENCE_TOO_LARGE`        | excessive evidence / PASSED        |

Estas 33 rutas agrupan 11 variantes funcionales y 22 códigos de error. `AMBIGUOUS_HISTORY` e `IDENTITY_CONFLICT` son advertencias. `boundedUrl` transforma errores del parser en `INVALID_URL` o `INVALID_HISTORY`; `inspectPayload` transforma excepciones de inspección en `INVALID_JSON`. Las excepciones de validación del Core son internas: el adaptador construye candidato y opciones. La CLI serializa errores del adaptador como `{errors}` en stderr con salida 2, y fallos de lectura, sintaxis o argumentos como texto genérico; no son respuestas del esquema del adaptador. Markdown y ayuda son presentaciones distintas. Sus rutas se prueban en `shortlist-cli.test.js`.
