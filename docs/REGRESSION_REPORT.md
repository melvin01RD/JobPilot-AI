# Informe de regresion

Se conservaron las ocho pruebas originales. Se agregaron 50 casos trazables y 11 verificaciones adicionales de calculo, frases y ramas defensivas. La evidencia individual se encuentra en TEST_CASES.md. El matching usa solo etiquetas del array skills; las descripciones, incluso "No Java experience required", "Python is optional" y "Experience with JavaScript, not Java", no se interpretan para extraer o negar habilidades. Esto evita ejecucion de instrucciones, pero tampoco detecta habilidades en prosa ni entiende negaciones u opcionalidad.

El resultado es un porcentaje textual sin redondeo interno, no es un modelo de IA ni probabilidad de contratacion. La elegibilidad geografica es un dato explicito: Worldwide y LATAM sin confirmacion permanecen pendientes; US only se rechaza cuando se aporta restricted. La interpretacion automatica de ubicaciones sigue pendiente de requisitos.

No se modificaron reglas del nucleo. La comparacion de regresion contra la Skill anterior esta bloqueada por ausencia de sus archivos; no se puede afirmar ausencia de regresiones entre implementaciones.

## Actualizacion 01.1.B

Las ocho pruebas originales, los 50 casos TC-JP y las once pruebas adicionales se conservaron. Se agregaron 46 comparaciones y una prueba de validadores: 116 pruebas aprobadas en dos ejecuciones consecutivas, cero fallidas o pendientes. Cobertura V8: 100 % de sentencias, ramas, funciones y lineas para cada archivo. El reporte anterior refleja la linea base, no el resultado actual. En las primeras pruebas diferenciales se corrigieron dos expectativas de prueba: null skills historico produce null y la precision IEEE-754 depende del orden de operaciones; no se modificaron los motores. Las diferencias funcionales y su severidad requieren decision de producto; ver SKILL_COMPATIBILITY.md y DIFFERENTIAL_TEST_REPORT.md.

## Fase 01.1.C

El caso DIFF-46 se actualizo para reflejar la correccion autorizada: la segunda fila ahora se conserva. La observacion original permanece en DIFFERENTIAL_TEST_REPORT.md. Las demas comparaciones historicas se conservaron; tests/integration/adapter-compatibility.test.js prueba dos mapeos reales adicionales. Las limitaciones aun abiertas constan en COMPATIBILITY_DECISIONS.md.

## Fase 01.1.D

DIFF-24, DIFF-25, DIFF-26 y casos de tracking/puente se actualizaron porque registros contradictorios de un mismo proveedor pasan a pending en vez de fusionarse. La evidencia anterior permanece en DIFFERENTIAL_TEST_REPORT.md. Se mantuvieron pruebas equivalentes para duplicados no contradictorios; no se altero el motor historico.
