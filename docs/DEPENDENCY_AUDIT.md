# Auditoria de dependencias

Dependencias directas de desarrollo instaladas: @eslint/js 9.39.5, eslint 9.39.5, globals 16.4.0, prettier 3.9.6, vitest 4.1.12 y @vitest/coverage-v8 4.1.12. No se declaran dependencias de produccion. `npm ls --all` ejecuto la inspeccion del arbol; incluye dependencias opcionales no instaladas para otras plataformas y herramientas opcionales.

El lockfile contiene 175 entradas de paquetes, incluidas variantes opcionales: 129 MIT, 14 Apache-2.0, 12 MPL-2.0, 8 ISC, 6 BSD-2-Clause, 5 BSD-3-Clause y 1 Python-2.0. No se encontraron licencias desconocidas en los metadatos declarados. Los conteos no prueban que todos los paquetes esten instalados o se distribuyan. MPL-2.0 y Python-2.0 requieren revision de obligaciones y alcance antes de distribuir artefactos; esta inspeccion no es una opinion legal.

`npm audit --offline` y `npm audit --omit=dev --offline` informaron cero vulnerabilidades segun la cache, sin garantia de actualidad. `npm outdated --offline` devolvio ENOTCACHED. Auditoria actualizada y versiones actuales: BLOCKED, por la restriccion previa de trabajar localmente sin acceso al registro. No se ejecuto audit fix.

## Actualizacion 01.1.B - registro oficial

Fecha local: 2026-12-14. Registro consultado: https://registry.npmjs.org/. Los intentos iniciales dentro del aislamiento fallaron con EACCES; el reintento autorizado fuera del aislamiento completo `npm audit`, `npm audit --json` y `npm audit --omit=dev`: 0 criticas, 0 altas, 0 moderadas y 0 bajas reportadas. El JSON contabiliza 175 dependencias dev, 29 opcionales y 1 prod en sus metadatos; package.json no declara dependencias runtime directas. Una auditoria es una consulta puntual, no garantiza ausencia de vulnerabilidades desconocidas.

`npm outdated`: versiones instaladas/queridas/ultimas respectivamente: @eslint/js 9.39.5/9.39.5/10.0.1; @vitest/coverage-v8 4.1.12/4.1.12/5.1.2; eslint 9.39.5/9.39.5/10.17.0; globals 16.4.0/16.4.0/17.15.0; prettier 3.9.6/3.10.3/3.10.3; vitest 4.1.12/4.1.12/5.1.2. No se aplicaron actualizaciones ni audit fix. Las seis directas prestan funciones de lint, formato o pruebas; globals y @eslint/js son usadas por configuracion. Revisar licencias y compatibilidad antes de distribuir o actualizar; existen dependencias opcionales no instaladas para otras plataformas. Node 24 ejecuta las suites existentes; no se verifico compatibilidad de las versiones mayores disponibles. No se modifico deliberadamente package-lock.json.

## Fase 01.1.C

El informe de auditoria online de la fase anterior es una instantanea historica del 2026-12-14, no se repitio la consulta durante esta fase offline. Los metadatos de licencia y limites de distribucion se revisan en SECURITY_REVIEW.md; no se actualizo ni modifico el lockfile.
