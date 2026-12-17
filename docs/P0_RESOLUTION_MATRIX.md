# Matriz inicial y actual de P0

| Criterio anterior | Bloqueo identificado en 01.1.C                 | Impacto                           | Trabajo ejecutado                                        | Evidencia y estado                                                                       |
| ----------------- | ---------------------------------------------- | --------------------------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| AC-02             | Diferencias altas C01–C18 pendientes           | Integracion insegura              | Politica de identidad, limites, filtros y perfil parcial | BLOCKED: decisiones de compatibilidad y contrato definitivo pendientes                   |
| AC-03             | Identidad contradictoria, duplicados y puentes | Perdida o fusion de ofertas       | Conflictos a pending; filas filtradas no enlazan         | BLOCKED: falta validacion exhaustiva de cadenas, historia y geografia                    |
| AC-04             | Contrato y adaptacion incompletos              | Mapeos o resultados incorrectos   | Perfil y filtros parciales, limites globales             | BLOCKED: esquema no se aplica como validador completo; campos y configuracion pendientes |
| AC-12             | Posibles regresiones criticas                  | Salida incorrecta silenciosa      | Pruebas de conflictos, getters, limites y 46 historicas  | BLOCKED: no se ha demostrado ausencia de todas las regresiones criticas                  |
| AC-17             | Documentacion y contratos divergentes          | Consumidor usa reglas equivocadas | Documentos de fase, identidad, limites y filtros         | BLOCKED: consolidar contrato y evidencia despues de cerrar AC-02/03/04/12                |

P0-01 y P0-02: BLOCKED. P0-03: BLOCKED por gate tecnico. P0-04: fuentes oficiales verificadas pero cumplimiento de producto BLOCKED por ausencia de paquete y prueba real. No se dan por resueltos los P0.
