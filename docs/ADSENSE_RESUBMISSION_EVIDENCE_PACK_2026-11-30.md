# AdSense resubmission evidence pack — 2026-11-30

Purpose: a single entry point for the owner before submitting the AdSense review request. It collects what was changed, what was independently verified, what is verified on the public web, and what remains an owner-side dependency. This pack is evidence, not approval: remediation can reduce obvious risk but cannot guarantee AdSense approval.

## 1. Remediation timeline (all commits on origin/main ancestry)

| Day | Window | Commits | State |
| --- | --- | --- | --- |
| Day 1 | Dependency security: astro 7.4.1 → 7.4.13, path-to-regexp 6.1.0 → 6.3.0, npm audit 2 → 0 vulnerabilities | `b500c68` | deployed |
| Day 2 | Explicit `noindex: true` / `adsEligible: false` on all 23 non-primary guides (4 TestDaF starter-overview + 9 verification-pending, matching telc×4 and the 6 pending guides that already had them); 10 noindex category pages (8 country pages plus germany-testdaf and germany-telc) verified noindex and absent from sitemap | `b6627a3` | deployed |
| Day 3 | Trust copy on `/about/` and `/editorial-policy/`; first manual spot-check record | `b6627a3` | deployed |
| Day 4 | Vercel release `e780688..b6627a3` + public recheck record | `a8275bf` | deployed |
| Day 4 audit fixes | 5 P2 corrections to the remediation record and two test assertions | `3420718` | deployed |
| Day 5 | Owner account-side checklist (`docs/ADSENSE_ACCOUNT_CHECKLIST.md`) + audit records + Vault fallback sync record + TASK_LOG Day 5 entry | `01e3116` | deployed |
| Day 6 | This evidence pack + OPERATIONS_STATUS update | `a27838d` | deployed |
| Content quality | Deduplication of shared boilerplate across the 26 primary guides (8 exact-duplicate clusters → 0) and deepening of eight practice guides (364–523 → 605–871 words), against the "low value content" rejection; independent audit `docs/CONTENT_DEDUP_AUDIT_2026-11-30.md` PASS | `e6f2e33` | pending push |
| Day 7 | Owner executes `docs/ADSENSE_ACCOUNT_CHECKLIST.md` and submits the AdSense review | — | owner gate |

## 2. Independent audit verdicts

The VisaLang Independent Auditor (charter: `docs/VISALANG_INDEPENDENT_AUDITOR_AGENT.md`) reviewed each window read-only. Verdicts as recorded by the auditors themselves:

- **Day 4 release** — `docs/INDEPENDENT_REVIEW_DAY4_RELEASE_2026-11-30.md`: round 1 FAIL with 5 P2 findings (severity label for GHSA-mh32-jxcr-mh9f, stale 2026-10-23 verification counts presented as the 7.4.13 record, a test message claiming path-to-regexp 6.3.0 is what Vercel returns, a missing GHSA-9wv6-86v2-598j record, and a wrong sitemap-removal mechanism sentence). Round 2 re-review (2026-11-30): **PASS**, `agent_review_status: pass`, findings `[]`.
- **Day 5 checklist** — `docs/ADSENSE_ACCOUNT_CHECKLIST_AUDIT_2026-11-30.md`: round 1 FAIL with 3 P1 and 6 P2 findings (wrong country-category URLs that made a 404 look like a passing noindex page, a wrong Search Console removal instruction, a pre-written PASS line in TASK_LOG, tool pages wrongly described as absent from the sitemap, a miscounted account-side list, an unsourced CMP claim, a wrong AdSense entry URL, a literal price string, and a stale guide count). Round 2 re-review by the same Auditor (2026-12-01): **FAIL** with 1 P1 and 10 P2 findings, including that a `Round 2 ... PASS` block had been written by the implementing side into the report and published in `01e3116`. The Day 5 scope is therefore **not** a closed gate; the corrected scope was returned to the same Auditor for round 3, and the authoritative verdict lives in the audit report.
- **Content dedup and deepening** — `docs/CONTENT_DEDUP_AUDIT_2026-11-30.md`: round 1 **PASS** on the 16-file content-quality scope (shared-boilerplate deduplication, eight practice-guide deepenings, source-note differentiation), findings `[]`, 16/16 pages pass. No new fee/date/eligibility/exemption/certificate/result/visa/pass-rate claims; frontmatter, noindex, and ads flags untouched; test-locked strings intact.

## 3. Technical gates (Node v22.23.5, run for the current pin)

- `npm audit --json`: exit 0; info 0, low 0, moderate 0, high 0, critical 0, total 0
- `npm ci`: exit 0; 333 packages added, 334 audited, no engine warnings
- `npm test`: exit 0; entry suite plus 28 required suite files passed
- `npm run launch-check`: exit 0; 97 pages built, 46/46 checks passed, READY
- `git diff --check`: exit 0

