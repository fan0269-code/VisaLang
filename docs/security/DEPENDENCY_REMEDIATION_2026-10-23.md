# Dependency security remediation record

Checked: 2026-10-23

Commands: `npm audit --json`, `npm audit --package-lock-only --json`, `npm view`, `npm ls`, `npm pack`, `npm install`, and the repository verification commands listed below, run from the repository root against the official npm registry. No credentials, account data, production data, or deployment settings were captured.

## Baseline findings

A clean checkout of the baseline commit (`f29e165`) resolved `astro@7.1.1`. After `npm ci`, the official audit endpoint reported 9 vulnerable package entries: 1 critical, 8 high, and 0 low (`info: 0`, `low: 0`, `moderate: 0`, `high: 8`, `critical: 1`, `total: 9`). The same count was reproduced with `npm audit --package-lock-only --json` against the committed lockfile.

Entry-level counts are not stable between audit runs: an earlier in-place run on the same baseline reported 18 entries (1 critical, 16 high, 1 low). That figure was not reproducible after a clean `npm ci`, and it counted additional parent packages labelled through the same transitive advisories. This record uses the reproducible clean-install figure of 9 entries.

Direct `astro` advisories:

| Advisory range | Severity | Advisory |
| --- | --- | --- |
| `<7.2.8` | critical | [GHSA-26w7-cxv4-gfx2](https://github.com/advisories/GHSA-26w7-cxv4-gfx2) — remote code execution through AVIF image optimization |
| `<=7.2.3` | moderate | [GHSA-376h-93r7-7g6f](https://github.com/advisories/GHSA-376h-93r7-7g6f) — authorization bypass from a missing path-segment boundary check |
| `<7.3.2` | moderate | [GHSA-98hj-9722-w3j8](https://github.com/advisories/GHSA-98hj-9722-w3j8) — XSS through unescaped `<script>`/`<style>` content |
| `>=7.1.0 <=7.3.2` | low | [GHSA-mpr7-6m5w-76rw](https://github.com/advisories/GHSA-mpr7-6m5w-76rw) — arbitrary CSS injection in View Transitions |

The high entries were transitive build-time packages: `js-yaml`, `smol-toml`, `source-map-js`, `http-cache-semantics`, `svgo`, `sharp`, `devalue`, and `vite`. No runtime application dependency or executable application code is shipped to readers; the static site output is prebuilt HTML, CSS, and images.

## Remediation

| Package | Baseline | Remediated |
| --- | ---: | ---: |
| `astro` | `7.1.1` | `7.4.13` |
| `@astrojs/markdown-remark` | `7.2.1` | `7.3.4` |
| `@astrojs/sitemap` | `3.7.3` | `3.7.4` |
| `@astrojs/prism` | `4.0.2` | `4.1.0` |
| `sharp` | `0.35.3` | `0.35.5` |
| `svgo` | `4.0.2` | `4.1.0` |
| `vite` | `8.1.3` | `8.4.0` |
| `postcss` | `8.5.26` | `8.5.34` |
| `nanoid` | `3.3.18` | `3.3.20` |

Version selection (this bullet block records the 2026-10-23 selection; the actual 7.4.13 installation is recorded separately under "Post-change verification (2026-11-30)" below):

- `astro@7.4.13` is the current patched release. The recorded production runtime is Node `v22.23.5`, satisfying the `engines.node: >=22.23.4` floor. `astro@7.4.13` also clears the two npm advisories whose ranges include `7.4.1`: GHSA-mh32-jxcr-mh9f (npm severity low; range `astro <=7.4.4`, fixed in `7.4.5`) and GHSA-r3h5-4585-7x3w (npm severity moderate; range `astro >=5.14.3 <=7.4.6`, fixed in `7.4.7`). GHSA-r3h5-4585-7x3w is the `@astrojs/node` adapter image endpoint; this repository does not use that adapter. It is pinned exactly as `astro: 7.4.13` so a later `npm install` cannot pull a newer release without a reviewed change.
- `@astrojs/markdown-remark@7.3.4` is required by the Astro 7.4 peer range `^7.3.0`.
- `@astrojs/markdown-remark@7.3.4` declares the exact dependency `@astrojs/prism: 4.1.1`, which is not a range. `@astrojs/prism@4.1.1` declares `engines.node: >=22.23.4`, which the production runtime Node `v22.23.5` satisfies. Comparing the published tarballs of `4.1.0` and `4.1.1` with `npm pack` and `diff -r` shows the two versions differ only in their `version` and `engines.node` fields; no source, type, or dependency change. The package `overrides` entry therefore pins `@astrojs/prism` to `4.1.0` (Node `>=22.22.0`), kept as the conservative floor-compatible choice rather than a fix for any runtime incompatibility. npm resolves separate nested copies under each Markdown integration because the parent declares an exact version. No application code imports Prism directly. Removing the override would restore `4.1.1`, which is also compatible with the production runtime; the override is a deliberate version-pin decision, not a deployability constraint.
- Astro 7.4 no longer depends on `js-yaml`; the `js-yaml` tree is absent from the lockfile.

### 2026-11-30 addition: `path-to-regexp` high advisory

`npm audit --package-lock-only` on the pre-upgrade lockfile (`e780688`) reported one additional high advisory: `path-to-regexp` `6.1.0`, GHSA-9wv6-86v2-598j, "path-to-regexp outputs backtracking regular expressions", range `>=4.0.0 <6.3.0`. The direct devDependency moved from `6.1.0` to `6.3.0`, and the current lockfile audit reports zero vulnerabilities. Note: `@vercel/routing-utils@6.6.1` depends on `path-to-regexp 6.1.0` plus an alias `path-to-regexp-updated` to `6.3.0`, and its published `dist/superstatic.js` returns the `6.1.0` regexp. `6.3.0` is therefore not the release Vercel returns; all 37 `vercel.json` redirect sources compiled identically under `6.1.0` and `6.3.0` (strict, sensitive, delimiter `/`), so the test fixture remains representative of what Vercel returns.

## Post-change verification (2026-11-30)

The section below records the actual installation of the `astro@7.4.13` pin on 2026-11-30; the "Post-change verification (2026-10-23)" section underneath remains the record of the earlier `7.4.1`-era selection and is not re-labelled as this pin's evidence.

- `npm audit --json`: exit `0`, `info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0`, `total: 0`
- Lockfile resolutions confirmed with `npm ls`: `astro@7.4.13`, `@astrojs/markdown-remark@7.3.4`, `@astrojs/sitemap@3.7.4`, `@astrojs/prism@4.1.0` (overridden), `sharp@0.35.5`, `svgo@4.1.0`, `vite@8.4.0`, `postcss@8.5.34`, `nanoid@3.3.20`
- `npm ci`: exit `0`, 333 packages added and 334 audited, no engine warnings, on Node `v22.23.5`
- `npm test`: exit `0`, the entry suite plus 28 required suite files passed
- `npm run launch-check`: exit `0`, 97 pages built, 46/46 checks passed, `READY`
- `for f in deploy/*.sh; do bash -n "$f" || exit; done`: exit `0`
- `git diff --check`: exit `0`

## Post-change verification (2026-10-23)

- `npm audit --json`: exit `0`, `info: 0`, `low: 0`, `moderate: 0`, `high: 0`, `critical: 0`, `total: 0`
- Lockfile resolutions confirmed with `npm ls`: `astro@7.4.13`, `@astrojs/markdown-remark@7.3.4`, `@astrojs/sitemap@3.7.4`, `@astrojs/prism@4.1.0` (overridden), `sharp@0.35.5`, `svgo@4.1.0`, `vite@8.4.0`, `postcss@8.5.34`, `nanoid@3.3.20`
- `npm ci`: exit `0`, 324 packages added and 325 audited, no engine warnings
- `npm test`: exit `0`, all 25 regression suites passed
- `npm run launch-check`: exit `0`, 101 pages built, 46/46 checks passed, `READY`
- `for f in deploy/*.sh; do bash -n "$f" || exit; done`: exit `0`
- `git diff --check`: exit `0`

## Boundary

This record is dependency evidence only. It is not a commit, push, deployment, production approval, or owner approval. The project rules require a separate explicit owner authorization for any commit, push, deployment, or external action, and the independent Auditor verdict is recorded separately.
