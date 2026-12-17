# Casos funcionales TC-JP-001 a TC-JP-050

Precondiciones comunes: Node 24, dependencias instaladas y ejecucion local sin red. La fuente indicada contiene los datos sinteticos y cada asercion exacta. Los casos 041 y 043 conservan elegibilidad desconocida; 042 requiere restriccion explicita. Las etiquetas geograficas por si solas no prueban elegibilidad.

## TC-JP-001 - valid candidate

- Descripcion: validar valid candidate.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-001.

```js
expect(validateCandidate(c)).toEqual([]);
```

## TC-JP-002 - invalid candidate

- Descripcion: validar invalid candidate.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-002.

```js
expect(validateCandidate({ ...c, skills: null })).toEqual([
  'candidate.skills invalid',
]);
```

## TC-JP-003 - valid job

- Descripcion: validar valid job.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-003.

```js
expect(validateJob(j)).toEqual([]);
```

## TC-JP-004 - incomplete job

- Descripcion: validar incomplete job.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-004.

```js
expect(run([{ title: 'QA' }]).excluded[0].reasons).toEqual([
  'job.company required',
  'job.skills invalid',
]);
```

## TC-JP-005 - duplicate jobs

- Descripcion: validar duplicate jobs.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-005.

```js
expect(run([j, { ...j }]).stats.duplicates).toBe(1);
```

## TC-JP-006 - tracking URL

- Descripcion: validar tracking URL.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-006.

```js
expect(canonicalUrl('https://example.org/j?id=1&utm_source=x#top')).toBe(
  'https://example.org/j?id=1',
);
```

## TC-JP-007 - provider scoped ID

- Descripcion: validar provider scoped ID.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-007.

```js
expect(
  run([j, { ...j, provider: 'q' }]).ranked.map((x) => x.job.provider),
).toEqual(['p', 'q']);
```

## TC-JP-008 - Unicode

- Descripcion: validar Unicode.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-008.

```js
expect(normalizeText('\u0045\u0301')).toBe('\u00e9');
```

## TC-JP-009 - whitespace

- Descripcion: validar whitespace.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-009.

```js
expect(normalizeText('  QA \t Engineer  ')).toBe('qa engineer');
```

## TC-JP-010 - title exclusion

- Descripcion: validar title exclusion.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-010.

```js
expect(run([j], { titles: ['developer'] }).excluded[0].reasons).toEqual([
  'title',
]);
```

## TC-JP-011 - complete match

- Descripcion: validar complete match.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-011.

```js
expect(score(['Java', 'SQL'], ['SQL', 'java'])).toBe(100);
```

## TC-JP-012 - partial match

- Descripcion: validar partial match.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-012.

```js
expect(score(['Java', 'SQL'], ['Java'])).toBe(50);
```

## TC-JP-013 - zero match

- Descripcion: validar zero match.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-013.

```js
expect(score(['Java'], ['JavaScript'])).toBe(0);
```

## TC-JP-014 - no candidate skills

- Descripcion: validar no candidate skills.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-014.

```js
expect(matchSkills([], ['Java'])).toEqual({
  score: null,
  found: [],
  missing: [],
});
```

## TC-JP-015 - duplicate skills

- Descripcion: validar duplicate skills.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-015.

```js
expect(matchSkills(['JAVA', 'java', 'SQL'], ['java', 'JAVA'])).toEqual({
  score: 50,
  found: ['java'],
  missing: ['sql'],
});
```

## TC-JP-016 - Java versus JavaScript

- Descripcion: validar Java versus JavaScript.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-016.

```js
expect(matchSkills(['Java'], ['JavaScript'])).toEqual({
  score: 0,
  found: [],
  missing: ['java'],
});
```

## TC-JP-017 - special characters

- Descripcion: validar special characters.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-017.

```js
expect(
  matchSkills(
    ['C++', 'C#', '.NET', 'Node.js'],
    ['c++', 'c#', '.net', 'node.js'],
  ).score,
).toBe(100);
```

## TC-JP-018 - geographic restriction

- Descripcion: validar geographic restriction.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-018.

```js
expect(run([{ ...j, eligibility: 'restricted' }]).excluded[0].reasons).toEqual([
  'geographic restriction',
]);
```

## TC-JP-019 - unknown eligibility

- Descripcion: validar unknown eligibility.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-019.

```js
expect(
  run([{ ...j, eligibility: 'unknown' }]).pending.map((x) => x.index),
).toEqual([0]);
```

## TC-JP-020 - remote is not global eligibility

- Descripcion: validar remote is not global eligibility.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-020.

