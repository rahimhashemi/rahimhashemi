# Profile design and public statistics

The profile README uses repository-local SVGs with a fixed navy/teal palette and accessible labels. The contact links point to the owner-approved LinkedIn profile, public portfolio and the English PDF resume. The text technology table remains available independently of images. No external badge, analytics, profile-view counter or statistics service is used.

## Portfolio integration

The profile currently exposes English portfolio and resume links only. Persian portfolio content remains available in the separate portfolio repository for future restoration. Before updating these links, verify the portfolio master deployment and its deployed-resource checks; after merging, review the rendered profile and open the links manually. The portfolio owns article content and PDF generation; do not duplicate them here.

## Recruiter navigation

Keep the opening summary concise and the Start here links limited to the resume, representative case studies and professional contact. The evidence table maps capabilities to existing public source or published case studies; private product descriptions are not independent validation. Reuse verified portfolio routes, avoid unsupported job titles or performance claims, and review the rendered links on mobile and desktop after merge. No additional runtime dependencies or external link-checking service is required.

## Statistics

The initial aggregate was calculated on 9 December 2026 from 18 public repositories returned by a repository search, with each repository's public metadata checked individually. The archived repository and the profile repository were excluded, leaving 16 eligible repositories, 15 with a primary language and one unclassified. The initial search may not be exhaustive; the first successful scheduled or manual refresh reconciles it with the paginated public REST listing.

The refresh reads GitHub's unauthenticated public user repository endpoint, with explicit owner, public, non-fork, non-archived and non-profile filters. It stores only aggregate counts, primary language labels and the latest push date in UTC. No private repository data, personal access token or contribution scraping is needed. The language breakdown counts repositories, not bytes, commits or skill. A push can be automated or by another contributor; the date is not a personal activity metric. The card does not claim contribution totals or streaks. Use the native contribution graph for that information.

The weekly workflow runs Mondays at 07:30 UTC, and can be dispatched manually after merge. PR and master push verification is read-only. Only the scheduled/manual master refresh job has contents:write; it commits the two aggregate files only when they change. Failed fetches, malformed data or non-fast-forward pushes fail without publishing a replacement. Branch protection or disabled scheduled workflows may require owner intervention. No forced pushes or personal access token.

## Local verification

Use Node.js 22 or newer (no npm dependencies):

```sh
node --test scripts/profile-stats.test.mjs
node scripts/profile-stats.mjs --check
node scripts/profile-stats.mjs --refresh
````

The final command needs public GitHub API access. Inspect the diff before committing. After merge, manually run the workflow once and review the rendered GitHub profile in both themes and on mobile. Profile sidebar links and pinned repositories are managed through GitHub settings, not README changes.

## Project quality snapshot

The existing weekly/manual refresh also queries the latest master push run for three explicitly selected public workflows. It uses unauthenticated public API access, bounded request timeouts and no private data. HTTP or malformed-response failures stop the refresh before publication; the prior dated snapshot remains visible. Empty results are Unknown. The initial snapshot is explicitly unobserved. Run `node --test scripts/project-quality.test.mjs` locally; `node scripts/project-quality.mjs` requires API access. No test counts, coverage or release status are inferred from workflow conclusions.

## Profile consistency

Run `node --test scripts/profile-consistency.test.mjs` and `node scripts/profile-consistency.mjs` for offline checks of local Markdown targets, required English resume links and English counterparts for any optional Persian article links. Scheduled/manual master runs additionally check portfolio HTTP responses, same-origin redirects and PDF content types in a separate read-only job. Network failures fail that job, not PR verification or snapshot refresh. The parser supports the simple inline Markdown links used here, not arbitrary Markdown or anchor validation. These checks do not compare translated prose, PDF contents, job titles or numerical claims; those remain editorial review tasks. The portfolio owns its bilingual profile data and PDF generation.

## Product interface previews

The profile links to one published portfolio screenshot per product when a gallery exists. The portfolio owns the media, captions and capture context; no image duplication or synthetic screenshots. Keep preview links within the portfolio origin so scheduled profile link checks include the image URLs. Review the rendered profile on mobile and desktop and verify public image delivery after deployment. DealHunter remains text-only until an approved real screenshot is available. Screenshots are historical interface captures, not live market or project data.

## Minimal profile layout

The root README is a concise landing page with three representative projects, a compact technology SVG with accessible alternative text and direct contact/resume links. Detailed project descriptions, interface previews and article content belong in the portfolio; engineering evidence and CI snapshots remain in their existing documents. The previous expanded profile is retained in [project and writing index](profile-details.md). Keep the required resume links in the root README. Review the rendered profile after merge.

## Visual polish

Three local contact badges and a compact two-row technology graphic keep the root README short. Technology tiles use original typographic abbreviations, not official vendor logos. Project status is plain text to avoid decorative badge clutter. No external badge service or new dependencies. Review both GitHub themes and narrow screens after merge.

## Technology icon refinement

The compact graphic separates core expertise, engineering tools and additional technologies; categories are editorial, not proficiency certifications. Brand icon paths are sourced from [Simple Icons](https://github.com/simple-icons/simple-icons), with local presentation colors. Java, Db2 and WebFlux/Reactor use text marks rather than unverified logos. Brand trademarks remain with their respective owners. No external runtime image requests. Review readability on narrow screens.

## Responsive stack presentation

Independent local SVG icons replace the fixed-width stack panel in the root README. Markdown headings and inline images allow wrapping on narrow screens. Icon paths reuse the existing Simple Icons artwork with brand-inspired colors; Java, Db2 and WebFlux/Reactor remain readable text. Neutral label backgrounds support both themes. The previous graphic is retained for compatibility. Review actual GitHub rendering after merge.

## Professional identity alignment

Align the banner and introduction with the Senior title and 10+ years stated in the public GitHub bio. The earlier bilingual navigation is temporarily replaced by English-only links. Java, Db2 and reactive architecture use original illustrative pictograms, not official brand logos. Adjust contrast of Kafka, Splunk and PostgreSQL marks. Review rendered desktop and mobile in both themes.
