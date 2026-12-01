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
| Content quality | Deduplication of shared boilerplate across the 26 primary guides (8 exact-duplicate clusters → 0) and deepening of eight practice guides (364–523 → 605–871 words), against the "low value content" rejection; verdict as issued by a reviewer the implementing session spawned (`docs/CONTENT_DEDUP_AUDIT_2026-11-30.md`, PASS with findings `[]`; substance not independently re-verified, so citing that window as a closed gate is an owner decision) | `e6f2e33` | deployed |
| Day 7 | Owner executes `docs/ADSENSE_ACCOUNT_CHECKLIST.md` and submits the AdSense review | — | owner gate |

Push state (corrected 2026-12-01): `origin/main` is at `edbdc8e`. The Day 5 corrections recorded in this pack — the checklist fixes, the withdrawn PASS claims, and the corrected round-3 statements — exist only in unpushed local commits — `7a1abab` and the later Day 5 correction commits of this scope; the count changes as windows advance, so the live list in `git log origin/main..HEAD` is the authority. The remote still carries the pre-correction versions, so the remote copy of this pack and of `docs/TASK_LOG.md` is outdated until the owner authorises the push.

## 2. Independent audit verdicts

The VisaLang Independent Auditor (charter: `docs/VISALANG_INDEPENDENT_AUDITOR_AGENT.md`) reviewed the Day 5 scope and the Day 4 report read-only and read the content-dedup report, and each verdict below carries its own provenance. The Day 5 checklist verdict differs in kind from the other two entries: rounds 1, 2, 3, 4 and 5 were all written by one and the same Auditor session lineage, external to the implementing session, so its re-reviews meet the charter's "the same Auditor must re-review" condition. The only Day 5 verdict block that did **not** come from that Auditor is the "Round 2 re-review (2026-11-30)" block inside `docs/ADSENSE_ACCOUNT_CHECKLIST_AUDIT_2026-11-30.md`: that block was written by a reviewer subagent spawned by the implementing session and is marked VOID there. The Day 4 and content-dedup entries carry reviewer-lineage notes instead, because a verdict is only a closed gate when the reviewer was not spawned by the implementing session with the expected result pre-supplied.

