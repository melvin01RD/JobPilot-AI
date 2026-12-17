# Politica de resolucion de identidad 01.1.D

El Core valida filas antes de agruparlas. Una fila invalida o descartada por filtros no agrega enlaces de identidad a otras ofertas. Se utilizan proveedor normalizado y providerId recortado y sensible a mayusculas; las URLs canonicas eliminan tracking conocido y conservan parametros funcionales. Dos proveedores con igual ID no se unen por ese ID. Una URL compartida puede relacionar proveedores diferentes.

En un grupo, si un mismo proveedor e ID aparecen con URLs canonicas distintas, o un mismo proveedor y URL con IDs distintos, las filas no procesadas/no restringidas permanecen por separado en pending con IDENTITY_CONFLICT. El historial confirmado no se propaga a traves de ese grupo ambiguo; una fila directamente procesada se excluye. Una contradiccion de elegibilidad en una identidad compatible envia a revision la fila superviviente. Sin conflicto, la elegible prevalece sobre desconocida y los empates mantienen el orden original. Las estadisticas no cuentan filas pendientes por conflicto como duplicados descartados.

Remediación 01: nombres de empresa distintos después de normalización en un
mismo grupo también generan `IDENTITY_CONFLICT`. Se conservan las filas para
revisión, pues pueden corresponder a empresas distintas o a intermediarios; el
motor no decide cuál es correcto. El historial se aplica directamente, sin
propagarse por ese grupo. La normalización no resuelve alias empresariales.

Antecedente de remediación 02 (parcialmente superado por la sección de
consolidación posterior): el Core también envía a revisión las filas de un grupo con
títulos, ubicaciones o modalidades conocidas distintas tras normalización.
Un valor ausente o `unknown` no constituye una contradicción. El adaptador
proporciona una huella interna de los requisitos obligatorios identificados;
dos conjuntos no vacíos diferentes causan revisión. Este control es
conservador: conjuntos distintos podrían ser complementarios y la extracción
textual no es completa. No combina requisitos ni descripciones. Como los
filtros siguen precediendo al agrupamiento, un registro descartado puede
ocultar un conflicto. Tampoco se preservan aún en la salida los datos
complementarios de duplicados. No se declara consolidación completa.

Evidencia: tests/regression/phase-d-identity.test.js y tests/unit/phase-d-defensive.test.js. Las pruebas cubren puentes filtrados e invalidos, ciclos representativos y permutaciones pequenas; no constituyen prueba exhaustiva de todo grafo posible. Siguen pendientes la formalizacion de puentes ambiguos en todos los filtros y una validacion mas amplia de cadenas con historial/geografia antes del GO.

Cambio de contrato: anteriormente los IDs de proveedor se convertian a minusculas; ahora conservan mayusculas y ceros. `processedKeys` previamente persistidos con IDs normalizados pueden requerir migracion o revision; no hay migracion automatica implementada.

## Consolidación parcial de AC-03

`src/core/consolidation.js` combina campos ausentes de registros compatibles
después de la agrupación. El Core usa la vacante consolidada para matching; el
adaptador usa la evidencia consolidada para su puntuación. Para grupos se
añade procedencia con índices y origen de campos. La salida del adaptador añade
`sourceIndexes`, `mergedFields`, `fieldOrigins`, `conflictingFields`, y, cuando
existen, ubicación, fuente e identificador. Es una ampliación del contrato de
salida que AC-04 deberá reflejar.

No se concatenan descripciones: variantes distintas producen revisión. Las
diferencias de requisitos obligatorios identificados también producen revisión.
Un array de requisitos explícitamente vacío se distingue de uno omitido; si
otro registro declara requisitos obligatorios, el grupo queda pendiente. La
consolidación no contempla todos los campos arbitrarios de entrada.

El Core combina las habilidades complementarias de registros compatibles,
con etiquetas comparadas por normalización y los índices contribuyentes en
`fieldOrigins.skills`. La unión no resuelve contradicciones semánticas; la
evidencia de regresión está en `tests/regression/sprint-04-consolidation.test.js`.

Para `remoteOnly`, una modalidad conocida descartada participa en la detección
de conflictos y no se muestra como recomendación. Otros filtros aún se
aplican antes de la agrupación, tanto en el adaptador como en el Core. Por
ejemplo, filtrar ubicación Madrid descarta una variante Tokyo de la misma
identidad antes de detectar el conflicto. AC-03 permanece BLOCKED; esta
limitación no se corrige con la cobertura de código.
