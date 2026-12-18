# Validación de identidad — AC-03

Fecha: 2026-12-16. Política: `IDENTITY_RESOLUTION_POLICY.md`. El adaptador
requiere URL o ID; el Core permite una fila sin claves, que no se deduplica.
El orden decide el ganador entre duplicados compatibles del mismo estado; no
se promete que el contenido seleccionado sea independiente del orden. Las
permutaciones comprueban pertenencia y seguridad cuando el contrato lo exige.

Precondiciones comunes: Node 24 y dependencias instaladas. Datos sintéticos.
Pasos: construir los registros indicados, llamar a `rankJobs` o
`adaptShortlist`, verificar las aserciones del archivo. Resultado esperado:
los conjuntos, razones y advertencias especificados en la tabla; las
aserciones pasaron en las ejecuciones indicadas. Prioridad P1 salvo ID-021 y
ID-022, P0 por pérdida potencial de información. Evidencia histórica: la suite
de compatibilidad pasó 48 pruebas y la ejecución específica de identidad y
validación del adaptador pasó 62 después de la corrección; los casos y sus
archivos automatizados se detallan en la tabla.

| ID     | Datos y resultado esperado / obtenido                                                                     | Automatización                                            | Estado  |
| ------ | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------- |
| ID-001 | URL idéntica y datos compatibles: una fila y un duplicado                                                 | `phase-d-identity.test.js` TC-D-IDENTITY-007              | PASSED  |
| ID-002 | Tracking en URL: misma clave si no hay conflicto                                                          | `phase-d-identity.test.js` TC-D-IDENTITY-006              | PASSED  |
| ID-003 | Canonicalización y parámetros funcionales                                                                 | `core.test.js`, `adapter-validation.test.js` tracking     | PASSED  |
| ID-004 | Mismo proveedor e ID compatibles: deduplicación                                                           | TC-D-IDENTITY-007                                         | PASSED  |
| ID-005 | ID igual en proveedores distintos y URLs distintas: dos filas                                             | TC-D-IDENTITY-008                                         | PASSED  |
| ID-006 | ID/URL contradictorios: filas pendientes                                                                  | TC-D-IDENTITY-001/002                                     | PASSED  |
| ID-007 | ID histórico sin fuente advierte y no excluye                                                             | `adapter-compatibility.test.js`                           | PASSED  |
| ID-008 | URL o ID parcial compatible: agrupación y precedencia                                                     | `phase-c.test.js` aceptación, casos 3 y 14                | PASSED  |
| ID-009 | Cadena de tres con historial, seis órdenes: sin propagación ambigua                                       | `phase-d1-identity.test.js` TC-D1-ID-002                  | PASSED  |
| ID-010 | Cadena de cuatro, 24 órdenes: todas pendientes                                                            | TC-D1-ID-001                                              | PASSED  |
| ID-011 | Ciclo de cuatro, 24 órdenes: todas pendientes                                                             | TC-D1-ID-003                                              | PASSED  |
| ID-012 | Dos ciclos relacionados, seis registros y 720 órdenes: todas pendientes                                   | `remediation-identity.test.js` ID-012                     | PASSED  |
| ID-013 | Puente filtrado no agrupa registros válidos                                                               | TC-D-BRIDGE-003/004                                       | PASSED  |
| ID-014 | Puente ambiguo e historial: solo coincidencia directa excluida                                            | ID-014/015 en `remediation-identity.test.js`              | PASSED  |
| ID-015 | Puente restringido ambiguo: excluido, sin propagar restricción                                            | ID-014/015                                                | PASSED  |
| ID-016 | Puente entre proveedores con contradicción interna: revisión                                              | ID-016                                                    | PASSED  |
| ID-017 | Duplicado filtrado no bloquea oferta posterior                                                            | `phase-c.test.js` regresión TC-JP-C-001                   | PASSED  |
| ID-018 | Historial por fuente+ID excluye proveedor correspondiente                                                 | `tests/acceptance/phase-c.test.js`, scoped history        | PASSED  |
| ID-019 | Adaptador rechaza fila sin identidad                                                                      | `tests/unit/adapter-validation.test.js`, MISSING_IDENTITY | PASSED  |
| ID-020 | Órdenes de cadenas, ciclos, puente e historial                                                            | TC-D1-ID-001/002/003 y remediación ID-012/014/015/016/023 | PASSED  |
| ID-021 | Datos complementarios: se conserva fila seleccionada y se informa índice descartado; no se fusionan datos | remediación ID-021                                        | BLOCKED |
| ID-022 | Empresas contradictorias: ambas pendientes en ambos órdenes; adaptador preserva advertencia               | remediación ID-022                                        | PASSED  |
| ID-023 | Historial y restricción no cruzan puente filtrado                                                         | remediación ID-023                                        | PASSED  |
| ID-024 | Entrada no mutada                                                                                         | remediación ID-021 y ID-024/025                           | PASSED  |
| ID-025 | Llamadas idénticas producen resultados idénticos                                                          | remediación ID-024/025                                    | PASSED  |