Record: `docs/security/DEPENDENCY_REMEDIATION_2026-10-23.md` (2026-11-30 verification section; the 2026-10-23 section is preserved as the earlier record).

## 4. Public-web evidence (read-only, 2026-11-30, apex on Vercel)

- `/`, `/ads.txt`, `/robots.txt`, `/sitemap-index.xml`, `/sitemap-0.xml`, `/privacy-policy/`, `/cookie-policy/` returned HTTP 200; `www` returned 301 to the apex; a missing path returned 404 with `noindex,follow`.
- `sitemap-0.xml` contains 53 URLs. The 23 non-primary guides (15 `verification-pending` + 8 `starter-overview`) render `noindex,follow` and are absent from the sitemap. The 10 noindex category pages (8 country pages plus `/guides/category/germany-testdaf/` and `/guides/category/germany-telc/`) return 200 with `noindex,follow` and are absent from the sitemap; `/guides/category/germany-a1/` and `/guides/category/germany-b1/` are indexable and present in the sitemap. Mechanism: noindex pages keep self-canonicals; `scripts/enrich-sitemap-lastmod.js` removes noindex+canonical URLs from the sitemap.
- Tool pages are intentionally indexable, are in the sitemap, and load no ad script. No checked page contains `adsbygoogle`/`googlesyndication`. Top-level paths such as `/uk/` are not category pages; they return 404, whose document also emits `noindex,follow`, so status checks must read the HTTP code, not the robots tag alone.

Records: TASK_LOG Day 4 and Day 5 entries; `docs/MANUAL_SPOT_CHECK_2026-11-30.md` for the first manual spot check.

## 4a. Content-quality remediation (2026-11-30, commit `e6f2e33`, pending push)

The "low value content" rejection is addressed directly on the 26 indexable primary guides:

- **Deduplication**: a paragraph-level scan (normalised text, exact + shingle Jaccard) went from 8 exact-duplicate clusters to 0, and near-duplicate pairs (Jaccard ≥ 0.5) from 28 to 3 acceptable boundary variants. The identical FAQ tail and identical 7-item decision-tools list shared by the A1 fees/retake/test-centers guides were rewritten per page intent; identical source notes across the A1 practice trio, B1 practice quartet, settlement trio, and the mission-pages sample were reworded per page without changing facts.
- **Deepening**: eight practice guides grew from 364–523 to 605–871 words with two substantive sections each (daily drill methodology with a one-line log, and recurring-miss repair by type). No new exam facts: every exam detail in the new text restates the page's own existing statements.
- **Boundaries held**: no frontmatter change of any kind (status, noindex, adsEligible, author, dates untouched); no fee/date/eligibility/exemption/certificate/result/visa/pass-rate claims added; test-locked strings intact; independent audit `docs/CONTENT_DEDUP_AUDIT_2026-11-30.md` PASS with findings `[]`.

## 5. One-vote-veto self-check (from `docs/ADSENSE_CONTENT_STANDARDS_AND_REMEDIATION_SPEC.md`)

- No fabricated authors or credentials: all 49 English guides and the 8 Chinese records use the author string `VisaLang Editorial team` with role-based `reviewedByRole`; no invented person, qualification, or endorsement.
- No bulk pending→reviewed flip: the 15 `verification-pending` guides keep that status with the explicit `noindex: true` / `adsEligible: false` pair.
- No ads on immature pages: the 23 non-primary guides, the 10 noindex category pages, 5 commercial placeholders, legal pages, and 404 do not load the advertising runtime; the ads-off set also covers all 12 category pages, the tool pages and hub, `/guides/`, `/exams/`, `/routes/`, `/about/`, `/contact/`, `/content-update-log/` and the `/zh/*` pages. The only ad-eligible surfaces are 3 top-level pages (`/`, `/germany-family-reunion-a1/`, `/germany-b1-settlement-citizenship/`) plus the 26 indexable guides, and `advertisingRuntimeEnabled` stays `false` in `src/data/site.ts`, so no page loads an ad script today.
- No unconfirmed prices or service claims on commercial pages: no confirmed price, no payment, no delivery, no review-acceptance workflow.

## 6. Owner hard dependencies (only the site owner can do these)

Every account-side item in `docs/ADSENSE_ACCOUNT_CHECKLIST.md`: AdSense Policy Center, site verification and ads.txt authorization, Auto ads and manual ad-unit state, page exclusions, Privacy & messaging / CMP status, Search Console ownership, index coverage for the 23 noindex guides and the 10 noindex category pages, sitemap status, 404 and redirect-chain health, Core Web Vitals, and confirmation that no automatic ad serves on noindex/thin/legal/404/commercial pages. No account screenshot or status has been fabricated; all of these are unverified until the owner reports them.

## 7. Boundary

This pack is evidence only. It does not approve deployment, does not submit or authorise an AdSense review, and does not claim any account-side verification. Commit, push, deployment, and any external account action remain separate owner-authorisation gates. `advertisingRuntimeEnabled` stays `false` until AdSense approval is granted.
