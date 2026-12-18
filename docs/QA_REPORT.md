# Informe de QA - Fase 01.1

Linea base: Node 24.21.0, npm 11.19.0; demo con 22 vacantes; 8 pruebas aprobadas. Cobertura inicial: 96,09 % sentencias, 89,28 % ramas, 96 % funciones y 96,29 % lineas. La suite anterior se conservo intacta.

Se agregaron 50 pruebas trazables TC-JP-001 a TC-JP-050 y 11 pruebas de aritmetica y ramas. Resultado observado en ejecucion con reporte JSON y cobertura: 69 aprobadas, 0 fallidas, 0 pendientes; los 50 casos individuales pasaron. Los escenarios Worldwide y LATAM verifican el contrato actual de elegibilidad explicita, no una inferencia geografica. Ver TEST_CASES.md para aserciones y evidencia individual.

| Archivo       | Sentencias |   Ramas | Funciones |  Lineas |
| ------------- | ---------: | ------: | --------: | ------: |
| index.js      |      100 % |   100 % |     100 % |   100 % |
| filters.js    |      100 % |   100 % |     100 % |   100 % |
| identity.js   |      100 % |   100 % |     100 % |   100 % |
| matching.js   |      100 % |   100 % |     100 % |   100 % |
| normalizer.js |      100 % |   100 % |     100 % |   100 % |
| ranking.js    |      100 % |   100 % |     100 % |   100 % |
| validators.js |    94,73 % |    95 % |     100 % | 92,85 % |
| Total         |    98,43 % | 98,21 % |     100 % | 98,14 % |

Las ramas antes no ejecutadas incluyeron opciones nulas y miembros invalidos, y comparaciones con puntuaciones null en el ordenamiento. Los objetivos por modulo se alcanzan en esta ejecucion. No se excluyeron archivos para elevar cobertura. No se alteraron reglas de negocio.

La certificacion completa seguia pendiente: no se podia comparar la Skill anterior porque sus archivos no estaban disponibles; la auditoria actualizada del registro estaba bloqueada por la restriccion de trabajo local. Ver DEPENDENCY_AUDIT.md, PERFORMANCE_REPORT.md y SKILL_COMPATIBILITY.md. La CI de GitHub no se ejecuto remotamente.

## Actualizacion 01.1.B

La copia historica reaparecio y fue inspeccionada y ejecutada; ver HISTORICAL_SKILL_AUDIT.md. Se ejecutaron 46 comparaciones y se observaron diferencias importantes de contrato y de precedencia de duplicados documentadas en SKILL_COMPATIBILITY.md. Resultado actual: 116 pruebas aprobadas en dos ejecuciones completas, cobertura 100 % en las cuatro metricas de cada archivo, y demo sin cambios funcionales. La auditoria actualizada del registro oficial encontro cero vulnerabilidades conocidas. La fase sigue sin certificacion definitiva hasta resolver las decisiones funcionales de severidad alta antes de integrar.

## Resultados finales de la fase 01.1.C

Dos ejecuciones consecutivas de `npm run validate` sobre el mismo codigo: 11 archivos y 239 pruebas aprobadas cada una; 0 fallidas y 0 omitidas. Cobertura V8 en ambas: 100 % sentencias (343/343), ramas (310/310), funciones (66/66) y lineas (295/295), incluyendo el adaptador. Linea base: 116 pruebas y 100 % para las cuatro metricas. Se agregaron 123 pruebas netas; los 50 TC-JP anteriores y 46 comparaciones historicas se ejecutaron. DIFF-46 cambio su expectativa por la correccion documentada. Reporte estructurado local: `.npm/phase-c-final.json`; el directorio de cache esta ignorado y el archivo no forma parte del repositorio.

Suites: unit 41, integracion 4, regresion 110, aceptacion 84; compatibilidad especifica 48. Lint, formato, demo y `git diff --check` pasaron. Los hashes de los cuatro archivos historicos coinciden con el inicio de la fase. No se ejecuto GitHub Actions remoto. Las decisiones de certificacion se mantienen NO-GO por los bloqueos funcionales documentados, no por cobertura.

## Validacion final 01.1.D

Dos ejecuciones consecutivas de `npm run validate`: 15 archivos y 311 pruebas aprobadas en cada una; 0 fallidas y 0 omitidas. Cobertura V8 global y por archivo: 100 % sentencias (467/467), ramas (471/471), funciones (77/77) y lineas (407/407). Respecto a la linea base de 239, son 72 pruebas netas adicionales. Se ejecutaron por separado unitarias (61), integracion (4), regresion (126), aceptacion (120), compatibilidad (48) y demo. Los casos nuevos y su evidencia estan en PHASE_01_1_D_TESTS.md. No se ejecutaron pruebas comerciales o de agentes reales.

## Trazabilidad historica de regresion

En las primeras comparaciones se corrigieron dos expectativas: el motor
historico devuelve `null` para habilidades nulas y la precision IEEE-754 depende
del orden de operaciones; no se modificaron los motores. DIFF-46 cambio en
01.1.C para conservar la segunda fila. En 01.1.D cambiaron DIFF-24, DIFF-25,
DIFF-26 y casos de tracking y puentes para enviar identidades contradictorias
a revision; se mantuvieron pruebas de duplicados compatibles. Los resultados
anteriores se conservan en DIFFERENTIAL_TEST_REPORT.md, los 50 casos originales
en TEST_CASES.md y las pruebas de mapeo del adaptador en
`tests/integration/adapter-compatibility.test.js`.
