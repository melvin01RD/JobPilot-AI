# Informe de pruebas diferenciales - fase 01.1.B

Se ejecutaron 46 escenarios. El adaptador conserva description para el motor anterior y copia unicamente structuredSkills explicitas al Core; no extrae terminos de la descripcion. No traduce remoteOnly, keywords, exclude ni applied a opciones del Core: los resultados correspondientes muestran tambien el trabajo pendiente del adaptador, no prueban que el Core carezca de filtros equivalentes. La misma fuente sintetica se transforma de forma explicita; los resultados esperados se fijan por cada motor y no fuerzan igualdad.

Datos base y adaptador completos: tests/regression/differential.test.js. Cada fila siguiente contiene [ID, cambios a la vacante base, opciones, resultado historico esperado, resultado Core esperado]. row contiene scores/skipped/invalid y core contiene scores/pending/excluded/invalid. Los arrays vacios son significativos. Las aserciones verifican ambos resultados y una repeticion determinista.

## DIFF-01 - complete

- Objetivo: comprobar complete.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['01 complete', [{}], {}, row([100]), core([100])];
```

## DIFF-02 - partial

- Objetivo: comprobar partial.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '02 partial',
  [{ description: 'Java', structuredSkills: ['Java'] }],
  {},
  row([50]),
  core([50]),
];
```

## DIFF-03 - no match

- Objetivo: comprobar no match.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '03 no match',
  [{ description: 'Ruby', structuredSkills: ['Ruby'] }],
  {},
  row([0]),
  core([0]),
];
```

## DIFF-04 - repeated skills

- Objetivo: comprobar repeated skills.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '04 repeated skills',
  [{}],
  { skills: ['Java', 'java', 'SQL'] },
  row([100]),
  core([100]),
];
```

## DIFF-05 - no skills

- Objetivo: comprobar no skills.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['05 no skills', [{}], { skills: [] }, row([null]), core([null])];
```

## DIFF-06 - case folding

- Objetivo: comprobar case folding.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '06 case folding',
  [{ description: 'JAVA sql', structuredSkills: ['JAVA', 'sql'] }],
  {},
  row([100]),
  core([100]),
];
```

## DIFF-07 - C++

- Objetivo: comprobar C++.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '07 C++',
  [{ description: 'C++', structuredSkills: ['C++'] }],
  { skills: ['C++'] },
  row([100]),
  core([100]),
];
```

## DIFF-08 - C#

- Objetivo: comprobar C#.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '08 C#',
  [{ description: 'C#', structuredSkills: ['C#'] }],
  { skills: ['C#'] },
  row([100]),
  core([100]),
];
```

## DIFF-09 - NET

- Objetivo: comprobar NET.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '09 NET',
  [{ description: '.NET', structuredSkills: ['.NET'] }],
  { skills: ['.NET'] },
  row([100]),
  core([100]),
];
```

## DIFF-10 - JavaScript

- Objetivo: comprobar JavaScript.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '10 JavaScript',
  [{ description: 'JavaScript', structuredSkills: ['JavaScript'] }],
  { skills: ['JavaScript'] },
  row([100]),
  core([100]),
];
```

## DIFF-11 - Java boundary

- Objetivo: comprobar Java boundary.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '11 Java boundary',
  [{ description: 'JavaScript', structuredSkills: ['JavaScript'] }],
  { skills: ['Java'] },
  row([0]),
  core([0]),
];
```

## DIFF-12 - description only

- Objetivo: comprobar description only.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '12 description only',
  [{ description: 'Java SQL', structuredSkills: [] }],
  {},
  row([100]),
  core([0]),
];
```

## DIFF-13 - negation

- Objetivo: comprobar negation.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '13 negation',
  [{ description: 'No Java required', structuredSkills: [] }],
  { skills: ['Java'] },
  row([100]),
  core([0]),
];
```

## DIFF-14 - optional

- Objetivo: comprobar optional.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '14 optional',
  [{ description: 'SQL is optional', structuredSkills: [] }],
  { skills: ['SQL'] },
  row([100]),
  core([0]),
];
```

