# Remediación 02 — avance parcial

Fecha: 2026-12-16. Rama `feature/jobpilot-core-v0.1.0`; HEAD `c799287`.
Los cambios locales anteriores se conservaron. Node 24.21.0 y npm 11.19.0.
No se alteró el motor histórico ni se empaquetó la Skill.

| Criterio | Antes   | Después | Evidencia                                          | Riesgo residual                                                                       |
| -------- | ------- | ------- | -------------------------------------------------- | ------------------------------------------------------------------------------------- |
| AC-02    | BLOCKED | BLOCKED | `CORE_COMPATIBILITY_MATRIX.md`                     | C16 tiene decisión de alcance; C01 no tiene conformidad contractual integral.         |
| AC-03    | BLOCKED | BLOCKED | `tests/regression/consolidation-conflicts.test.js` | No se consolidan campos complementarios ni se detectan conflictos en filas filtradas. |
| AC-04    | BLOCKED | BLOCKED | `src/contracts/shortlist-input-v1.schema.json`     | Esquema preliminar; faltan salida, errores y pruebas de conformidad.                  |

C16 se clasificó por responsabilidad y S03-C16-01 a 03 quedaron en el
roadmap como trabajo no verificado. C01 continúa bloqueado. Los demás estados
de diferencias históricas se conservan en la matriz anterior.

Se corrigieron falsos resultados positivos para registros con identidad común
y títulos, modalidades o ubicaciones conocidas distintas: antes las tres
pruebas fallaron; después conservan ambas filas pendientes. También se
reprodujo la pérdida de requisitos distintos; el adaptador pasa una huella
interna de requisitos obligatorios y los conjuntos diferentes se envían a
revisión. La huella no se devuelve al usuario. No detecta diferencias cuando
uno de los registros no tiene requisitos identificados; tampoco fusiona los
datos. Los criterios MERGE solo se han probado parcialmente; no se declaran
aprobados en conjunto. Los escenarios históricos y el conflicto por empresas
se conservan en la suite.

La línea base pasó 328 pruebas y tuvo 100 % de cobertura configurada en las
cuatro métricas. Se evaluó Ajv 6.15.0 ya instalado como dependencia transitiva
de ESLint: es MIT y compatible con Draft 7, pero no con el Draft 2020-12 del
esquema existente. No está declarado como dependencia directa del proyecto. Se
intentó registrar la dependencia en modo exclusivamente local con
`npm.cmd install --package-lock-only --offline --ignore-scripts --save-dev --save-exact ajv@6.15.0 --cache .npm`;
falló con `ENOTCACHED` porque el caché local carecía de los metadatos. No se
alteraron `package.json` ni el lockfile con ese intento. Esto no demuestra que
un validador mantenido adecuado sea imposible de incorporar; queda pendiente
resolverlo dentro de las restricciones del entorno y completar los contratos.

La suite de compatibilidad pasó 48 pruebas y las dos suites específicas de
identidad pasaron 14. Dos ejecuciones consecutivas de `npm.cmd run validate`
sobre el mismo código terminaron con código 0: 334 pruebas aprobadas, cero
fallidas u omitidas, en 21 archivos. Duraciones de Vitest: 2,89 y 2,23 s.
Cobertura en ambas: 509/509 sentencias, 516/516 ramas, 89/89 funciones y
442/442 líneas (100 %). Lint y formato también pasaron. Después solo se añadió
este registro documental. La demo y los tres comandos solicitados de la CLI
terminaron con código 0. No existen pruebas de conformidad de esquemas nuevas.

Se recomienda completar primero la consolidación y conformidad de esquemas,
luego ejecutar AC-12 sobre el código final y cerrar AC-17 al reconciliar
contratos, ejemplos y documentación. Los informes históricos no se modificaron.
