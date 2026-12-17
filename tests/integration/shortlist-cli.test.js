import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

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
});