## DIFF-15 - remote

- Objetivo: comprobar remote.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '15 remote',
  [{ mode: 'remote' }],
  { remoteOnly: true },
  row([100]),
  core([100]),
];
```

## DIFF-16 - hybrid

- Objetivo: comprobar hybrid.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '16 hybrid',
  [{ mode: 'hybrid' }],
  { remoteOnly: true },
  row([], ['remote-unconfirmed']),
  core([100]),
];
```

## DIFF-17 - onsite

- Objetivo: comprobar onsite.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '17 onsite',
  [{ mode: 'onsite' }],
  { remoteOnly: true },
  row([], ['remote-unconfirmed']),
  core([100]),
];
```

## DIFF-18 - worldwide unknown

- Objetivo: comprobar worldwide unknown.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '18 worldwide unknown',
  [{ location: 'Worldwide', eligibility: 'unknown' }],
  {},
  row([100]),
  core([], [100]),
];
```

## DIFF-19 - LATAM eligible

- Objetivo: comprobar LATAM eligible.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['19 LATAM eligible', [{ location: 'LATAM' }], {}, row([100]), core([100])];
```

## DIFF-20 - US restriction

- Objetivo: comprobar US restriction.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '20 US restriction',
  [{ location: 'US only', eligibility: 'restricted' }],
  {},
  row([], ['location-restricted']),
  core([], [], [['geographic restriction']]),
];
```

## DIFF-21 - DR unknown

- Objetivo: comprobar DR unknown.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '21 DR unknown',
  [{ location: 'Dominican Republic', eligibility: 'unknown' }],
  {},
  row([100]),
  core([], [100]),
];
```

## DIFF-22 - unknown location

- Objetivo: comprobar unknown location.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '22 unknown location',
  [{ location: undefined, eligibility: 'unknown' }],
  {},
  row([100]),
  core([], [100]),
];
```

## DIFF-23 - missing eligibility

- Objetivo: comprobar missing eligibility.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '23 missing eligibility',
  [{ eligibility: undefined }],
  {},
  row([100]),
  core([], [100]),
];
```

## DIFF-24 - duplicate ID

- Objetivo: comprobar duplicate ID.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '24 duplicate ID',
  [{}, { url: 'https://example.org/b' }],
  {},
  row([100], ['duplicate']),
  core([100], [], [['duplicate']]),
];
```

## DIFF-25 - duplicate URL

- Objetivo: comprobar duplicate URL.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '25 duplicate URL',
  [{}, { jobId: '2' }],
  {},
  row([100], ['duplicate']),
  core([100], [], [['duplicate']]),
];
```

## DIFF-26 - URL tracking

- Objetivo: comprobar URL tracking.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '26 URL tracking',
  [
    { url: 'https://example.org/a?utm_source=x' },
    { jobId: '2', url: 'https://example.org/a?gclid=y' },
  ],
  {},
  row([100], ['duplicate']),
  core([100], [], [['duplicate']]),
];
```

## DIFF-27 - different sources

- Objetivo: comprobar different sources.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '27 different sources',
  [{}, { source: 'other', url: 'https://example.org/b' }],
  {},
  row([100, 100]),
  core([100, 100]),
];
```

## DIFF-28 - applied ID

- Objetivo: comprobar applied ID.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['28 applied ID', [{}], { applied: ['1'] }, row([], ['applied']), core([100])];
```

## DIFF-29 - no ID

- Objetivo: comprobar no ID.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '29 no ID',
  [{ jobId: undefined }],
  {},
  row([100]),
  core([], [], [['provider and providerId required together']], 1),
];
```

## DIFF-30 - missing title

- Objetivo: comprobar missing title.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '30 missing title',
  [{ title: undefined }],
  {},
  row([], [], 1),
  core([], [], [['job.title required']], 1),
];
```

## DIFF-31 - null skills

- Objetivo: comprobar null skills.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '31 null skills',
  [{}],
  { skills: null },
  row([null]),
  { error: 'candidate.skills invalid' },
];
```

## DIFF-32 - empty jobs

- Objetivo: comprobar empty jobs.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['32 empty jobs', [], {}, row([]), core([])];
```