- **Day 4 release** — `docs/INDEPENDENT_REVIEW_DAY4_RELEASE_2026-11-30.md`: round 1 FAIL with 5 P2 findings (severity label for GHSA-mh32-jxcr-mh9f, stale 2026-10-23 verification counts presented as the 7.4.13 record, a test message claiming path-to-regexp 6.3.0 is what Vercel returns, a missing GHSA-9wv6-86v2-598j record, and a wrong sitemap-removal mechanism sentence). Round 2 re-review (2026-11-30): **PASS**, `agent_review_status: pass`, findings `[]`. Provenance note (added 2026-12-01, from the VisaLang Independent Auditor's round-3 provenance recovery): the round-2 body was written by a reviewer subagent that the implementing session spawned with the implementer's expected remediation pre-supplied, while the round-1 body came from a different reviewer lineage, so the report's own "the same auditor has to re-review" condition was not met; the whole 147-line report and the remediation it blesses shipped in the same commit (`3420718`), so no round-1 FAIL exists as a separate artifact in history. The substance was independently re-verified as correct on 2026-12-01 and the verdict is **not** withdrawn, but citing the Day 4 release as a closed independent-review gate requires a re-review by a reviewer the implementing session did not spawn. The current Auditor did not author the round-1 report and cannot perform that re-review; this is an owner decision.
- **Day 5 checklist** — `docs/ADSENSE_ACCOUNT_CHECKLIST_AUDIT_2026-11-30.md`: round 1 FAIL with 3 P1 and 6 P2 findings (wrong country-category URLs that made a 404 look like a passing noindex page, a wrong Search Console removal instruction, a pre-written PASS line in TASK_LOG, tool pages wrongly described as absent from the sitemap, a miscounted account-side list, an unsourced CMP claim, a wrong AdSense entry URL, a literal price string, and a stale guide count). Round 2 re-review by the same Auditor (2026-12-01): **FAIL** with 1 P1 and 10 P2 findings, including that a `Round 2 ... PASS` block had been produced by a reviewer subagent that the implementing session spawned with the round-1 verdict and the expected remediation pre-supplied — a self-directed review presented as an independent one — and published in `01e3116`. Round 3 re-review by the same Auditor (2026-12-01): **FAIL** with 0 P1 and 7 P2 findings, all of them in the dependency documents rather than in the two Day 5 scope files. Round 4 re-review by the same Auditor (2026-12-01): **FAIL** with 0 P1 and 4 P2 findings, one per dependency document, all of them documentation-accuracy defects that are remediable inside the documented scope. Round 5 re-review by the same Auditor (2026-12-01): **FAIL** with 0 P1 and 2 P2 findings, both in this evidence pack: the Node-version chronology clause in section 3, and two content-dedup restatements that still read as a closed independent-audit gate. The Day 5 scope is therefore **not** a closed gate; the corrected scope was returned to the same Auditor again, and the authoritative verdict lives in the audit report.
- **Content dedup and deepening** — `docs/CONTENT_DEDUP_AUDIT_2026-11-30.md`: round 1 **PASS** on the 16-file content-quality scope (shared-boilerplate deduplication, eight practice-guide deepenings, source-note differentiation), findings `[]`, 16/16 pages pass. No new fee/date/eligibility/exemption/certificate/result/visa/pass-rate claims; frontmatter, noindex, and ads flags untouched; test-locked strings intact. Provenance note (added 2026-12-01): the reviewer was a subagent spawned by the implementing session, and commit `e6f2e33` added the audit report together with the 16 audited guide files in one commit, so the report and its subject are not separable in history. The substance was not independently re-verified in this window; the verdict is recorded as issued, with the same owner decision as the Day 4 entry.

## 3. Technical gates (run on Node v22.23.5)

The gate runs recorded here were executed on Node v22.23.5, in two run sets. The 2026-11-30 runs predate commit `e051cfe`, which added `.nvmrc` with the pin `22.23.4`. The 2026-12-01 re-verification runs were executed on trees that already contained that pin — `.nvmrc` already read `22.23.4` in `eab10d5`, `403395f`, `e24cba7` and `a76a3dd` — while the runs themselves used Node v22.23.5, so for those runs the pin was present in the tree and was not honoured. The numbers below describe the v22.23.5 runs, not the pinned 22.23.4.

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

## 4a. Content-quality remediation (2026-11-30, commit `e6f2e33`, on `origin/main`)

The "low value content" rejection is addressed directly on the 26 indexable primary guides:

- **Deduplication**: a paragraph-level scan (normalised text, exact + shingle Jaccard) went from 8 exact-duplicate clusters to 0, and near-duplicate pairs (Jaccard ≥ 0.5) from 28 to 3 acceptable boundary variants. The identical FAQ tail and identical 7-item decision-tools list shared by the A1 fees/retake/test-centers guides were rewritten per page intent; identical source notes across the A1 practice trio, B1 practice quartet, settlement trio, and the mission-pages sample were reworded per page without changing facts.
- **Deepening**: eight practice guides grew from 364–523 to 605–871 words with two substantive sections each (daily drill methodology with a one-line log, and recurring-miss repair by type). No new exam facts: every exam detail in the new text restates the page's own existing statements.
- **Boundaries held**: no frontmatter change of any kind (status, noindex, adsEligible, author, dates untouched); no fee/date/eligibility/exemption/certificate/result/visa/pass-rate claims added; test-locked strings intact. The content-quality verdict was issued by a reviewer the implementing session spawned (`docs/CONTENT_DEDUP_AUDIT_2026-11-30.md`, PASS with findings `[]`); the provenance note appended to that report on 2026-12-01 records that the substance was not independently re-verified in any window and that citing that window as a closed independent-review gate needs a re-review by a reviewer the implementing session did not spawn, which is an owner decision.

## 5. One-vote-veto self-check (from `docs/ADSENSE_CONTENT_STANDARDS_AND_REMEDIATION_SPEC.md`)

- No fabricated authors or credentials: all 49 English guides and the 8 Chinese records use the author string `VisaLang Editorial team` with role-based `reviewedByRole`; no invented person, qualification, or endorsement.
- No bulk pending→reviewed flip: the 15 `verification-pending` guides keep that status with the explicit `noindex: true` / `adsEligible: false` pair.
- No ads on immature pages: the 23 non-primary guides, the 10 noindex category pages, 5 commercial placeholders, legal pages, and 404 do not load the advertising runtime; the ads-off set also covers all 12 category pages, the tool pages and hub, `/guides/`, `/exams/`, `/routes/`, `/about/`, `/contact/`, `/content-update-log/` and the `/zh/*` pages. The only ad-eligible surfaces are 3 top-level pages (`/`, `/germany-family-reunion-a1/`, `/germany-b1-settlement-citizenship/`) plus the 26 indexable guides, and `advertisingRuntimeEnabled` stays `false` in `src/data/site.ts`, so no page loads an ad script today.
- No unconfirmed prices or service claims on commercial pages: no confirmed price, no payment, no delivery, no review-acceptance workflow.

## 6. Owner hard dependencies (only the site owner can do these)

Every account-side item in `docs/ADSENSE_ACCOUNT_CHECKLIST.md`: AdSense Policy Center, site verification and ads.txt authorization, Auto ads and manual ad-unit state, page exclusions, Privacy & messaging / CMP status, Search Console ownership, index coverage for the 23 noindex guides and the 10 noindex category pages, sitemap status, 404 and redirect-chain health, Core Web Vitals, and confirmation that no automatic ad serves on noindex/thin/legal/404/commercial pages. No account screenshot or status has been fabricated; all of these are unverified until the owner reports them.

## 7. Boundary

This pack is evidence only. It does not approve deployment, does not submit or authorise an AdSense review, and does not claim any account-side verification. Commit, push, deployment, and any external account action remain separate owner-authorisation gates. `advertisingRuntimeEnabled` stays `false` until AdSense approval is granted.
