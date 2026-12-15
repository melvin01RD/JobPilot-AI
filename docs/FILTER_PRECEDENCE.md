# Precedencia de filtros 01.1.D

El adaptador valida primero forma, limites y opciones; las exclusiones de titulo prevalecen sobre inclusiones. Los grupos `titles`, `keywords`, `locations` y `modalities` se combinan con AND; sus alternativas son OR. `remoteOnly` requiere remote y una lista explicita de modalidades incompatible devuelve CONFLICTING_FILTERS; false no anula modalidades. La ubicacion se compara como texto NFKC, recortado y sin distinguir mayusculas; no infiere elegibilidad ni permisos. Eligibility unknown permanece pendiente; restricted se excluye.

El historial por URL canonica o source+ID se traduce a processedKeys; un ID sin fuente genera AMBIGUOUS_HISTORY. El historial se propaga solo por grupos de identidad que no contienen conflictos detectados. Las filas filtradas no crean puentes. En el Core, deduplicacion y elegibilidad siguen al filtrado; el adaptador reordena por score sin redondear y luego limita.

Pendiente: validar todas las combinaciones de filtros y geografia contradictoria, formalizar el esquema de perfil y la semantica de eligibility aplicada junto con historial y puentes; no declarar compatibilidad integral aun.
