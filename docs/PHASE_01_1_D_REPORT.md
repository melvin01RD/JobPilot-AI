# Informe de fase 01.1.D

Linea base local: rama `feature/jobpilot-core-v0.1.0`, HEAD `3d1a06c9b6d8154903962ffad269e65abadf4f31`; habia cambios locales de 01.1.C que se preservaron y ampliaron. Node 24.21.0, npm 11.19.0. La validacion inicial ejecuto 239 pruebas con 100 % de cobertura. Los hashes de cuatro archivos historicos coincidieron al inicio y al final con los registrados en 01.1.B.

Se implementaron deteccion conservadora de conflictos de identidad, proteccion frente a puentes descartados, preservacion de mayusculas de IDs, controles de payload UTF-8, limites de campo, perfil sintetico y varios filtros. Las pruebas de regresion reprodujeron previamente dos colisiones, payload excesivo, perfil de 200 habilidades y hooks no enumerables. Los casos antiguos afectados por la regla intencional se actualizaron; el informe diferencial anterior conserva su resultado historico. No se modifico el motor historico.

Estado en esa fase: etapa A NO-GO; etapa B BLOCKED. Ver P0_RESOLUTION_MATRIX.md para los cinco bloqueos y COMPATIBILITY_DECISIONS.md para C01–C18. Las decisiones vigentes se consultan en PROJECT_STATUS.md. Los limites entonces estaban centralizados pero no eran configurables por llamada; el esquema JSON era descriptivo y no cubria ni validaba completamente todos los campos y errores por fila. Persistian huecos en pruebas de interacciones de grafo, historial, elegibilidad, perfil y filtros. No se presenta la fase como certificada.

## Reevaluacion de criterios originales

| ID    | Estado anterior | Estado actual | Evidencia o motivo                                                                        |
| ----- | --------------- | ------------- | ----------------------------------------------------------------------------------------- |
| AC-01 | PASSED          | PASSED        | COMPATIBILITY_DECISIONS.md contiene C01–C18, con pendientes explicitos                    |
| AC-02 | BLOCKED         | BLOCKED       | No se han cerrado todas las diferencias altas ni sus interacciones                        |
| AC-03 | BLOCKED         | BLOCKED       | Pruebas representativas pasan; falta demostrar todos los casos de puente y conflicto      |
| AC-04 | BLOCKED         | BLOCKED       | Perfil, esquema, limites configurables y traducciones requieren validacion completa       |
| AC-05 | PASSED          | PASSED        | API rankJobs preservada; cambios de identidad y claves documentados                       |
| AC-06 | PASSED          | PASSED        | Hashes historicos identicos                                                               |
| AC-07 | PASSED          | PASSED        | Suite historica ejecutada; expectativas de conflictos cambiadas intencionalmente          |
| AC-08 | PASSED          | PASSED        | Casos nuevos ejecutados, sin afirmar cobertura funcional exhaustiva                       |
| AC-09 | PASSED          | PASSED        | V8 incluye src productivo y cumple las cuatro metricas                                    |
| AC-10 | PASSED          | PASSED        | Dos validaciones completas consecutivas                                                   |
| AC-11 | PASSED          | PASSED        | Lint y formato ejecutados                                                                 |
| AC-12 | BLOCKED         | BLOCKED       | La ausencia de regresiones criticas no se ha demostrado para todos los grafos             |
| AC-13 | PASSED          | PASSED        | SECURITY_REVIEW.md y RESOURCE_LIMITS.md identifican riesgos; no equivale a revision legal |
| AC-14 | PASSED          | PASSED        | Benchmark alternado local con copia de linea base, 5 calentamientos y 30 muestras         |
| AC-15 | PASSED          | PASSED        | Pruebas de inmutabilidad existentes y procesamiento de datos sinteticos                   |
| AC-16 | PASSED          | PASSED        | Nucleo y pruebas locales sin credenciales o red; la consulta documental fue separada      |
| AC-17 | BLOCKED         | BLOCKED       | Documentacion y esquema aun requieren consolidacion y verificacion integral               |
| AC-18 | PASSED          | PASSED        | TRACEABILITY_MATRIX.md y PHASE_01_1_D_TESTS.md trazan pruebas ejecutadas                  |
| AC-19 | PASSED          | PASSED        | Prototipo local separado de integracion comercial no iniciada                             |
| AC-20 | PASSED          | PASSED        | Sin escrituras remotas; solo consulta publica oficial                                     |

Cumplimiento 01.1.D: 15 PASSED / 20 criterios originales = 75 %. Cinco BLOCKED, cero FAILED y cero NOT RUN en esta evaluacion. Este porcentaje no mide avance comercial. P0 resueltos: 0/4 = 0 %, porque los criterios obligatorios de cada P0 aun incluyen bloqueos. No implica que no existan avances parciales.

Version candidata recomendada: 0.2.0 por cambios observables de identidad y adaptador; package.json permanece en 0.1.0. No se ejecutaron commits, push, merge ni despliegues.

## Resultados locales

| Metrica                                   |        Linea base |       Ejecucion 1 |       Ejecucion 2 |
| ----------------------------------------- | ----------------: | ----------------: | ----------------: |
| Pruebas totales/aprobadas                 |           239/239 |           311/311 |           311/311 |
| Fallidas / omitidas                       |               0/0 |               0/0 |               0/0 |
| Statements / branches / functions / lines | 100/100/100/100 % | 100/100/100/100 % | 100/100/100/100 % |
| Criterios aprobados / bloqueados          |              15/5 |              15/5 |              15/5 |
| P0 resueltos / bloqueados                 |               0/4 |               0/4 |               0/4 |

La evaluacion de criterios no es una prueba automatizada y se mantiene por los pendientes de P0_RESOLUTION_MATRIX.md. Cobertura total no elimina dichos bloqueos. Lint, formato, demo, suites parciales y diff --check pasaron; Git mostro advertencias de acceso a configuracion global. Los benchmarks controlados y sus limitaciones constan en PERFORMANCE_REPORT.md. Requisitos oficiales y evaluacion acotada de paquete sin artefacto: AGENSI_REQUIREMENTS.md.
