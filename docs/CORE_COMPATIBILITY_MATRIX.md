# Matriz de compatibilidad del Core — AC-02

Fuente original: `SKILL_COMPATIBILITY.md`, actualización 01.1.B. Identifica
exactamente nueve filas de severidad alta: C01, C02, C03, C07, C08, C09,
C10, C11 y C16. El motor histórico local es
`QA-Job-Shortlist/scripts/rank.cjs`; no fue modificado. Las comparaciones
históricas directas están en `tests/regression/differential.test.js`, no todas
atraviesan el adaptador. Los cambios de contrato y decisiones de fases
anteriores figuran en `COMPATIBILITY_DECISIONS.md` y `ADAPTER_CONTRACT.md`.

| ID  | Histórica / causa raíz                                                                    | Actual y esperado                                                                                                                                           | Evidencia automatizada / resultado                                                                                                    | Resolución y riesgo residual                                                                                                                                                                         | Estado                    |
| --- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| C01 | CLI JSON frente a API con formas distintas; interfaces independientes.                    | Adaptador traduce entradas y salidas, conserva errores por fila. Esperado: contrato verificable.                                                            | `tests/integration/adapter-compatibility.test.js`; suite específica aprobada.                                                         | Implementación existente `src/adapters/qa-job-shortlist/index.js`; esquema de salida y conformidad integral pendientes, por lo que no se demuestra equivalencia contractual completa.                | BLOCKED                   |
| C02 | El anterior cuenta menciones; Core requiere etiquetas estructuradas.                      | El adaptador extrae evidencia del catálogo y solo puntúa requisitos obligatorios confirmados.                                                               | `tests/regression/differential.test.js` DIFF-12; `tests/unit/adapter-validation.test.js` alias y evidencia; suites aprobadas.         | `src/adapters/qa-job-shortlist/skills.js`; el catálogo no comprende todo lenguaje natural. La política de score obligatorio es distinta de la histórica y está documentada en `ADAPTER_CONTRACT.md`. | INTENTIONAL_CHANGE        |
| C03 | El anterior cuenta menciones negadas; Core no interpreta prosa.                           | El adaptador distingue negación y ambigüedad, con revisión humana.                                                                                          | DIFF-13/14 y `tests/unit/adapter-validation.test.js` negación/contradicción; suites aprobadas.                                        | `skills.js` y `index.js` del adaptador; lenguaje complejo sigue siendo incierto.                                                                                                                     | INTENTIONAL_CHANGE        |
| C07 | Diferencia entre términos completos en título y búsqueda parcial en Core.                 | Adaptador usa límites de términos y exclusiones por título.                                                                                                 | `tests/unit/adapter-validation.test.js`, filtros de título y exclusión; `tests/integration/adapter-compatibility.test.js`; aprobadas. | `skills.js` y `index.js` del adaptador. La exclusión por descripción no está definida como regla de este contrato.                                                                                   | COMPATIBLE                |
| C08 | Historial histórico acepta ID crudo; Core requiere claves de identidad.                   | URL o fuente+ID se traducen; ID sin fuente genera advertencia y no excluye.                                                                                 | `tests/integration/adapter-compatibility.test.js` e `ID-024/025` de `tests/regression/remediation-identity.test.js`; aprobadas.       | `src/adapters/qa-job-shortlist/index.js`; ID sin fuente requiere revisión humana.                                                                                                                    | INTENTIONAL_CHANGE        |
| C09 | Requisitos de fuente, ID y URL distintos; normalización podía colisionar.                 | Adaptador acepta URL o ID con fuente, conserva caso y ceros; contradicciones van a revisión.                                                                | `tests/unit/adapter-validation.test.js` ID sin URL; `tests/regression/phase-d-identity.test.js`; aprobadas.                           | `src/core/identity.js`, `src/index.js`; claves históricas normalizadas antiguas pueden requerir migración.                                                                                           | INTENTIONAL_CHANGE        |
| C10 | Histórico requiere HTTPS y elimina trk/trackingId; Core admite HTTP y otros rastreadores. | Adaptador exige HTTPS y elimina rastreadores conocidos, conservando parámetros funcionales.                                                                 | DIFF-42 y `tests/unit/adapter-validation.test.js` tracking; aprobadas.                                                                | Adaptador `index.js` y `src/core/identity.js`; rastreadores desconocidos y redirecciones no se resuelven.                                                                                            | COMPATIBLE                |
| C11 | Reservar identidad antes de filtrar podía ocultar una oferta válida.                      | Las filas filtradas no crean puentes; conflictos se conservan pendientes.                                                                                   | `tests/regression/differential-limits.test.js` DIFF-46, `phase-d-identity.test.js` y `remediation-identity.test.js`; aprobadas.       | `src/index.js`; esta remediación agrega revisión por empresas contradictorias. No se fusionan datos complementarios automáticamente.                                                                 | FIXED                     |
| C16 | Skill histórica además redacta borradores; Core es motor offline.                         | El Core no proporciona ese flujo. El requerimiento `PRODUCT_REQUIREMENTS.md` lo sitúa en integración futura; la presente solicitud prohíbe avanzar a Skill. | `docs/PRODUCT_REQUIREMENTS.md` y contrato del adaptador; no hay prueba que demuestre paridad de agente.                               | No se cambió la Skill. Falta decisión explícita de si AC-02 exige paridad de borradores o acepta su exclusión del Core; no se declara compatibilidad completa.                                       | PRODUCT_DECISION_REQUIRED |

