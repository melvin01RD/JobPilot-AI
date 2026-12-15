# Certificacion 01.1.D.1 — trabajo parcial

La certificacion sigue bloqueada. Este informe no modifica los resultados historicos de 01.1.D. La linea base fue HEAD `3822c6c2fd058bbb24de53c1cee4fef4578305fc`, Node 24.21.0 y npm 11.19.0. `npm run validate` ejecuto 311 pruebas y reporto 100 % en las cuatro metricas. Los cuatro hashes historicos coincidieron con 01.1.D.

## Diagnostico y acciones

| Criterio | Diagnostico concreto                                                                     | Accion y evidencia                                                                                                                                                                                                                    | Estado  |
| -------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| AC-03    | Faltaba evidencia de cadenas y ciclos con historial ambiguo en todas las permutaciones.  | `tests/regression/phase-d1-identity.test.js`: cadena de cuatro, ciclo de cuatro y cadena de tres con historial. No se han cubierto todas las interacciones obligatorias.                                                              | BLOCKED |
| AC-04    | Limites no configurables, validacion parcial de perfil y esquema descriptivo incompleto. | Limites inyectables y pruebas en `tests/acceptance/phase-d1-configuration.test.js`; validacion adicional de perfil en `tests/acceptance/phase-d1-profile.test.js`. El esquema de entrada sigue incompleto y no hay esquema de salida. | BLOCKED |
| AC-02    | Nueve diferencias altas necesitan una matriz final y evidencia integral del adaptador.   | Las suites historicas y pruebas nuevas aportan evidencia parcial; no se ha completado la matriz de nueve decisiones.                                                                                                                  | BLOCKED |
| AC-12    | Faltaba regresion integral sobre el contrato final, incluido el contrato de esquemas.    | La suite existente se ha ejecutado; la falta de contrato verificable impide cerrar la regresion de ese contrato.                                                                                                                      | BLOCKED |
| AC-17    | Documentacion vigente contradictoria y ejemplos sin verificar integralmente.             | Se corrigieron los limites en `ADAPTER_CONTRACT.md` y `RESOURCE_LIMITS.md`; falta revisar el conjunto completo y validar todos los ejemplos.                                                                                          | BLOCKED |

La configuracion del adaptador se inyecta como segundo argumento confiable y se copia por llamada; los valores deben ser enteros positivos y no superar los maximos predeterminados. Los campos de experiencia, modalidad e historial del perfil reciben validacion adicional incluso cuando los filtros explicitos prevalecen. `experience` es informativo y no aumenta la puntuacion.

Dos ejecuciones de `npm run validate` sobre el mismo codigo ejecutaron 317 pruebas: 317 aprobadas, cero fallidas y cero omitidas en cada una; cobertura de sentencias, ramas, funciones y lineas: 100 % en ambas. Las salidas JSON de Vitest estan en `.npm/phase-d1-results-1.json` y `.npm/phase-d1-results-2.json` (cache local ignorada). `validate` ejecuta lint, formato y la suite completa con cobertura; las suites especificas y la demo tambien se ejecutaron por separado.

## Evidencia de casos nuevos

Todos usan datos sinteticos y se ejecutan mediante Vitest. Las precondiciones son Node 24 y dependencias instaladas. Los pasos son invocar la funcion con los datos indicados y comprobar los resultados indicados; la prioridad es alta.

| ID                | Titulo y datos                                                                  | Resultado esperado y obtenido                                                              | Criterio |
| ----------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------- |
| TC-D1-ID-001      | Cuatro filas en cadena contradictoria, 24 permutaciones                         | Cuatro pendientes con diagnostico, cero duplicados/excluidos; aprobado.                    | AC-03    |
| TC-D1-ID-002      | Tres filas en cadena con historial confirmado en un extremo, seis permutaciones | Solo la fila directamente procesada se excluye; las otras dos quedan pendientes; aprobado. | AC-03    |
| TC-D1-ID-003      | Cuatro filas en ciclo contradictorio, 24 permutaciones                          | Cuatro pendientes con diagnostico y estadisticas coherentes; aprobado.                     | AC-03    |
| TC-D1-LIMIT-001   | Limites reducidos de vacantes, resultados, titulo y bytes                       | Se aplican sin afectar una llamada posterior con defaults; aprobado.                       | AC-04    |
| TC-D1-LIMIT-002   | Configuraciones nulas, negativas, excesivas, no enteras, desconocidas y getter  | `INVALID_CONFIGURATION` sin ejecutar el getter; aprobado.                                  | AC-04    |
| TC-D1-PROFILE-001 | Experiencia, modalidad e historial invalidos con filtros explicitos             | `INVALID_PROFILE` identifica el campo; valores validos se aceptan; aprobado.               | AC-04    |

## Rendimiento

`node scripts/benchmark-phase-d.js` comparo el snapshot local de fase D con el codigo intermedio de D.1, en el mismo proceso, con cinco calentamientos y 30 muestras alternadas. Para 100 vacantes, medianas 7,280 ms y 7,477 ms (+2,7 %); p95 12,216 y 12,277 ms. Esta muestra no confirma el +17,2 % historico y tampoco demuestra ausencia de regresion en otras cargas. No se retiraron controles de seguridad. El snapshot esta en `.npm/phase-d-baseline` y no forma parte de un clon limpio. La medicion precedio a la ultima validacion de perfil, por lo que no representa exactamente el codigo final.

## Criterios originales y decisiones

Se conservan provisionalmente los 15 PASSED de 01.1.D: AC-01, AC-05–AC-11, AC-13–AC-16 y AC-18–AC-20. AC-02, AC-03, AC-04, AC-12 y AC-17 siguen BLOCKED: 15/20 = 75 %. Esta reevaluacion no implica certificacion comercial. CORE TECHNICAL CERTIFICATION: NO-GO; ADAPTER CERTIFICATION: NO-GO; PHASE 02 READINESS: NO-GO.

El riesgo concreto principal del adaptador es que `src/contracts/shortlist-input-v1.schema.json` no describe completamente `applied`, `processedKeys`, `eligibility`, `profile.experience`, ni las respuestas por fila; tampoco existe esquema de salida. Un consumidor no puede usar los esquemas publicados para comprobar la equivalencia con el runtime. Accion: completar ambos contratos, pruebas de conformidad y matriz de campos y errores. Para identidad falta ensayar, entre otros, permutaciones con puentes ambiguos junto a filtros de elegibilidad y proveedores distintos. Para documentacion falta revisar README, arquitectura, requisitos, trazabilidad y ejemplos contra el contrato corregido. Las decisiones de integracion comercial de la fase 02 no constituyen un defecto tecnico del Core.
