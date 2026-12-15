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