Todos los nombres de archivo sin ruta de directorio se encuentran en
`tests/regression/` salvo indicación contraria. La tabla registra cobertura
representativa, no una demostración de todos los grafos posibles.

## Defecto corregido y límite pendiente

Antes, dos filas con idéntica URL y proveedor/ID pero empresas distintas se
fusionaban. La prueba ID-022 falló antes de modificar `src/index.js`: una fila
era clasificada y otra descartada. Ahora ambas quedan pendientes con
`IDENTITY_CONFLICT`; el historial no se propaga en grupos conflictivos. Una
comparación NFKC sin distinción de mayúsculas evita conflictos por diferencias
superficiales, pero no resuelve alias o intermediarios.

ID-021 permanece bloqueado como criterio de conservación integral: el resultado
de un duplicado compatible solo expone el índice de la fila descartada; no
fusiona ni incluye su descripción, requisitos u otros campos complementarios.
El consumidor con la entrada original puede recuperar esa fila por índice,
pero un consumidor que conserve solo la salida no recibe esa información.
Hace falta definir la política de preservación y presentación de campos
complementarios y contradictorios sin atribuir requisitos erróneos a una
oferta. Esta limitación y las contradicciones no cubiertas por identidad o
empresa impiden afirmar AC-03 aprobado.

## Ejecución posterior: consolidación integrada

La sección anterior describe el estado al momento de su redacción. La nueva
prueba `tests/integration/consolidation.test.js` comprueba con datos sintéticos
la fusión real de requisitos para matching en ambos órdenes, procedencia,
cuatro registros, inmutabilidad, elegibilidad restringida y conflicto oculto por
`remoteOnly`. Precondiciones: Node 24 y dependencias existentes. Pasos: llamar
al adaptador con las filas especificadas en la prueba y comprobar salida y
entrada. Resultado esperado y obtenido: las aserciones pasan. Prioridad P1;
criterio AC-03. El primer ensayo antes de la corrección falló: puntuación
`null` en lugar de 100 y una recomendación remota pese a modalidad conflictiva.

Ejemplo ejecutado: dos filas de `manual/123`, empresa Example y título QA; la
primera aporta `mode: remote` y `location: Dominican Republic`, la segunda
`requirements: [JavaScript]`. Con habilidad confirmada JavaScript el resultado
incluyó una recomendación, score 100, `matched: [javascript]`, índices
`[0, 1]` y `fieldOrigins.evidence: [1]`. Antes, el score era null y no había
trazabilidad. No se ejecutó una prueba de instalación ni se utilizó red.

AC-03 sigue BLOCKED: el adaptador descarta por ubicación antes de agrupar.
Reproducción: dos filas `manual/123`, ubicaciones Madrid y Tokyo, filtro
`locations: [Madrid]`. Resultado observado: Madrid en `shortlist`, Tokyo en
`skipped`; resultado requerido: conflicto y ninguna recomendación automática.
La prueba AC03-025 distingue requisitos explícitamente vacíos y ausentes. Falta
la evidencia completa de AC03-001 a AC03-025. La nueva prueba no demuestra
que los filtros de ubicación o palabras clave preserven conflictos.

Dos ejecuciones consecutivas de `npm.cmd run validate` sobre el mismo código
final terminaron con código 0: 341 pruebas aprobadas, ninguna fallida ni
omitida, en 22 archivos; duraciones Vitest 2,24 y 2,19 s. Cobertura en ambas:
sentencias 564/564 (100 %), ramas 557/564 (98,75 %), funciones 108/108
(100 %) y líneas 496/496 (100 %). La línea base tuvo 334 pruebas y 100 % en
las cuatro métricas; no se cambiaron configuraciones de cobertura. La suite
de compatibilidad ejecutó 48 pruebas aprobadas y las tres suites específicas
de identidad ejecutaron 19 pruebas aprobadas antes de agregar los últimos dos
casos. Demo, ayuda y salidas Markdown y JSON de la CLI terminaron con código 0.
Las pruebas específicas y las validaciones usaron solo datos sintéticos.
