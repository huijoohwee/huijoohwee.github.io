import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { inspectPlanningArtifacts } from '../lib/planning-artifact-conformance.mjs';

test('tracked planning artifacts report invalid rungs and exclude templates', t => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), 'planning-artifacts-')));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  execFileSync('git', ['init', '-q', root]);
  const add = (name, content) => writeFileSync(join(root, name), `---\n${content}\n---\nbody\n`);
  add('valid.md', 'doc_type: PRD-TAD-ADR-MVP-GTM\nlocal_rung: dev-proven\ndelivered_rung: undocumented');
  add('invalid.md', 'doc_type: PRD-TAD-ADR-MVP-GTM\nlocal_rung: ready\ndelivered_rung: undocumented');
  add('template.md', 'doc_type: Template\nlocal_rung: placeholder');
  add('untracked.md', 'doc_type: PRD-TAD-ADR-MVP-GTM\nlocal_rung: wrong');
  execFileSync('git', ['-C', root, 'add', 'valid.md', 'invalid.md', 'template.md']);
  const report = inspectPlanningArtifacts(root);
  assert.equal(report.checked, 2);
  assert.deepEqual(report.findings, [{ path: 'invalid.md', code: 'unknown-status', field: 'local_rung', value: 'ready' }]);
  add('invalid.md', 'doc_type: PRD-TAD-ADR-MVP-GTM\nlocal_rung: spec-complete\ndelivered_rung: undocumented');
  assert.deepEqual(inspectPlanningArtifacts(root).findings, []);
  assert.throws(() => inspectPlanningArtifacts('.'), /absolute real path/u);
});
