# Auditoria de la Skill historica - fase 01.1.B

La carpeta reaparecio en la raiz; no fue reconstruida ni modificada. No existe en el historial rastreado de Git, por lo que estos hashes identifican la copia evaluada pero no prueban su procedencia ni identidad con una version anterior. Existe ademas LinkedIn-Job-Bot-Agensi.patch, que se leyo como documento y no se aplico.

| Archivo                       | Bytes | SHA-256                                                          |
| ----------------------------- | ----: | ---------------------------------------------------------------- |
| SKILL.md                      |  3940 | 031ac0aa3b02b2dda3f7c9e05f454e5c7719a4fc5b443d79c599f67b1b32136e |
| scripts/rank.cjs              |  4341 | ed00f5b50492b02de1ae4ddbb94d063980f91a63aedf358ee552806844e935c4 |
| examples/jobs.json            |   938 | 17810a7bdbc9d0a244f70791fb66c25def9665a2480ac578fcc6d6a18b110e4e |
| LinkedIn-Job-Bot-Agensi.patch | 16876 | 021a6d624dfb40a56e55a6a83e92789a7b77ab7c4880c34cd74d84298ff3c92a |

Los cuatro archivos no estan vacios; JSON y frontmatter YAML se analizaron correctamente con JSON.parse y js-yaml; node --check fue satisfactorio. El ejemplo contiene 5 vacantes sinteticas. La revision del contenido no encontro credenciales evidentes; no equivale a un escaneo exhaustivo. El motor usa solo node:fs y lee stdin o un archivo indicado; no ejecuta red, escrituras ni herramientas comerciales. La Skill describe una busqueda Agensi opcional con aprobacion y coste, que no se ejecuto. El patch trata cambios para otro proyecto y no se ejecuto.

Comando observado: `node QA-Job-Shortlist/scripts/rank.cjs QA-Job-Shortlist/examples/jobs.json`; codigo 0. Salida: Cacao Demo, 100 %, menciones playwright/typescript/api; cuatro descartes: location-restricted, duplicate, applied y excluded-title; cero invalidos y omitidos. El ejemplo es sintetico.

Contrato: JSON con keywords obligatorias, skills, exclude, remoteOnly, applied, limit y jobs; salida shortlist/skipped/invalid/omitted. Limites: 500 empleos, 50 terminos por lista, 10000 aplicaciones y salida 1-50. Exige HTTPS, titulo, empresa y URL; valida modo y elegibilidad. Normaliza NFD eliminando diacriticos y compara terminos completos en titulo/descripcion con regex escapada. Usa ids por fuente o URL canonica, reconoce historial por URL o ID, rechaza restricciones y filtra remotos/titulos. Redondea el porcentaje a entero, deja null sin skills y ordena estable. La elegibilidad desconocida queda en shortlist con etiqueta: SKILL.md pide separarla posteriormente. Los errores de fila se capturan; JSON invalido termina con codigo 1. Node 24 funciono; Skill requiere Node 22+.
