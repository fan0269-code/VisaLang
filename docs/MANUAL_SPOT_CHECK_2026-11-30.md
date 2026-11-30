# Manual spot check — 2026-11-30

- Check date: 2026-11-30
- Reviewer role: editorial reviewer
- No personal name and no professional qualification are recorded.
- Build compared: local `npm run build` on Node v22.23.5. This is `dist/`, not the public site.

## Scope

The live source set is 14 Germany A1 guides with `contentStatus: complete-route` and 12 Germany B1 guides with `contentStatus: core-route`. All 26 are `sourceReviewStatus: reviewed`. The sample is 5 of those 26: three complete-route guides and two core-route guides, covering a requirement page, two choice pages, and one local-execution page.

| Slug | Pool | Stage |
|---|---|---|
| `german-family-reunion-language-requirement` | complete-route | requirement |
| `goethe-a1-vs-telc-a1` | complete-route | choice |
| `goethe-a1-retake-policy` | complete-route | local-execution |
| `germany-b1-citizenship-language-proof` | core-route | requirement |
| `goethe-b1-vs-telc-b1` | core-route | choice |

## Method

For each slug, open `src/content/guides/<slug>.md` and `dist/guides/<slug>/index.html` from the local build above. Compare the visible H1 with the frontmatter title, confirm one H1, confirm the table of contents, the verification reminder, and the disclaimer, resolve related and in-body site links against built HTML, and record frontmatter plus the rendered index and advertising state.

Markers used in the rendered HTML:

- H1: a single `<h1>` whose text equals `title`.
- TOC: `class="article-toc"`, summary text “On this page”, and `aria-label="Table of contents"`.
- Official verification reminder: “Verify before you act” and the sentence that requirements, exemptions, accepted certificates, fees, dates, centres, and document rules can change.
- Disclaimer: `class="guide-disclaimer"` and “Planning information only.”

## Results

Shared result for all five guides: one H1 matching the source title; TOC present; verification reminder present; disclaimer present; `slug`, `publishedDate`, `updatedDate`, and `readingTime` present; slug matches the filename; `updatedDate` and `sourceReviewedAt` both render; author text “VisaLang Editorial team” renders; `supportingGuideSlugs` and `nextGuideSlug` point at guide files that exist. None of the five render “Official verification pending”.

| Slug | H1 | TOC | Reminder | Disclaimer | Links | Frontmatter | noindex / adsEligible | Verdict |
|---|---|---|---|---|---|---|---|---|
| `german-family-reunion-language-requirement` | pass | pass | pass | pass | pass | pass | pass | pass |
| `goethe-a1-vs-telc-a1` | pass | pass | pass | pass | pass | pass | pass | pass |
| `goethe-a1-retake-policy` | pass | pass | pass | pass | pass | pass | pass | pass |
| `germany-b1-citizenship-language-proof` | pass | pass | pass | pass | pass | pass | pass | pass |
| `goethe-b1-vs-telc-b1` | pass | pass | pass | pass | pass | pass | pass | pass |

Frontmatter dates and reading time, as written in the source and shown in the HTML:

| Slug | publishedDate | updatedDate | sourceReviewedAt | readingTime |
|---|---|---|---|---|
| `german-family-reunion-language-requirement` | 2026-06-30 | 2026-11-14 | 2026-11-14 | 14 min |
| `goethe-a1-vs-telc-a1` | 2026-06-30 | 2026-11-14 | 2026-11-14 | 13 min |
| `goethe-a1-retake-policy` | 2026-06-30 | 2026-11-14 | 2026-11-14 | 9 min |
| `germany-b1-citizenship-language-proof` | 2026-07-11 | 2026-11-14 | 2026-11-14 | 12 min |
| `goethe-b1-vs-telc-b1` | 2026-06-30 | 2026-11-14 | 2026-11-14 | 10 min |

Index and advertising state for every sampled guide:

- Source keys `noindex` and `adsEligible` are absent. The collection schema defaults are `noindex: false` and `adsEligible: true`.
- Rendered robots meta is `index,follow,max-image-preview:large`.
- Each URL is present in `dist/sitemap-0.xml`.
- The AdSense loader host is absent. `advertisingRuntimeEnabled` in `src/data/site.ts` is `false`, so a discovery-eligible guide does not load an advertisement in this build.

That state matches the fail-closed guide gate: `reviewed` plus `complete-route` or `core-route`, without an explicit noindex flag.

Link check:

- Related-guide hrefs, next-guide hrefs, category hrefs, hub hrefs, and tool hrefs in the five sources resolve to a built `dist/` page.
- On `goethe-a1-retake-policy`, the body links `/contact/?interest=a1-family-reunion-pack` and `/contact/?interest=route-review` resolve to the built `/contact/` page. The source already calls those paths contact-intent. They are not scored as broken links. This check did not rewrite them.

## Findings

No checklist item failed in this sample. No extra defect is promoted from a missing explicit `noindex` / `adsEligible` pair: those keys are omitted on these primary guides, and the rendered index, sitemap, and runtime-off advertising state are consistent with that omission.

This sample does not cover the other 21 guides in the 14 + 12 set, and it does not re-open official sources.

## Boundary

This record is internal quality evidence. It is not a commit, a push, a deployment, or an AdSense application. It does not authorise any of those actions. It does not state a visa, residence, admission, or exam outcome. `advertisingRuntimeEnabled` stays false.
