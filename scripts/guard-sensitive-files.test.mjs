import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';

const hook = fileURLToPath(new URL('./guard-sensitive-files.mjs', import.meta.url));

function runHook(input) {
  const result = spawnSync(process.execPath, [hook], { input, encoding: 'utf8' });
  expect(result.status).toBe(0);
  expect(result.stderr).toBe('');
  return JSON.parse(result.stdout);
}

describe('secret-file hook', () => {
  test.each([
    'cat .env',
    'head -n 3 "config/.env.local"',
    "rg 'TOKEN' 'path with spaces/.env.production'",
    'cat .env.example docs/.env.local',
    'cat config/secrets/fixture.json',
    'cat fixtures/credentials.json',
    'cat fixtures/id_ed25519',
  ])('denies a protected path in %s', command => {
    const response = runHook(JSON.stringify({ tool_name: 'Bash', tool_input: { command } }));
    expect(response.hookSpecificOutput).toMatchObject({
      hookEventName: 'PreToolUse',
      permissionDecision: 'deny',
    });
    expect(JSON.stringify(response)).not.toContain(command);
  });

  test.each([
    'cat .env.example config/.env.sample .env.template',
    'sed -n "1,20p" src/App.tsx',
    'npm test -- src/freeze.test.tsx',
    'cat docs/environment.md',
  ])('allows %s', command => {
    expect(runHook(JSON.stringify({ tool_input: { command } }))).toEqual({});
  });

  test.each(['invalid JSON', '{"tool_input":{}}'])('denies malformed input', input => {
    expect(runHook(input).hookSpecificOutput.permissionDecision).toBe('deny');
  });

  test.each([
    '*** Update File: .env',
    '*** Update File: src/App.tsx\n*** Move to: config/.env.local',
  ])('denies edits with protected patch destinations', header => {
    const command = `*** Begin Patch\n${header}\n*** End Patch`;
    expect(runHook(JSON.stringify({ tool_name: 'apply_patch', tool_input: { command } }))
      .hookSpecificOutput.permissionDecision).toBe('deny');
  });

  test('allows documentation that mentions a protected filename', () => {
    const command = '*** Begin Patch\n*** Add File: docs/example.md\n+Keep .env private.\n*** End Patch';
    expect(runHook(JSON.stringify({ tool_name: 'apply_patch', tool_input: { command } }))).toEqual({});
  });
});
