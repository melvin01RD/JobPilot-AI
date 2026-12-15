# Informe de rendimiento

Ejecucion local con Node 24.21.0 en Windows, cinco repeticiones por tamano; datos sinteticos. Reproducir con `node scripts/benchmark.js`. El contrato no limita la cantidad de vacantes. Los tiempos de etapas son mediciones separadas, no componentes aditivos del total. No se han establecido umbrales de aceptacion.

| Vacantes | Total ms minimo / mediana / maximo | Normalizacion mediana ms | Deduplicacion mediana ms | Matching mediana ms | Ordenamiento mediana ms | Delta heap bytes minimo / mediana / maximo |
| -------: | ---------------------------------: | -----------------------: | -----------------------: | ------------------: | ----------------------: | -----------------------------------------: |
|      100 |              0.735 / 0.882 / 2.060 |                    0.049 |                    0.086 |               0.254 |                   0.037 |                  -582960 / 193608 / 549792 |
|     1000 |              6.407 / 7.194 / 8.026 |                    0.473 |                    0.726 |               1.660 |                   0.124 |               -4089504 / 1286072 / 6511000 |
|     5000 |           30.757 / 32.875 / 38.027 |                    1.933 |                    4.111 |               6.833 |                   1.093 |             -15864552 / 9587344 / 20906432 |
|    10000 |           65.441 / 69.918 / 74.956 |                    3.179 |                    7.623 |              10.313 |                   2.200 |           -32917984 / -18613472 / 39743176 |

La consistencia de indices y estadisticas se verifico en cada repeticion. El delta heap mide antes y despues de todas las etapas; puede ser negativo por el recolector y no es memoria pico ni consumo exclusivo de rankJobs. Los resultados dependen del equipo y de la carga.

## Comparacion 01.1.B

Dos calentamientos y cinco mediciones por volumen con `node scripts/benchmark-differential.js`. Se prepararon datos y estructuras de ambos motores fuera de la medicion de proceso; no se incluye inicializacion de Node ni carga de modulos. El coste de preparacion indicado incluye crear y adaptar ambos juegos; es una sola observacion. Los motores procesan contratos distintos y el Core clona salidas, por lo que la diferencia no es una medida de rendimiento funcional equivalente. Limite de salida 50 en ambos; todos los registros son elegibles y tienen habilidades equivalentes.

|     N | Historico min / mediana / max / media ms | Core min / mediana / max / media ms | Diferencia medianas Core | Preparacion ms | Delta heap mediano historico / Core bytes |
| ----: | ---------------------------------------: | ----------------------------------: | -----------------------: | -------------: | ----------------------------------------: |
|    10 |            0.106 / 0.129 / 0.151 / 0.127 |       0.168 / 0.204 / 0.613 / 0.279 |                  +58.7 % |          0.063 |                             41360 / 76616 |
|    50 |            0.329 / 0.453 / 0.801 / 0.521 |       0.494 / 0.657 / 0.755 / 0.635 |                  +45.2 % |          0.025 |                           180928 / 352360 |
|   100 |            0.478 / 0.584 / 0.834 / 0.611 |       0.817 / 0.927 / 1.096 / 0.958 |                  +58.9 % |          0.024 |                           348264 / 691312 |
|   500 |            2.402 / 2.916 / 3.418 / 2.912 |       4.435 / 4.794 / 5.418 / 4.861 |                  +64.4 % |          0.114 |                         1720232 / -367664 |
|  1000 |                             Invalid jobs |      8.086 / 8.365 / 10.291 / 8.884 |            no comparable |          0.189 |                            n/a / -1454200 |
|  5000 |                             Invalid jobs |   37.284 / 44.638 / 57.811 / 46.568 |            no comparable |          0.584 |                              n/a / -41496 |
| 10000 |                             Invalid jobs |   71.019 / 71.716 / 77.145 / 73.001 |            no comparable |          1.353 |                            n/a / -6528888 |

Las salidas fueron consistentes dentro de cada motor y tamano. Los deltas de heap son observaciones antes/despues con GC no controlado, no memoria pico ni asignacion neta atribuible; los valores negativos son posibles. El historico se probo y rechazo por encima de 500; no se altero su limite.

## Fase 01.1.C - medicion local

Node 24.21.0, Windows, 3 calentamientos y 10 iteraciones por tamano, datos sinteticos. El p95 con diez muestras es la mayor observacion; delta heap es memoria observada antes/despues, no pico, y GC puede dar valores negativos. La salida fue determinista en cada grupo. Resultado Core sin limite y adaptador con limite predeterminado 10.

