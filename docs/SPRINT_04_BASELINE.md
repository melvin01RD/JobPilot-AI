# Sprint 04: línea base

- Rama: `feature/jobpilot-core-v0.1.0`; HEAD: `ac30e021436632f94b6eaacd7e5d8b3c8c0629bb`.
- `git status --short`: limpio antes de los cambios.
- Node 24.21.0; npm 11.19.0. Motor histórico `QA-Job-Shortlist/scripts/rank.cjs`, SHA-256: `ED00F5B50492B02DE1AE4DDBB94D063980F91A63AEDF358EE552806844E935C4`.
- Lint y formato aprobados. `npm test`: 341 pruebas aprobadas, ninguna fallida ni omitida. Cobertura: sentencias 100 %, ramas 98,75 %, funciones 100 %, líneas 100 %; Core ramas 97,11 %, adaptador ramas 98,94 %. La CLI no está incluida en la medición.
- Compatibilidad: 48 pruebas aprobadas; aceptación: 123 aprobadas. Demo y ejemplo de shortlist ejecutados correctamente. Estas ejecuciones se solapan con las 341 pruebas y no se suman.
- Los cinco criterios AC-02, AC-03, AC-04, AC-12 y AC-17 estaban bloqueados en la documentación previa. El esquema de entrada era parcial y no existían esquemas de salida y error.
