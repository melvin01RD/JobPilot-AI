import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { adaptShortlist } from '../../src/adapters/qa-job-shortlist/index.js';
import { readFileSync } from 'node:fs';

const cli = fileURLToPath(
  new URL('../../scripts/shortlist.js', import.meta.url),
);
const example = fileURLToPath(
  new URL('../../examples/input.json', import.meta.url),
);
const run = (...args) =>
  spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

describe('local shortlist CLI', () => {
  it('produces structured results using the real adapter', () => {
    const result = run('--input', example);
    expect(result.status).toBe(0);
    expect(result.stderr).toBe('');
    const output = JSON.parse(result.stdout);
    expect(output.pending[0]).toMatchObject({
      eligibility: 'unknown',
      title: 'QA Automation Engineer',
    });
    expect(output.pending[0].matched).toContain('playwright');
  });

  it('provides readable output and help', () => {
    expect(run('--input', example, '--format', 'markdown').stdout).toContain(
      'Eligibility or identity review',
    );
    expect(
      execFileSync(process.execPath, [cli, '--help'], { encoding: 'utf8' }),
    ).toContain('--input');
  });

  it('reports invalid arguments and files without exposing their contents', () => {
    for (const args of [
      [],
      ['--input', 'missing.json'],
      ['--input', example, '--format', 'xml'],
    ]) {
      const result = run(...args);
      expect(result.status).toBe(2);
      expect(result.stdout).toBe('');
      expect(result.stderr).toBeTruthy();
    }
  });

  it('matches the adapter for a file whose path contains spaces', () => {
    const dir = mkdtempSync(join(tmpdir(), 'jobpilot cli '));
    try {
      const input = JSON.parse(readFileSync(example, 'utf8'));
      const path = join(dir, 'input file.json');
      writeFileSync(path, JSON.stringify(input));
      const result = run('--input', path);
      expect(result.status).toBe(0);
      expect(result.stderr).toBe('');
      expect(JSON.parse(result.stdout)).toEqual(adaptShortlist(input));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it('rejects malformed, empty, invalid UTF-8 and oversized files without echoing content', () => {
    const dir = mkdtempSync(join(tmpdir(), 'jobpilot cli '));
    try {
      const path = join(dir, 'input.json');
      for (const content of [
        '',
        '{"secret-marker":',
        Buffer.from([0xff]),
        Buffer.alloc(5 * 1024 * 1024 + 1, 0x20),
      ]) {
        writeFileSync(path, content);
        const result = run('--input', path);
        expect(result.status).toBe(2);
        expect(result.stdout).toBe('');
        expect(result.stderr).toBeTruthy();
        expect(result.stderr).not.toContain('secret-marker');
      }
      expect(run('--input', dir).status).toBe(2);
      expect(run('--unknown', path).status).toBe(2);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
