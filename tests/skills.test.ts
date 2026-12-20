import { test, type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { manageSkills } from '../src/skills.ts';

function fixture(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'agent-skills-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const source = join(root, 'package');
  const project = join(root, 'project');
  mkdirSync(join(source, 'example'), { recursive: true });
  mkdirSync(project);
  writeFileSync(join(source, 'example', 'SKILL.md'), 'original');
  return { source, project };
}

test('sync copies selected skill and check detects drift without modifying files', t => {
  const { source, project } = fixture(t);
  const target = join(project, '.agents', 'skills', 'example');
  assert.deepEqual(manageSkills('check', source, project, ['example']), ['example/SKILL.md']);
  assert.equal(existsSync(target), false);
  manageSkills('sync', source, project, ['example']);
  assert.deepEqual(manageSkills('check', source, project, ['example']), []);
  writeFileSync(join(target, 'SKILL.md'), 'changed');
  writeFileSync(join(target, 'obsolete.md'), '');
  mkdirSync(join(project, '.agents', 'skills', 'custom'));
  assert.equal(manageSkills('check', source, project, ['example']).length, 2);
  assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'changed');
  manageSkills('sync', source, project, ['example']);
  assert.equal(readFileSync(join(target, 'SKILL.md'), 'utf8'), 'original');
  assert.equal(existsSync(join(target, 'obsolete.md')), false);
  assert.equal(existsSync(join(project, '.agents', 'skills', 'custom')), true);
});

test('rejects unknown and unsafe skill names before copying', t => {
  const { source, project } = fixture(t);
  assert.throws(() => manageSkills('sync', source, project, ['example', '../outside']));
  assert.throws(() => manageSkills('sync', source, project, ['missing']));
  assert.equal(existsSync(join(project, '.agents')), false);
});

test('refuses symlinked target directories', t => {
  const { source, project } = fixture(t);
  symlinkSync(source, join(project, '.agents'));
  assert.throws(() => manageSkills('sync', source, project, ['example']));
  assert.equal(readFileSync(join(source, 'example', 'SKILL.md'), 'utf8'), 'original');
});
