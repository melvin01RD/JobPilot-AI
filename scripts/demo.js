import { readFileSync } from 'node:fs';
import { rankJobs } from '../src/index.js';
const candidate = JSON.parse(
  readFileSync(new URL('../tests/fixtures/candidate.json', import.meta.url)),
);
const jobs = JSON.parse(
  readFileSync(new URL('../tests/fixtures/jobs.json', import.meta.url)),
);
const result = rankJobs(candidate, jobs, {
  titles: ['QA'],
  processedKeys: ['provider:["synthetic","18"]'],
});
console.log('SYNTHETIC DATA ONLY');
console.table(result.stats);
console.log('Ranking');
console.table(
  result.ranked.map((x) => ({
    company: x.job.company,
    position: x.job.title,
    modality: x.job.modality,
    score: x.match.score,
    found: x.match.found.join(', '),
    missing: x.match.missing.join(', '),
  })),
);
console.log('Pending verification', result.stats.pending);
console.table(result.excluded);
