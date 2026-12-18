# Limites de recursos 01.1.D

Fuente de configuracion actual: src/adapters/qa-job-shortlist/limits.js. Son decisiones de producto, no limites oficiales de Agensi. El segundo argumento confiable de `adaptShortlist(input, configuracion)` permite reducir las constantes por llamada. Cada valor debe ser un entero positivo que no supere su valor predeterminado; claves desconocidas y accesores se rechazan con `INVALID_CONFIGURATION`. La configuracion se copia y congela para la llamada, y nunca se obtiene del payload de vacantes. Si se reduce `results`, el limite predeterminado se ajusta a ese maximo.

| Recurso                         |                              Limite |
| ------------------------------- | ----------------------------------: |
| Entrada JSON serializada, UTF-8 |                     5.242.880 bytes |
| Vacantes                        |                                 500 |
| Resultados por categoria        |                                1–50 |
| Descripcion                     |              20.000 unidades UTF-16 |
| Titulo                          |                 300 unidades UTF-16 |
| URL                             |               4.096 unidades UTF-16 |
| Habilidades confirmadas         |                                 200 |
| Terminos de filtro / requisitos | 50, 160 unidades UTF-16 por termino |
| Historial y processedKeys       |            10.000 entradas cada uno |
| Profundidad                     |                          20 niveles |
| Evidencia por vacante           |         100.000 bytes UTF-8 de JSON |
| Salida serializada              |               5.242.880 bytes UTF-8 |

Las unidades de longitud de cadenas siguen String.length; un emoji normalmente cuenta como dos unidades. El payload se mide en UTF-8 tras inspeccion de tipos, ciclos y accesores, con descarte temprano por tamano acumulado. Las respuestas excesivas y la evidencia excesiva retornan errores, sin truncamiento silencioso. Se acepta `undefined` en algunas propiedades JS para compatibilidad previa; el contrato seguro es JSON parseado. La CLI local experimental limita la lectura de bytes antes de JSON.parse; no existe aun CLI comercial certificada. Los limites del Core para lotes son independientes.