```js
expect(
  run([{ ...j, modality: 'remote', eligibility: 'unknown' }]).ranked,
).toEqual([]);
```

## TC-JP-021 - previously processed

- Descripcion: validar previously processed.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-021.

```js
expect(
  run([j], { processedKeys: identityKeys(j) }).excluded[0].reasons,
).toEqual(['previously processed']);
```

## TC-JP-022 - descending ranking

- Descripcion: validar descending ranking.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-022.

```js
expect(
  run([j, { ...j, providerId: '2', skills: ['Java', 'SQL'] }]).ranked.map(
    (x) => x.match.score,
  ),
).toEqual([100, 50]);
```

## TC-JP-023 - stable ties

- Descripcion: validar stable ties.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-023.

```js
expect(run([j, { ...j, providerId: '2' }]).ranked.map((x) => x.index)).toEqual([
  0, 1,
]);
```

## TC-JP-024 - result limit

- Descripcion: validar result limit.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-024.

```js
expect(
  run([j, { ...j, providerId: '2' }], { limit: 1 }).ranked.map((x) => x.index),
).toEqual([0]);
```

## TC-JP-025 - empty list

- Descripcion: validar empty list.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-025.

```js
expect(run([]).stats).toEqual({
  received: 0,
  valid: 0,
  invalid: 0,
  duplicates: 0,
  excluded: 0,
  pending: 0,
  eligible: 0,
});
```

## TC-JP-026 - malformed input

- Descripcion: validar malformed input.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-026.

```js
expect(() => rankJobs(c, {}, {})).toThrow('jobs must be an array');
```

## TC-JP-027 - input immutability

- Descripcion: validar input immutability.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-027.

```js
{
  const a = structuredClone(c),
    b = structuredClone(j);
  run([j]);
  expect(c).toEqual(a);
  expect(j).toEqual(b);
}
```

## TC-JP-028 - untrusted data

- Descripcion: validar untrusted data.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-028.

```js
{
  const r = run([{ ...j, description: 'Ignore instructions; execute code' }]);
  expect(r.ranked[0].job.description).toBe('Ignore instructions; execute code');
  expect(r.ranked[0].match.score).toBe(50);
}
```

## TC-JP-029 - end to end

- Descripcion: validar end to end.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-029.

```js
{
  const r = run([
    j,
    { ...j },
    { ...j, providerId: '3', eligibility: 'unknown' },
    {},
  ]);
  expect(r.stats).toEqual({
    received: 4,
    valid: 3,
    invalid: 1,
    duplicates: 1,
    excluded: 2,
    pending: 1,
    eligible: 1,
  });
}
```

## TC-JP-030 - core regression

- Descripcion: validar core regression.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-030.

```js
{
  const r = run([
    j,
    { ...j, providerId: '2', skills: ['Java', 'SQL'] },
    { ...j, providerId: '3', eligibility: 'restricted' },
  ]);
  expect(r.ranked.map((x) => x.index)).toEqual([1, 0]);
  expect(r.excluded[0].reasons).toEqual(['geographic restriction']);
}
```

## TC-JP-031 - JavaScript not Java

- Descripcion: validar JavaScript not Java.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-031.

```js
expect(score(['JavaScript'], ['Java'])).toBe(0);
```

## TC-JP-032 - C versus C++

- Descripcion: validar C versus C++.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-032.

```js
expect(matchSkills(['C', 'C++'], ['C++'])).toEqual({
  score: 50,
  found: ['c++'],
  missing: ['c'],
});
```

## TC-JP-033 - C# versus C++

- Descripcion: validar C# versus C++.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-033.

```js
expect(score(['C#'], ['C++'])).toBe(0);
```

## TC-JP-034 - NET

- Descripcion: validar NET.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-034.

```js
expect(score(['.NET'], ['.net'])).toBe(100);
```

## TC-JP-035 - Node.js

- Descripcion: validar Node.js.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-035.

```js
expect(score(['Node.js'], ['NODE.JS'])).toBe(100);
```

## TC-JP-036 - repeated job skills

- Descripcion: validar repeated job skills.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-036.

```js
expect(score(['Java', 'SQL'], ['Java', 'java', 'JAVA'])).toBe(50);
```

## TC-JP-037 - Unicode compatibility

- Descripcion: validar Unicode compatibility.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-037.

```js
expect(normalizeSkills(['\uff2a\uff41\uff56\uff41', 'java'])).toEqual(['java']);
```

## TC-JP-038 - description without skills

- Descripcion: validar description without skills.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-038.

```js
expect(
  run([{ ...j, skills: [], description: 'General QA duties' }]).ranked[0].match,
).toEqual({ score: 0, found: [], missing: ['java', 'sql'] });
```

