import { closeSync, fstatSync, openSync, readSync } from 'node:fs';
import { adaptShortlist } from '../src/adapters/qa-job-shortlist/index.js';
import { LIMITS } from '../src/adapters/qa-job-shortlist/limits.js';

const help = `Usage: npm run shortlist -- --input <file.json> [--format json|markdown]
Reads a local JSON file and ranks supplied jobs offline. Results go to stdout.`;

function readInput(path) {
  const fd = openSync(path, 'r');
  try {
    const stat = fstatSync(fd);
    if (!stat.isFile() || stat.size > LIMITS.payloadBytes)
      throw new Error('Input must be a regular file of at most 5 MiB');
    const buffer = Buffer.alloc(LIMITS.payloadBytes + 1);
    let length = 0;
    while (length < buffer.length) {
      const count = readSync(fd, buffer, length, buffer.length - length, null);
      if (!count) break;
      length += count;
    }
    if (length > LIMITS.payloadBytes) throw new Error('Input exceeds 5 MiB');
    return JSON.parse(
      new TextDecoder('utf-8', { fatal: true }).decode(
        buffer.subarray(0, length),
      ),
    );
  } finally {
    closeSync(fd);
  }
}

function markdown(result) {
  const safe = (value) =>
    String(value)
      .replace(/[\r\n]+/gu, ' ')
      .replace(/[\\`*_{}[\]()#+.!|<>-]/gu, '\\$&');
  const lines = [
    '# Job shortlist',
    '',
    'Scores describe confirmed skill matches, not hiring probability.',
    '',
  ];
  for (const [label, rows] of [
    ['Recommended', result.shortlist],
    ['Eligibility or identity review', result.pending],
  ]) {
    lines.push(`## ${label}`, '');
    if (!rows.length) lines.push('None.', '');
    for (const row of rows) {
      lines.push(
        `- ${safe(row.title)} — ${safe(row.company)}; score: ${row.displayScore ?? 'unknown'}; eligibility: ${safe(row.eligibility)}`,
      );
      lines.push(
        `  - Matched: ${safe(row.matched.join(', ') || 'none')}; required without confirmed match: ${safe(row.missing.join(', ') || 'none')}`,
      );
      if (row.reviewRequired || row.warnings.length)
        lines.push(`  - Review required. ${safe(row.warnings.join(', '))}`);
    }
    lines.push('');
  }
  lines.push(
    `Skipped: ${result.stats.skipped}; invalid: ${result.stats.invalid}; duplicates: ${result.stats.duplicates}.`,
    '',
    'Review the JSON output for full reasons and evidence.',
  );
  return lines.join('\n');
}

function main(args) {
  if (args.length === 1 && args[0] === '--help') {
    console.log(help);
    return 0;
  }
  let input;
  let format = 'json';
  const seen = new Set();
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i];
    if (
      !['--input', '--format'].includes(flag) ||
      seen.has(flag) ||
      !args[i + 1] ||
      args[i + 1].startsWith('--')
    )
      throw new Error('Invalid arguments. Use --help for usage.');
    seen.add(flag);
    if (flag === '--input') input = args[i + 1];
    else format = args[i + 1];
  }
  if (!input || !['json', 'markdown'].includes(format))
    throw new Error(
      'Provide --input and a valid format. Use --help for usage.',
    );
  const result = adaptShortlist(readInput(input));
  if (result.errors.length) {
    console.error(JSON.stringify({ errors: result.errors }));
    return 2;
  }
  console.log(
    format === 'json' ? JSON.stringify(result, null, 2) : markdown(result),
  );
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch {
  console.error(
    'Unable to process input. Check arguments, file access, size, and JSON syntax.',
  );
  process.exitCode = 2;
}
