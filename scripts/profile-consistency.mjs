import { readFile, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
export function links(markdown) {
  return [...new Set([...markdown.matchAll(/\]\(([^\s)]+)\)/g)].map(match => match[1]))];
}
export function localTargets(markdown, file) {
  return links(markdown).filter(link => !/^(?:[a-z][a-z0-9+.-]*:|#|\/)/i.test(link))
    .map(link => resolve(dirname(file), decodeURIComponent(link.split('#')[0])));
}
export function portfolioTargets(markdown) {
  return links(markdown).filter(link => link.startsWith('https://rahimhashemi.github.io/'));
}
export async function checkLocal(markdown, file, exists = access) {
  for (const target of localTargets(markdown, file)) await exists(target);
}
export async function checkRemote(url, fetcher = fetch) {
  const response = await fetcher(url, {redirect:'follow', signal:AbortSignal.timeout(10000)});
  try {
    if (!response.ok) throw new Error(url + ': HTTP ' + response.status);
    if (new URL(response.url || url).origin !== new URL(url).origin) throw new Error(url + ': unexpected redirect');
    if (url.endsWith('.pdf') && !/^application\/pdf\b/i.test(response.headers.get('content-type') || '')) throw new Error(url + ': expected PDF');
  } finally { await response.body?.cancel(); }
}
export function checkRequired(markdown) {
  const required = ['https://rahimhashemi.github.io/resume/', 'https://rahimhashemi.github.io/fa/', 'https://rahimhashemi.github.io/rahim-hashemi-cv.pdf', 'https://rahimhashemi.github.io/rahim-hashemi-cv-fa.pdf'];
  const targets = portfolioTargets(markdown);
  for (const url of required) if (!targets.includes(url)) throw new Error('Missing required link: ' + url);
  for (const url of targets.filter(url => url.includes('/fa/blog/') && !url.endsWith('/fa/blog/'))) {
    if (!targets.includes(url.replace('/fa/blog/', '/blog/'))) throw new Error('Missing English counterpart: ' + url);
  }
  for (const url of targets.filter(url => url.includes('/blog/') && !url.includes('/fa/blog/') && !url.endsWith('/blog/'))) {
    if (!targets.includes(url.replace('/blog/', '/fa/blog/'))) throw new Error('Missing Persian counterpart: ' + url);
  }
}
async function main() {
  const readme = await readFile(resolve(root,'README.md'),'utf8');
  checkRequired(readme);
  for (const name of ['README.md','docs/profile.md','docs/engineering-evidence.md','docs/project-quality.md','docs/profile-details.md']) {
    const file = resolve(root,name);
    await checkLocal(await readFile(file,'utf8'),file);
  }
  if (process.argv.includes('--remote')) {
    const failures = [];
    for (const url of new Set([...portfolioTargets(readme), ...portfolioTargets(await readFile(resolve(root,'docs/profile-details.md'),'utf8'))])) {
      try { await checkRemote(url); } catch (error) { failures.push(error.message); }
    }
    if (failures.length) throw new Error(failures.join('\n'));
  }
  console.log('Profile link checks passed');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
