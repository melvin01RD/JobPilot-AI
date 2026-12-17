# Remediación 01 — compatibilidad e identidad

Fecha: 2026-12-16. Rama `feature/jobpilot-core-v0.1.0`, HEAD `c799287`.
Se preservaron las modificaciones locales y archivos sin seguimiento
preexistentes. Node 24.21.0; npm 11.19.0. No se ejecutaron commits ni acciones
remotas.

| Criterio | Antes   | Después | Evidencia                                                                           | Riesgo residual                                                                                                            |
| -------- | ------- | ------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| AC-02    | BLOCKED | BLOCKED | `CORE_COMPATIBILITY_MATRIX.md`; 48 pruebas diferenciales y de integración aprobadas | C01 requiere conformidad contractual; C16 requiere decisión explícita de alcance de paridad de agente.                     |
| AC-03    | BLOCKED | BLOCKED | `IDENTITY_RESOLUTION_VALIDATION.md`; pruebas de identidad y regresión aprobadas     | El resultado no conserva los campos complementarios de filas descartadas ni define todas las contradicciones de contenido. |

Las nueve diferencias originales y sus estados individuales son C01 BLOCKED,
C02 INTENTIONAL_CHANGE, C03 INTENTIONAL_CHANGE, C07 COMPATIBLE, C08
INTENTIONAL_CHANGE, C09 INTENTIONAL_CHANGE, C10 COMPATIBLE, C11 FIXED y C16
PRODUCT_DECISION_REQUIRED. Las pruebas y riesgos de cada una se detallan en la
matriz. La ausencia de paridad de agente no es un defecto del Core; el bloqueo
es la falta de decisión explícita sobre si esa paridad forma parte de AC-02.

Se reprodujo y corrigió la pérdida de una fila con el mismo identificador y
empresa contradictoria: antes la prueba nueva falló con una fila clasificada;
después ambas quedaron pendientes. Se modificaron `src/index.js` y
`docs/IDENTITY_RESOLUTION_POLICY.md`; se agregó
`tests/regression/remediation-identity.test.js`. Los documentos de matriz,
validación y este informe son nuevos. No se eliminó ningún archivo. La Skill
experimental y los cambios previos se conservaron.

La línea base `npm.cmd run validate` pasó 320 pruebas; cobertura de sentencias,
ramas, funciones y líneas del 100 % según la configuración existente. Antes de
la corrección, la prueba ID-022 falló de forma esperada; tras la corrección,
`npm.cmd run test:compatibility` pasó 48 pruebas y la ejecución específica de
identidad y validación del adaptador pasó 62. Una ejecución ampliada anterior
pasó 265 pruebas de aceptación, integración y regresión. Las pruebas de
identidad usan datos sintéticos y permutaciones acotadas. Consulte la matriz de
identidad para el resultado y evidencia de cada escenario.

Sobre el mismo código final, dos ejecuciones consecutivas de
`npm.cmd run validate` terminaron con código 0: 20 archivos y 328 pruebas
aprobadas, cero fallidas y omitidas en cada ejecución. Duraciones de Vitest:
2,17 y 2,08 segundos. Cobertura en ambas: sentencias 494/494, ramas 506/506,
funciones 83/83 y líneas 430/430, 100 % en cada métrica configurada. Lint y
formato pasaron en ambas. El cambio posterior a estas ejecuciones se limita a
este registro de resultados; el código y las pruebas no cambiaron.

`npm.cmd run demo`, `npm.cmd run shortlist -- --help`,
`npm.cmd run shortlist -- --input examples/input.json --format markdown` y
`node scripts/shortlist.js --input examples/input.json --format json` terminaron
con código 0. La demo utilizó datos sintéticos y la CLI devolvió un registro
pendiente por elegibilidad desconocida. No se verificó ningún servicio externo.

Información necesaria para cerrar los riesgos: acordar cómo conservar y
presentar información complementaria y qué contradicciones de contenido deben
impedir la deduplicación; y confirmar si AC-02 exige paridad de la Skill
histórica o se limita a las responsabilidades del Core. El esquema y su
conformidad son trabajo de AC-04 fuera del alcance solicitado. Ninguna de estas
decisiones cambia el hecho de que las pruebas ejecutadas son representativas,
no exhaustivas sobre todos los grafos posibles.
