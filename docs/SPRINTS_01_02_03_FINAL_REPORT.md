# Informe de avance: Sprints 01–03

Fecha: 2026-12-16. Rama `feature/jobpilot-core-v0.1.0`; commit de
referencia `c799287`. Este informe registra trabajo parcial, no una
certificación de los tres sprints. La versión permanece en 0.1.0.

| Sprint | Objetivo | Estado  | Criterios cumplidos                 | Bloqueos                                                         | Decisión |
| ------ | -------- | ------- | ----------------------------------- | ---------------------------------------------------------------- | -------- |
| 01     | Core     | Parcial | Línea base reproducida              | Matriz histórica, identidad, esquemas y trazabilidad incompletos | NO-GO    |
| 02     | Adapter  | Parcial | CLI local y ejemplo sintético       | Contratos y pruebas integrales pendientes                        | NO-GO    |
| 03     | Skill    | Parcial | Instrucciones fuente experimentales | Paquete, instalación aislada y validación pendientes             | NO-GO    |

| Métrica                                 | Línea base     | Sprint 01          | Sprint 02      | Sprint 03          |
| --------------------------------------- | -------------- | ------------------ | -------------- | ------------------ |
| Pruebas ejecutadas / aprobadas          | 317 / 317      | No medida separada | 320 / 320      | No medida separada |
| Fallidas / omitidas                     | 0 / 0          | No medida separada | 0 / 0          | No medida separada |
| Líneas / ramas / funciones / sentencias | 100 % cada una | No medida separada | 100 % cada una | No medida separada |

La cobertura configurada incluye `src/**/*.js`; no mide la CLI en `scripts`.
Las tres pruebas nuevas ejecutan la CLI como proceso real. La arquitectura
sigue usando el adaptador y el motor existentes. No se modificó el motor
histórico. La CLI lee un archivo local limitado a 5 MiB y emite JSON o Markdown;
los errores se dirigen a stderr. Los datos del ejemplo son sintéticos.

| Componente               | Implementado        | Verificado               | Evidencia                                 | Pendientes                                      |
| ------------------------ | ------------------- | ------------------------ | ----------------------------------------- | ----------------------------------------------- |
| Core, matching, identity | Existente           | Parcial                  | Suite existente                           | Criterios AC-02 y AC-03                         |
| Adapter                  | Existente           | Parcial                  | Suite y CLI                               | Contratos completos                             |
| JSON Schemas             | Parcial             | No conformidad integral  | Esquema descriptivo v1                    | Entrada, salida y errores                       |
| CLI                      | Experimental        | Windows, JSON y Markdown | `tests/integration/shortlist-cli.test.js` | Mayor cobertura y documentación                 |
| Agent Skill              | Fuente experimental | No validada con agente   | `skills/jobpilot-shortlist/SKILL.md`      | Paquete autónomo y pruebas                      |
| ZIP                      | No                  | No                       | Ninguna                                   | Construcción reproducible e instalación aislada |
| Codex                    | No validado         | No                       | Ejecutable localizado                     | Descubrimiento y ejecución real                 |
| Claude Code / Cursor     | No validado         | No                       | No localizados en PATH                    | Pruebas reales                                  |

| ID  | Riesgo                                       | Severidad | Probabilidad | Mitigación                                      | Estado  |
| --- | -------------------------------------------- | --------- | ------------ | ----------------------------------------------- | ------- |
| R1  | Esquema no representa el contrato completo   | High      | Alta         | Completar y probar conformidad                  | Abierto |
| R2  | Interacciones de identidad no certificadas   | High      | Desconocida  | Permutaciones y revisión del contrato           | Abierto |
| R3  | Skill no es instalable independientemente    | High      | Cierta       | Empaquetar y probar en aislamiento              | Abierto |
| R4  | Auditoría de dependencias sin datos actuales | Medium    | Desconocida  | Auditoría con datos vigentes cuando sea posible | Abierto |

No se midió rendimiento nuevo ni se verificaron licencias transitivas. La
auditoría `npm audit --offline` informó cero hallazgos en sus datos locales,
lo que no constituye una auditoría actualizada. No se ejecutó GitHub Actions
remotamente. No se generó ZIP ni se verificó un agente real. La validación
automática de la estructura de la Skill no se ejecutó: `python` no estaba en
PATH. No se han borrado archivos. No se realizó commit, publicación ni acción
externa. Continúan pendientes las matrices, casos, pruebas y documentación
detallados en el plan original; no se afirma su ejecución.

Los siguientes trabajos previstos son proveedores autorizados (Sprint 04),
validación comercial y pagos (Sprint 05), y distribución comercial (Sprint 06).
La preparación comercial sigue en NO-GO.
