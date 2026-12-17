# Decisiones de compatibilidad C01–C18

| ID  | Decision actual                                                               | Estado    | Evidencia o pendiente                                                                 |
| --- | ----------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------- |
| C01 | Adaptador local version 1 y API Core conservada                               | Parcial   | Contrato de perfil y filtros adicionales aun incompleto                               |
| C02 | Catalogo explicito y evidencia textual                                        | Parcial   | Frases fuera del catalogo requieren revision                                          |
| C03 | Negacion/opcionalidad conservadoras                                           | Parcial   | Lenguaje complejo y referencias entre clausulas no interpretadas                      |
| C04 | Precision interna y redondeo de presentacion                                  | Resuelto  | TC-JP-C-025                                                                           |
| C05 | Tres estados de elegibilidad                                                  | Resuelto  | TC-JP-C-012/013                                                                       |
| C06 | remoteOnly requiere remote                                                    | Resuelto  | pruebas de modalidad                                                                  |
| C07 | Terminos completos en titulo del adaptador                                    | Parcial   | Exclusiones de descripcion y filtros explicitos adicionales pendientes                |
| C08 | URL y source+ID; ID sin fuente avisa                                          | Bloqueado | Historial confirmado propagado por identidades agrupadas; revisar puentes descartados |
| C09 | ID numerico o texto con ceros y case preservados en adaptador                 | Bloqueado | Identidades contradictorias de misma URL aun requieren politica completa              |
| C10 | HTTPS en adaptador; HTTP previo conservado en Core                            | Resuelto  | URLs prohibidas y tracking probados                                                   |
| C11 | Filtros antes de reservar; elegible prevalece; conflicto geografico pendiente | Parcial   | Grafo ambiguo y puentes descartados pendientes                                        |
| C12 | No inferir permisos territoriales                                             | Resuelto  | casos geograficos                                                                     |
| C13 | 500 ofertas, 1–50 resultados; Core sin limite por lote                        | Parcial   | Falta limite de bytes del payload                                                     |
| C14 | Errores con codigo, campo e indice                                            | Parcial   | Hay entradas JSON arbitrarias que necesitan endurecimiento adicional                  |
| C15 | NFKC en comparacion, sin eliminar acentos                                     | Parcial   | Equivalencia opcional sin acentos por definir                                         |
| C16 | Interfaz local y evidencia; sin agente comercial                              | Parcial   | Perfil estructurado y textos ES/EN pendientes                                         |
| C17 | Score sin redondear y orden estable                                           | Resuelto  | TC-JP-C-024/025                                                                       |
| C18 | Benchmark local con p95                                                       | Parcial   | Investigar degradacion y volver a medir en condiciones controladas                    |

El estado parcial o bloqueado no representa certificacion. Los resultados de la fase anterior se conservan en SKILL_COMPATIBILITY.md; DIFF-46 se actualizo por el cambio intencional de la regla y su resultado original permanece en DIFFERENTIAL_TEST_REPORT.md.

## Reevaluacion 01.1.D

| ID  | Estado                                     | Decision o pendiente                                                                                            |
| --- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| C01 | Funcionalidad pendiente                    | Perfil/esquema y traduccion integral requieren validacion                                                       |
| C02 | Cambio intencional verificado parcialmente | Catalogo y evidencia determinista; no interpreta todo lenguaje natural                                          |
| C03 | Funcionalidad pendiente                    | Negaciones complejas y ambiguedades requieren revision humana                                                   |
| C04 | Compatible                                 | Score interno completo y redondeo de presentacion                                                               |
| C05 | Corregido                                  | Elegibilidad explicita y conflicto enviado a pending en casos probados                                          |
| C06 | Cambio intencional verificado              | remoteOnly y modalidades explicitas                                                                             |
| C07 | Funcionalidad pendiente                    | Titulo, palabras clave y exclusion por titulo; falta semantica completa de exclusion de descripcion             |
| C08 | Bloqueado                                  | Historia ambigua e interacciones de grafo requieren mas pruebas                                                 |
| C09 | Corregido parcialmente                     | IDs sensibles a mayusculas y conflictos detectados; claves antiguas requieren migracion                         |
| C10 | Compatible                                 | HTTPS comercial, tracking y parametros funcionales                                                              |
| C11 | Bloqueado                                  | Puentes descartados y conflictos cubiertos de forma representativa; cadenas complejas pendientes                |
| C12 | Compatible                                 | Sin inferencia automatica de permiso territorial                                                                |
| C13 | Funcionalidad pendiente                    | Limites centrales implementados, no configurables por solicitud ni aplicados a lectura cruda de CLI inexistente |
| C14 | Funcionalidad pendiente                    | Errores estructurados; esquema y todas las rutas de entrada necesitan revision                                  |
| C15 | Cambio intencional verificado              | Texto NFKC sin eliminar acentos; IDs conservan mayusculas                                                       |
| C16 | Fuera del alcance original                 | Contrato parcial, ninguna integracion de agente real                                                            |
| C17 | Compatible                                 | Orden sin redondeo y desempate estable                                                                          |
| C18 | Funcionalidad pendiente                    | Benchmark controlado ejecutado; investigar 17,2 % en adaptador 100 y repetir                                    |
