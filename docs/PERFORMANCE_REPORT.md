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