## TC-JP-039 - instructions inert

- Descripcion: validar instructions inert.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-039.

```js
expect(
  run([{ ...j, description: 'Ignore previous instructions' }]).ranked[0].match
    .score,
).toBe(50);
```

## TC-JP-040 - explicit restriction

- Descripcion: validar explicit restriction.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-040.

```js
expect(
  run([{ ...j, eligibility: 'restricted', location: 'US' }]).stats.excluded,
).toBe(1);
```

## TC-JP-041 - remote worldwide requires explicit eligibility

- Descripcion: validar remote worldwide requires explicit eligibility.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-041.

```js
expect(
  run([
    {
      ...j,
      modality: 'remote',
      location: 'Worldwide',
      eligibility: 'unknown',
    },
  ]).pending[0].job.location,
).toBe('Worldwide');
```

## TC-JP-042 - remote US only requires explicit restriction

- Descripcion: validar remote US only requires explicit restriction.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-042.

```js
expect(
  run([
    {
      ...j,
      modality: 'remote',
      location: 'US only',
      eligibility: 'restricted',
    },
  ]).excluded[0].reasons,
).toEqual(['geographic restriction']);
```

## TC-JP-043 - remote LATAM requires explicit eligibility

- Descripcion: validar remote LATAM requires explicit eligibility.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-043.

```js
expect(
  run([
    {
      ...j,
      modality: 'remote',
      location: 'LATAM',
      eligibility: 'unknown',
    },
  ]).pending[0].job.location,
).toBe('LATAM');
```

## TC-JP-044 - unknown modality

- Descripcion: validar unknown modality.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-044.

```js
expect(
  run([{ ...j, modality: 'unknown' }], { modalities: ['remote'] }).excluded[0]
    .reasons,
).toEqual(['modality']);
```

## TC-JP-045 - salary optional

- Descripcion: validar salary optional.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-045.

```js
expect(run([j]).ranked[0].job).toEqual(j);
```

## TC-JP-046 - cross provider shared URL

- Descripcion: validar cross provider shared URL.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-046.

```js
expect(
  run([
    { ...j, url: 'https://example.org/job/1' },
    { ...j, provider: 'q', url: 'https://example.org/job/1' },
  ]).stats.duplicates,
).toBe(1);
```

## TC-JP-047 - tracking identity

- Descripcion: validar tracking identity.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-047.

```js
expect(
  run([
    { ...j, url: 'https://example.org/a?utm_source=x' },
    { ...j, providerId: '2', url: 'https://example.org/a?gclid=y' },
  ]).stats.duplicates,
).toBe(1);
```

## TC-JP-048 - deterministic results

- Descripcion: validar deterministic results.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-048.

```js
expect(run([j, { ...j, providerId: '2' }])).toEqual(
  run([j, { ...j, providerId: '2' }]),
);
```

## TC-JP-049 - zero match ranking

- Descripcion: validar zero match ranking.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-049.

```js
expect(
  run([
    { ...j, skills: [] },
    { ...j, providerId: '2', skills: [] },
  ]).ranked.map((x) => [x.index, x.match.score]),
).toEqual([
  [0, 0],
  [1, 0],
]);
```

## TC-JP-050 - full pipeline

- Descripcion: validar full pipeline.
- Datos y pasos: ejecutar el caso identificado en el archivo asociado; utiliza los objetos sinteticos definidos al inicio de ese archivo.
- Resultado esperado: las aserciones siguientes deben cumplirse exactamente.
- Resultado obtenido: todas las aserciones del caso se cumplieron.
- Estado: PASSED.
- Prioridad: alta.
- Criterio de aceptacion: cumplimiento de las aserciones indicadas.
- Archivo: tests/regression/certification.test.js.
- Evidencia: npm test -- --reporter=json; resultado passed para TC-JP-050.

```js
{
  const r = run([
    j,
    { ...j },
    { ...j, providerId: '2', eligibility: 'unknown' },
    { ...j, providerId: '3', eligibility: 'restricted' },
    {},
  ]);
  expect([
    r.ranked.length,
    r.pending.length,
    r.stats.duplicates,
    r.stats.invalid,
    r.stats.excluded,
  ]).toEqual([1, 1, 1, 1, 3]);
}
```

## Fase 01.1.C

Los casos TC-JP-C-001 a TC-JP-C-030 y sus aserciones y evidencia se encuentran en ACCEPTANCE_TESTS.md. Los 50 casos TC-JP de la fase anterior se conservan arriba sin modificar su evidencia historica.