## DIFF-33 - wrong mode

- Objetivo: comprobar wrong mode.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['33 wrong mode', [{ mode: 'space' }], {}, row([], [], 1), core([100])];
```

## DIFF-34 - invalid URL

- Objetivo: comprobar invalid URL.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '34 invalid URL',
  [{ url: 'not-a-url' }],
  {},
  row([], [], 1),
  core([], [], [['job.url invalid']], 1),
];
```

## DIFF-35 - partially invalid

- Objetivo: comprobar partially invalid.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '35 partially invalid',
  [{}, { jobId: '2', url: 'bad' }],
  {},
  row([100], [], 1),
  core([100], [], [['job.url invalid']], 1),
];
```

## DIFF-36 - zero limit

- Objetivo: comprobar zero limit.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['36 zero limit', [{}], { limit: 0 }, { error: 'Invalid limit' }, core([])];
```

## DIFF-37 - limit 51

- Objetivo: comprobar limit 51.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
['37 limit 51', [{}], { limit: 51 }, { error: 'Invalid limit' }, core([100])];
```

## DIFF-38 - tie

- Objetivo: comprobar tie.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '38 tie',
  [{}, { jobId: '2', url: 'https://example.org/b' }],
  {},
  row([100, 100]),
  core([100, 100]),
];
```

## DIFF-39 - title mismatch

- Objetivo: comprobar title mismatch.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '39 title mismatch',
  [{ title: 'Sales' }],
  {},
  row([], ['no-title-match']),
  core([100]),
];
```

## DIFF-40 - excluded title

- Objetivo: comprobar excluded title.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '40 excluded title',
  [{ title: 'QA Lead' }],
  { exclude: ['Lead'] },
  row([], ['excluded-title']),
  core([100]),
];
```

## DIFF-41 - score precision

- Objetivo: comprobar score precision.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '41 score precision',
  [{ description: 'Java', structuredSkills: ['Java'] }],
  { skills: ['Java', 'SQL', 'Ruby'] },
  row([33]),
  core([(1 / 3) * 100]),
];
```

## DIFF-42 - HTTP URL

- Objetivo: comprobar HTTP URL.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '42 HTTP URL',
  [{ url: 'http://example.org/a' }],
  {},
  row([], [], 1),
  core([100]),
];
```

## DIFF-43 - missing structured skills

- Objetivo: comprobar missing structured skills.
- Estado de ejecucion: PASSED; evidencia: npm run test:regression -- --reporter=json.
- Diferencia y severidad: comparar los dos resultados fijados a continuacion; las diferencias de contrato requieren decision funcional, no se clasifican automaticamente como defecto.

```js
[
  '43 missing structured skills',
  [{ structuredSkills: undefined }],
  {},
  row([100]),
  core([], [], [['job.skills invalid']], 1),
];
```

## DIFF-44 - JSON invalido

Estado: PASSED. Entrada `{invalid`: CLI historico codigo 1 y error `Check input file and JSON`; JSON.parse del Core rechaza con SyntaxError antes de llamar rankJobs. Evidencia: tests/regression/differential-limits.test.js. Diferencia: contrato CLI frente a API; severidad pendiente de integracion.

## DIFF-45 - limite de 501 registros

Estado: PASSED. El historico rechaza con `Invalid jobs`; Core recibe y clasifica 501 registros. Evidencia: tests/regression/differential-limits.test.js. Diferencia: limite documentado; requiere decision de adaptador.

## DIFF-46 - Primera fila descartada con identificador repetido

Estado: PASSED. Dos filas con el mismo identificador por proveedor: la primera tiene titulo Sales y la segunda QA. El historico descarta la primera por titulo y conserva la segunda; el Core marca la primera como identidad vista antes de filtrar y descarta la segunda como duplicado. Evidencia: tests/regression/differential-limits.test.js. Impacto alto potencial por perdida de vacante; requiere decision funcional sobre precedencia, sin alterar reglas en esta auditoria.
