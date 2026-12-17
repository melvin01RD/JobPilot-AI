# Línea base del Sprint 01

Fecha: 2026-12-16. Rama `feature/jobpilot-core-v0.1.0`, HEAD `c799287`.
El árbol de trabajo estaba limpio. Node 24.21.0; npm 11.19.0. PowerShell
bloqueó `npm.ps1` por la política de ejecución; se utilizó `npm.cmd`.

`npm.cmd run validate` terminó con código 0: lint y formato aprobados,
18 archivos de pruebas, 317 pruebas aprobadas, ninguna fallida u omitida;
sentencias 491/491, ramas 504/504, funciones 82/82 y líneas 427/427
(100 % en cada métrica). Duración Vitest: 2,06 s. `npm.cmd run demo`
terminó con código 0. `npm.cmd ls --all` terminó con código 0 y señaló
dependencias opcionales no instaladas. No se reinstalaron dependencias ya
presentes; `npm ci` no se ejecutó en esta línea base.

Las dependencias directas son de desarrollo: ESLint, Prettier, Vitest y
cobertura V8. El producto no declara dependencias de producción. El informe
histórico `PHASE_01_1_D_1_CERTIFICATION.md` mantiene cinco criterios bloqueados:
compatibilidad, identidad, esquemas, regresión integral y trazabilidad.
El esquema de entrada es descriptivo y no existe esquema de salida completo.
La auditoría sin conexión no demuestra el estado actual de vulnerabilidades.
