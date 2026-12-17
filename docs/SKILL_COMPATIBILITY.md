# Compatibilidad con QA Job Shortlist

Estado historico en fase 01.1 (superado en 01.1.B): BLOCKED. La carpeta QA-Job-Shortlist y los archivos SKILL.md, scripts/rank.cjs y examples/jobs.json estaban presentes en la fase anterior, pero ya no existen en el directorio actual. La busqueda local no encontro otra copia. No se ejecuto ningun script anterior ni se modifico su contenido. La comparacion real exige recuperar la copia original.

| Aspecto                              | Core actual                                                 | Clasificacion frente a la Skill |
| ------------------------------------ | ----------------------------------------------------------- | ------------------------------- |
| Entrada y salida                     | candidate, jobs y options; ranked, pending, excluded, stats | Pendiente de definicion         |
| Puntuacion                           | etiquetas exactas normalizadas, precision completa          | Pendiente de definicion         |
| Duplicados                           | ID con proveedor o URL canonica                             | Pendiente de definicion         |
| Geografia                            | elegibilidad explicita; desconocida pendiente               | Pendiente de definicion         |
| Filtros, habilidades, orden y limite | configurables; orden estable                                | Pendiente de definicion         |
| Limites y errores                    | sin limite de lista; validacion por registro                | Pendiente de definicion         |
| Agent Skills                         | nucleo ES modules, sin adaptador                            | Funcionalidad ausente           |

No se puede afirmar compatibilidad, mejora ni regresion del algoritmo anterior sin inspeccionar y ejecutar su implementacion en un entorno aislado con datos sinteticos.

## Actualizacion 01.1.B: comparacion ejecutada

La seccion anterior documenta el bloqueo historico y queda superada por la recuperacion posterior. La matriz compara motor con motor; una Skill completa puede implementar responsabilidades adicionales mediante un adaptador.

| ID  | Funcionalidad       | Motor anterior                         | Core actual                               | Diferencia                                       | Impacto                             | Severidad | Recomendacion                                               | Estado                       |
| --- | ------------------- | -------------------------------------- | ----------------------------------------- | ------------------------------------------------ | ----------------------------------- | --------- | ----------------------------------------------------------- | ---------------------------- |
| C01 | Entrada/salida      | JSON CLI, shortlist/skipped/invalid    | API, ranked/pending/excluded/stats        | contratos distintos                              | adaptador                           | alta      | definir y probar adaptador                                  | Incompatibilidad de contrato |
| C02 | Habilidades         | menciones en titulo y descripcion      | etiquetas estructuradas exactas           | sin extraccion en Core                           | baja puntuacion si no se normaliza  | alta      | conservar extraccion con evidencia y revision de negaciones | Funcionalidad faltante       |
| C03 | Negaciones          | cuenta menciones negadas               | no interpreta prosa                       | ambos requieren revision                         | evidencia dudosa                    | alta      | revision humana y pruebas semanticas                        | Requiere decision funcional  |
| C04 | Scoring             | porcentaje entero                      | precision completa                        | redondeo                                         | diferencias en presentacion y orden | media     | definir precision de salida y desempate                     | Cambio intencional           |
| C05 | Elegibilidad        | unknown en shortlist etiquetado        | unknown en pending                        | separacion                                       | cambia salida                       | media     | preservar separacion explicita                              | Mejora verificable           |
| C06 | Remoto              | remoteOnly filtra modo                 | filtro modalidades configurable           | contrato distinto                                | requiere mapeo                      | media     | traducir opciones explicitamente                            | Incompatibilidad de contrato |
| C07 | Titulos/exclusiones | terminos completos en titulo           | includes en filtros                       | coincidencias parciales y ubicacion de exclusion | falsos positivos o negativos        | alta      | decidir semantica y probar bordes                           | Requiere decision funcional  |
| C08 | Historial           | URL o ID crudo                         | processedKeys de identidad                | formato y alcance distintos                      | omisiones                           | alta      | traducir historial con ambiguedad de proveedor              | Incompatibilidad de contrato |
| C09 | IDs                 | source+jobId opcional; URL obligatoria | proveedor e ID juntos; URL opcional       | requisitos diferentes                            | filas rechazadas                    | alta      | definir normalizacion y fuente                              | Incompatibilidad de contrato |
| C10 | URL                 | HTTPS; quita trk y trackingId          | HTTP/HTTPS; quita msclkid                 | reglas de seguridad y canonicalizacion distintas | duplicados distintos                | alta      | acordar HTTPS y tracking permitido                          | Requiere decision funcional  |
| C11 | Duplicados          | agrega identidad despues de filtros    | agrega antes de filtros                   | primera fila descartada puede bloquear otra      | perdida potencial de oferta         | alta      | caso de regresion y decision de precedencia                 | Requiere decision funcional  |
| C12 | Geografia           | etiqueta explicita                     | etiqueta explicita                        | remoto no implica elegibilidad                   | conservado                          | baja      | mantener validacion                                         | Compatible                   |
| C13 | Limites             | 500 trabajos y 1-50 resultados         | sin limite de trabajos; limite >=0        | validaciones distintas                           | recurso y salida                    | media     | definir limites de adaptador                                | Cambio intencional           |
| C14 | Errores             | CLI JSON y errores por fila            | excepciones de entrada y errores por fila | formato distinto                                 | manejo de errores                   | media     | traducir errores y probar JSON                              | Incompatibilidad de contrato |
| C15 | Texto               | NFD y elimina acentos                  | NFKC y minusculas                         | diacriticos distintos                            | matching diferente                  | media     | fijar contrato Unicode                                      | Requiere decision funcional  |
| C16 | Agente              | instrucciones y borradores             | motor offline                             | falta capa de agente                             | no cubre flujo completo             | alta      | implementar despues de decisiones de contrato               | Funcionalidad faltante       |
| C17 | Orden               | descendente estable                    | descendente estable                       | precision puede alterar empates                  | cambia orden                        | media     | pruebas de desempate tras redondeo                          | Requiere decision funcional  |
| C18 | Rendimiento         | maximo 500                             | admite 10000 medidos                      | procesos y resultados distintos                  | no comparacion directa de producto  | baja      | medir de nuevo con adaptador definitivo                     | Cambio intencional           |

Las 46 pruebas y sus entradas/resultados estan en DIFFERENTIAL_TEST_REPORT.md. En particular, las diferencias de remoteOnly, keywords, exclude y applied en los experimentos incluyen mapeo deliberadamente ausente en el adaptador de prueba; no se atribuyen automaticamente a ausencia del filtro en Core. No se declaran funcionalidades perdidas definitivamente ni regresiones confirmadas sin acordar requisitos de integracion.

## Fase 01.1.C

La carpeta historica esta presente y su integridad se verifica por hashes. Las reglas y limites del adaptador vigente se describen en ADAPTER_CONTRACT.md; las diferencias pendientes estan en COMPATIBILITY_DECISIONS.md. Las secciones anteriores son antecedentes y no representan el estado actual.
