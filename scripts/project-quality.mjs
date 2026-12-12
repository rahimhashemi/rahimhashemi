import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const projects = [
  ['Secure Auth Service', 'secure-auth-service', 'maven.yml'],
  ['Champions Path', 'champions-path', 'ci.yml'],
  ['Crypto Intelligence Engine', 'open-source-crypto-intelligence-engine', 'maven.yml'],
];

export function classify(run) {
  if (!run) return 'Unknown';
  if (run.status !== 'completed') return 'In progress';
  return ({success:'Passed', failure:'Failed', cancelled:'Cancelled', timed_out:'Timed out', skipped:'Skipped', action_required:'Action required', neutral:'Neutral', stale:'Stale', startup_failure:'Startup failure'})[run.conclusion] ?? 'Unknown';
}

export function render(entries, date) {
  return ['# Public project CI dashboard', '', 'Observed: ' + date + ' (UTC). Weekly snapshot; not a live health or security assessment.', '', '| Project | Latest master push CI | Run |', '| --- | --- | --- |',
    ...entries.map(({project, run}) => {
      const [name, repo, workflow] = project;
      const root = 'https://github.com/rahimhashemi/' + repo;
      const id = Number.isSafeInteger(run?.id) && run.id > 0 ? run.id : null;
      return '| [' + name + '](' + root + ') | ' + classify(run) + ' | [' + (id ? 'Run ' + id : 'Workflow') + '](' + root + '/actions/' + (id ? 'runs/' + id : 'workflows/' + workflow) + ') |';
    }), '', 'Only the latest push-triggered run on master is shown, including failed or unfinished runs. No run means Unknown. A passing workflow does not establish coverage, production reliability or security. Private repositories are excluded.', ''].join('\n');
}

export async function collect(fetcher = fetch) {
  const entries = [];
  for (const project of projects) {
    const [, repo, workflow] = project;
    const url = 'https://api.github.com/repos/rahimhashemi/' + repo + '/actions/workflows/' + workflow + '/runs?branch=master&event=push&per_page=1';
    const response = await fetcher(url, {headers:{Accept:'application/vnd.github+json'}, signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw new Error(repo + ': HTTP ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data.workflow_runs)) throw new Error(repo + ': invalid response');
    const run = data.workflow_runs[0] ?? null;
    if (run && (!Number.isSafeInteger(run.id) || typeof run.status !== 'string')) throw new Error(repo + ': invalid run');
    entries.push({project, run});
  }
  return entries;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const entries = await collect();
  await writeFile(new URL('../docs/project-quality.md', import.meta.url), render(entries, new Date().toISOString().slice(0,10)));
}
