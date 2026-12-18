# Requisitos oficiales de Agensi

Consulta publica de solo lectura: 2026-12-15. Fuentes: [Package your skill](https://www.agensi.io/docs/packaging), [Submit on the website](https://www.agensi.io/docs/submit-on-the-website), [What you can sell](https://www.agensi.io/docs/what-you-can-sell), [Security](https://www.agensi.io/security) y [Terms](https://www.agensi.io/terms). No se envio codigo, se inicio sesion, ni se contacto a nadie.

| ID    | Requisito o guia                                                                                                   | Naturaleza                                                                  | Fuente                |
| ----- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | --------------------- |
| AG-01 | Una skill individual contiene un SKILL.md; dos o mas se tratan como pack                                           | Clasificacion de formato                                                    | Packaging             |
| AG-02 | SKILL.md debe tener frontmatter y name; description se recomienda para cada skill                                  | Obligatorio / recomendado                                                   | Packaging             |
| AG-03 | ZIP web hasta 50 MB y 1000 archivos                                                                                | Limite                                                                      | Packaging             |
| AG-04 | Carga desde agente: hasta 100 archivos, 5 MB y solo texto                                                          | Limite                                                                      | Packaging             |
| AG-05 | No incluir node_modules ni entornos de dependencias                                                                | Restriccion                                                                 | Packaging             |
| AG-06 | Cada script se ejecuta individualmente desde un archivo temporal y no puede depender de otros archivos del paquete | Restriccion de ejecucion                                                    | Packaging             |
| AG-07 | Mantener logica de cada script por debajo de 20 KB                                                                 | Recomendacion, no un tope garantizado                                       | Packaging             |
| AG-08 | El formulario lee summary, version, tags, keywords y use_cases del frontmatter                                     | Metadata que se puede usar; no se ha demostrado que todos sean obligatorios | Packaging             |
| AG-09 | Nombre de listado unico, hasta 60 caracteres, y ZIP obligatorio                                                    | Requisito de envio web                                                      | Submit on the website |
| AG-10 | Una skill no puede depender de un servidor, aplicacion o cuenta propia del creador                                 | Restriccion de producto                                                     | What you can sell     |
| AG-11 | La publicacion esta sujeta a revisiones y escaneo; las skills de pago requieren configuracion de cobro             | Condicion de publicacion                                                    | Security; Terms       |
| AG-12 | El nombre no debe duplicar otro y el paquete no debe ser identico al de otro creador                               | Restriccion; no se verifico disponibilidad ni originalidad completa         | Packaging             |

Las fuentes pueden cambiar. La documentacion no acredita que una implementacion local sea aceptada, que Node.js 24 este disponible en el runtime final, o que el nombre propuesto este disponible. El producto comercial no se implemento ni se envio porque el gate tecnico de etapa A aun no tiene GO.

## Estado de evidencia local

La evaluacion siguiente corresponde a la revision de fuentes del 2026-12-15.
Los requisitos identificados no equivalen a cumplimiento comprobado; no se ha
certificado ningun paquete comercial final.

| ID    | Estado  | Accion pendiente                                                    |
| ----- | ------- | ------------------------------------------------------------------- |
| AG-01 | BLOCKED | Crear y revisar el paquete de una skill despues del gate tecnico.   |
| AG-02 | BLOCKED | Crear y validar el SKILL.md comercial.                              |
| AG-03 | NOT RUN | Construir y medir el ZIP con lista de archivos permitidos.          |
| AG-04 | NOT RUN | Evaluar el canal de entrega y su limite.                            |
| AG-05 | NOT RUN | Inspeccionar el contenido del paquete final.                        |
| AG-06 | BLOCKED | Generar y probar un script autocontenido en aislamiento.            |
| AG-07 | NOT RUN | Medir la logica del script; el tamaño es una recomendacion.         |
| AG-08 | NOT RUN | Validar los metadatos elegidos.                                     |
| AG-09 | NOT RUN | Verificar unicidad mediante el proceso permitido por la plataforma. |
| AG-10 | NOT RUN | Verificar el artefacto y su documentacion.                          |
| AG-11 | BLOCKED | Completar revisiones reales y requisitos de cobro.                  |
| AG-12 | NOT RUN | Revisar originalidad y disponibilidad del nombre.                   |

El indicador historico selecciono AG-01, AG-02, AG-03, AG-05, AG-06,
AG-09 y AG-10: ninguno de los siete se verifico y satisfizo, por falta de un
artefacto final; estaban BLOCKED o NOT RUN, no declarados fallidos. AG-04
depende del canal. Ese subconjunto no representa un porcentaje general de
preparacion comercial ni un denominador exhaustivo de obligaciones.