| Motor     | Vacantes | Mediana ms |  p95 ms | Delta heap mediano bytes |      Resultados |
| --------- | -------: | ---------: | ------: | -----------------------: | --------------: |
| Core      |       10 |      0.570 |   1.738 |                    78016 |              10 |
| Core      |      100 |      1.910 |   6.893 |                   717976 |             100 |
| Core      |      500 |     12.806 |  17.591 |                   294952 |             500 |
| Core      |     1000 |     22.712 |  28.778 |                   -49144 |            1000 |
| Core      |     5000 |    144.221 | 166.607 |                  6461136 |            5000 |
| Core      |    10000 |    204.724 | 249.606 |                 14018936 |           10000 |
| Adaptador |       10 |      2.903 |   4.172 |                   433416 |              10 |
| Adaptador |      100 |     19.372 |  22.521 |                  4151472 |              10 |
| Adaptador |      500 |     86.125 | 117.918 |                 16781832 |              10 |
| Adaptador |      501 |      0.008 |   0.015 |                     1208 | 0; INVALID_JOBS |

El benchmark anterior de 01.1.B con `scripts/benchmark.js` reporto medianas 0.882/7.194/32.875/69.918 ms para 100/1000/5000/10000; el mismo script durante esta fase reporto 3.734/24.401/96.392/202.629 ms. Las ejecuciones no fueron controladas simultaneamente y vario la carga del equipo: son una senal de posible degradacion, no una atribucion causal concluyente. Investigar el coste de agrupar identidades y repetir pruebas controladas antes de fijar objetivos.

## Fase 01.1.D - comparacion controlada

Node 24.21.0 en el mismo equipo y proceso; snapshot de src en `.npm/phase-d-baseline` creado antes de los cambios. Datos y orden identicos, cinco calentamientos, 30 mediciones alternadas, sin red. Los resultados completos de tiempo y memoria se conservan en `.npm/phase-d-benchmark-final.jsonl` (cache ignorada). El script requiere esa copia local y no es reproducible en un clon limpio sin restaurar la linea base. La memoria es delta de heap, no pico; el GC puede producir valores negativos.

| Motor         |  Tamano | Antes mediana ms | Despues min / mediana / p95 / max ms | Variacion mediana | Delta heap mediano despues bytes | Resultados |
| ------------- | ------: | ---------------: | -----------------------------------: | ----------------: | -------------------------------: | ---------: |
| core          |      10 |            0.256 |        0.151 / 0.259 / 0.727 / 1.364 |             1.2 % |                            73792 |         10 |
| core          |     100 |            2.267 |        1.547 / 2.306 / 5.540 / 7.447 |             1.7 % |                           685172 |        100 |
| core          |     500 |           12.481 |   6.616 / 10.767 / 158.232 / 240.890 |           -13.7 % |                          2962104 |        500 |
| core          |    1000 |           18.788 |     6.093 / 18.230 / 50.378 / 68.816 |            -3.0 % |                          5357648 |       1000 |
| core          |    5000 |           93.505 |  50.006 / 91.068 / 166.607 / 208.276 |            -2.6 % |                           951100 |       5000 |
| core          |   10000 |          113.042 | 90.238 / 110.975 / 123.843 / 129.696 |            -1.8 % |                           924196 |      10000 |
| adapter       |      10 |            1.201 |        0.770 / 1.348 / 1.866 / 4.815 |            12.3 % |                           461940 |         10 |
| adapter       |     100 |           10.171 |     7.629 / 11.915 / 14.037 / 15.171 |            17.2 % |                          3722524 |         10 |
| adapter       |     500 |           53.674 |    40.186 / 56.187 / 64.888 / 65.106 |             4.7 % |                         17241900 |         10 |
| adapter       |     501 |            0.002 |        0.000 / 0.001 / 0.002 / 0.003 |           -25.0 % |                              848 |          0 |
| payload-bytes | 5242000 |            0.017 |    10.462 / 13.361 / 25.694 / 32.468 |         76911.2 % |                          5250824 |          0 |
| payload-bytes | 5243000 |            0.028 |        2.045 / 2.279 / 2.819 / 3.086 |          7981.0 % |                             4768 |          0 |

La comprobacion de 501 vacantes se rechaza tempranamente. Para payloads grandes el porcentaje no compara funciones equivalentes: la version inicial no inspeccionaba bytes; la nueva los valida. En 100 vacantes del adaptador la mediana subio 17,2 %, sobre la senal de investigacion del 15 %. Una medicion separada de `inspectPayload` en 100 vacantes dio mediana 0,667 ms y p95 1,528 ms (30 muestras); contribuye tiempo, pero no demuestra causalidad completa. Repetir bajo carga controlada y estudiar coste de inspeccion/serializacion antes de fijar un umbral contractual.

## Fase 01.1.D.1 — repeticion intermedia

Con el mismo script y snapshot local, cinco calentamientos y 30 muestras alternadas dieron para 100 vacantes una mediana de 7,280 ms antes y 7,477 ms despues (+2,7 %), con p95 de 12,216 y 12,277 ms. Esta ejecucion precedio a la ultima validacion de perfil y no prueba el rendimiento final; una muestra no establece causalidad ni un umbral contractual. Los controles de seguridad permanecen activos.