Para todas las filas la severidad original es **alta**, el requisito es AC-02
y la evidencia se obtuvo mediante las pruebas citadas con datos sintéticos.
Los archivos indicados son los de la solución vigente; solo `src/index.js`
fue modificado en esta remediación. Los resultados históricos originales se
conservan en `DIFFERENTIAL_TEST_REPORT.md`. Las decisiones C01 y C16 impiden
aprobar AC-02 sin cerrar su evidencia o alcance, respectivamente.

### C01: evidencia de interfaz (MT-04.1)

La interfaz histórica recibe JSON y devuelve `shortlist`, `skipped`, `invalid`
y `omitted`; errores globales en la API histórica lanzan excepciones. El
adaptador v1 devuelve una estructura versionada con `shortlist`, `pending`,
`skipped`, `invalid`, `stats`, `warnings` y `errors`; errores globales se
devuelven estructurados. Separar elegibilidad desconocida y usar errores por
campo son decisiones documentadas, no equivalencia literal de formatos.

`tests/integration/adapter-compatibility.test.js` añade verificaciones de
entrada válida y estructura de salida, fila inválida junto a una válida con
índices originales, error global por palabras clave ausentes y separación de
elegibilidad desconocida con resultados omitidos. Los escenarios comparan con
el motor histórico cuando corresponde. No se modificó el comportamiento del
adaptador. La prueba específica pasó 6 casos; la suite de compatibilidad previa
a este cambio pasó 48 casos.

**C01 continúa BLOCKED**: el contrato de entrada existente es incompleto y no
existen esquemas verificables de salida y errores ni evidencia integral de
conformidad Draft 2020-12. Hace falta definir y validar esos contratos contra
el runtime, incluidas las reglas por fila y por llamada, para poder decidir la
conformidad completa; las pruebas anteriores no la demuestran. No se modifica
la decisión de ninguna otra diferencia ni se cierra AC-02.

## C16: decisión de alcance, remediación 02

La decisión de producto de esta remediación sustituye la necesidad de decidir
la paridad conversacional: no es requisito de certificación del Core. Las
obligaciones deterministas siguen dentro de AC-02 y se verifican por separado.

| Comportamiento histórico                                             | Clasificación                   | Seguimiento y evidencia                                                                                                   |
| -------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Identidad, deduplicación, elegibilidad y ranking                     | CORE_REQUIRED                   | `tests/regression/differential.test.js` y pruebas de identidad; las diferencias de preservación siguen abiertas en AC-03. |
| Conversión de entrada, filtros, evidencia de habilidades y resultado | ADAPTER_REQUIRED                | `tests/integration/adapter-compatibility.test.js`; C01 sigue pendiente de conformidad integral.                           |
| Interpretación del pedido y solicitud de datos                       | AGENT_SKILL_REQUIRED            | S03-C16-01: Sprint 03, pendiente y no verificado.                                                                         |
| Presentación, idioma y explicación conversacional                    | AGENT_SKILL_REQUIRED            | S03-C16-02: Sprint 03, pendiente y no verificado.                                                                         |
| Borradores personalizados y revisión humana                          | AGENT_SKILL_REQUIRED            | S03-C16-03: Sprint 03, pendiente y no verificado.                                                                         |
| Acciones comerciales o postulaciones automáticas                     | OUT_OF_SCOPE_WITH_JUSTIFICATION | Prohibidas por el alcance y por las reglas de seguridad del producto.                                                     |

Estado actualizado de C16: **INTENTIONAL_CHANGE** para la separación de
responsabilidades. Esto no verifica la Skill ni cierra C01 o las deficiencias
deterministas de consolidación. La tabla anterior conserva la evaluación
histórica anterior a esta decisión.
