import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import yaml from 'js-yaml';
import { isReadinessRung } from './git-guidelines/frontmatter.mjs';

/** Check the working contents of tracked planning artifacts without changing them. */
export function inspectPlanningArtifacts(root) {
  if (!isAbsolute(root) || realpathSync(root) !== root) throw Error('artifact root must be an absolute real path');
  const top = execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd: root, encoding: 'utf8', timeout: 10_000 }).trim();
  if (realpathSync(top) !== root) throw Error('artifact root must be the repository root');
  const paths = execFileSync('git', ['ls-files', '-z', '--', '*.md'], {
    cwd: root, encoding: 'utf8', timeout: 10_000, maxBuffer: 1_000_000,
  }).split('\0').filter(Boolean).sort();
  const findings = [];
  let checked = 0;
  for (const path of paths) {
    const file = join(root, path), stat = lstatSync(file);
    if (!stat.isFile() || stat.size > 500_000) throw Error(`unsafe tracked artifact: ${path}`);
    const text = readFileSync(file, 'utf8');
    const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u);
    if (!match) continue;
    let metadata;
    try { metadata = yaml.load(match[1]); }
    catch (error) {
      if (/^["']?doc_type["']?:\s*["']?PRD-TAD-ADR-MVP-GTM\b/mu.test(match[1]))
        findings.push({ path, code: 'invalid-frontmatter', detail: error.message.split('\n')[0] });
      continue;
    }
    if (metadata?.doc_type !== 'PRD-TAD-ADR-MVP-GTM') continue;
    checked++;
    for (const field of ['local_rung', 'delivered_rung']) {
      if (!isReadinessRung(metadata[field])) findings.push({ path, code: 'unknown-status', field, value: metadata[field] ?? null });
    }
  }
  return { checked, findings };
}
