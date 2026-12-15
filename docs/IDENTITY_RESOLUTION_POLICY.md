# Politica de resolucion de identidad 01.1.D

El Core valida filas antes de agruparlas. Una fila invalida o descartada por filtros no agrega enlaces de identidad a otras ofertas. Se utilizan proveedor normalizado y providerId recortado y sensible a mayusculas; las URLs canonicas eliminan tracking conocido y conservan parametros funcionales. Dos proveedores con igual ID no se unen por ese ID. Una URL compartida puede relacionar proveedores diferentes.

En un grupo, si un mismo proveedor e ID aparecen con URLs canonicas distintas, o un mismo proveedor y URL con IDs distintos, las filas no procesadas/no restringidas permanecen por separado en pending con IDENTITY_CONFLICT. El historial confirmado no se propaga a traves de ese grupo ambiguo; una fila directamente procesada se excluye. Una contradiccion de elegibilidad en una identidad compatible envia a revision la fila superviviente. Sin conflicto, la elegible prevalece sobre desconocida y los empates mantienen el orden original. Las estadisticas no cuentan filas pendientes por conflicto como duplicados descartados.

Evidencia: tests/regression/phase-d-identity.test.js y tests/unit/phase-d-defensive.test.js. Las pruebas cubren puentes filtrados e invalidos, ciclos representativos y permutaciones pequenas; no constituyen prueba exhaustiva de todo grafo posible. Siguen pendientes la formalizacion de puentes ambiguos en todos los filtros y una validacion mas amplia de cadenas con historial/geografia antes del GO.

Cambio de contrato: anteriormente los IDs de proveedor se convertian a minusculas; ahora conservan mayusculas y ceros. `processedKeys` previamente persistidos con IDs normalizados pueden requerir migracion o revision; no hay migracion automatica implementada.
