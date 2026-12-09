import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function buildSnapshot(repositories, owner) {
  const selected = repositories.filter(repository => repository.owner?.login?.toLowerCase() === owner.toLowerCase() && repository.private === false && repository.fork === false && repository.archived === false && typeof repository.name === 'string' && repository.name.toLowerCase() !== owner.toLowerCase());
  const seen = new Set(), counts = new Map();
  let unclassified = 0, latestPushDate = null;
  for (const repository of selected) {
    const name = repository.name.toLowerCase();
    if (seen.has(name)) throw new Error('Duplicate public repository');
    seen.add(name);
    if (repository.language === null) unclassified++;
    else {
      if (typeof repository.language !== 'string' || !repository.language.trim() || repository.language.length > 80) throw new Error('Invalid primary language');
      counts.set(repository.language, (counts.get(repository.language) ?? 0) + 1);
    }
    if (repository.pushed_at !== null) {
      if (typeof repository.pushed_at !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(repository.pushed_at) || !Number.isFinite(Date.parse(repository.pushed_at))) throw new Error('Invalid push timestamp');
      const day = repository.pushed_at.slice(0, 10);
      if (latestPushDate === null || day > latestPushDate) latestPushDate = day;
    }
  }
  const languages = [...counts].map(([name,count]) => ({name,count})).sort((a,b) => b.count-a.count || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  return {repositoryCount:selected.length, languages, unclassified, latestPushDate};
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[character]));
}

export function renderStats(snapshot) {
  const {repositoryCount,languages,unclassified,latestPushDate}=snapshot;
  if (!Number.isSafeInteger(repositoryCount) || repositoryCount < 0 || !Number.isSafeInteger(unclassified) || unclassified < 0 || !Array.isArray(languages) || languages.some(language => typeof language.name !== 'string' || !Number.isSafeInteger(language.count) || language.count < 1) || languages.reduce((sum,language)=>sum+language.count,unclassified)!==repositoryCount || (latestPushDate!==null && (typeof latestPushDate!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(latestPushDate)))) throw new Error('Invalid snapshot');
  const palette=['#2dd4bf','#60a5fa','#fbbf24','#c4b5fd','#94a3b8'];
  const top=languages.slice(0,4);
  const remaining=repositoryCount-top.reduce((sum,language)=>sum+language.count,0);
  const groups=[...top,...(remaining ? [{name:'Other / unclassified',count:remaining}] : [])];
  let offset=36;
  const segments=groups.map((group,index)=>{const width=828*group.count/repositoryCount;const segment=`<rect x="${offset.toFixed(2)}" y="167" width="${width.toFixed(2)}" height="9" fill="${palette[index]}"/>`;offset+=width;return segment;}).join('');
  const labels=groups.map((group,index)=>`<circle cx="${44+index*166}" cy="204" r="4" fill="${palette[index]}"/><text x="${55+index*166}" y="208" font-size="12" fill="#dbeafe">${escapeXml(group.name.length>17?group.name.slice(0,16)+'…':group.name)} · ${group.count}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="240" viewBox="0 0 900 240" role="img" aria-labelledby="title desc">
<title id="title">Public repository snapshot</title><desc id="desc">${repositoryCount} public original non-archived repositories, excluding the profile repository. ${languages.length} primary languages. Latest push ${escapeXml(latestPushDate??'not available')}.</desc>
<rect x="1" y="1" width="898" height="238" rx="18" fill="#0b172a" stroke="#30455d"/>
<g font-family="system-ui, -apple-system, Segoe UI, sans-serif">
<text x="36" y="37" fill="#5eead4" font-size="14" font-weight="700" letter-spacing="2">PUBLIC REPOSITORY SNAPSHOT</text>
<text x="36" y="86" fill="#f1f5f9" font-size="35" font-weight="700">${repositoryCount}</text>
<text x="36" y="112" fill="#b8c9dd" font-size="14">Original public repositories</text>
<path d="M302 57V116 M575 57V116" stroke="#30455d"/>
<text x="328" y="86" fill="#f1f5f9" font-size="35" font-weight="700">${languages.length}</text>
<text x="328" y="112" fill="#b8c9dd" font-size="14">Primary languages</text>
<text x="602" y="85" fill="#f1f5f9" font-size="25" font-weight="700">${escapeXml(latestPushDate??'—')}</text>
<text x="602" y="112" fill="#b8c9dd" font-size="14">Latest repository push · UTC</text>
<text x="36" y="151" fill="#b8c9dd" font-size="13">Repository count by primary language</text>
<rect x="36" y="167" width="828" height="9" fill="#30455d"/>${segments}${labels}
<text x="36" y="228" fill="#b8c9dd" font-size="11">Excludes forks, archived repositories and this profile. Not a contribution or skill metric.</text>
</g></svg>\n`;
}

async function collectPublicRepositories(owner) {
  const repositories = [];
  for (let page = 1; page <= 20; page++) {
    const response = await fetch('https://api.github.com/users/' + encodeURIComponent(owner) + '/repos?type=owner&sort=full_name&direction=asc&per_page=100&page=' + page, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'public-profile-snapshot' },
      signal: AbortSignal.timeout(20000), redirect: 'error',
    });
    if (!response.ok) throw new Error('Public GitHub API HTTP ' + response.status);
    const batch = await response.json();
    if (!Array.isArray(batch) || batch.length > 100) throw new Error('Invalid repository response');
    repositories.push(...batch);
    if (batch.length < 100) return repositories;
  }
  throw new Error('Repository pagination limit exceeded; snapshot not updated');
}

async function main() {
  const mode = process.argv[2];
  const dataPath = new URL('../data/public-stats.json', import.meta.url);
  const svgPath = new URL('../assets/github-stats.svg', import.meta.url);
  if (mode === '--check') {
    const snapshot = JSON.parse(await readFile(dataPath, 'utf8'));
    if (renderStats(snapshot) !== await readFile(svgPath, 'utf8')) throw new Error('SVG does not match committed snapshot');
  } else if (mode === '--refresh') {
    const snapshot = buildSnapshot(await collectPublicRepositories('rahimhashemi'), 'rahimhashemi');
    if (snapshot.repositoryCount === 0) throw new Error('Unexpected empty public repository list; snapshot not updated');
    const svg = renderStats(snapshot);
    await writeFile(dataPath, JSON.stringify(snapshot, null, 2) + '\n');
    await writeFile(svgPath, svg);
  } else throw new Error('Use --check or --refresh');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
