# Search Console indexing action list — 2026-11-30

Purpose: owner-side Search Console steps to recover indexing after the "low value content" rejection. Evidence (2026-11-30): 8 pages indexed, 127 not indexed (30 noindex = expected, 29 historical 5xx = self-healed, 35 "Crawled - currently not indexed" = core problem, 20 canonical merges, 6 redirects, 7 discovered-not-crawled). All 53 sitemap URLs currently return HTTP 200. This list is evidence and instructions only; it does not authorise an AdSense resubmission.

## Step 1 — confirm what the 35 "Crawled - currently not indexed" pages are

In Search Console → 编制索引 → 网页 → click the row 「已抓取 - 尚未编入索引」 (35 pages). Check whether the URLs are the primary guides below. If they are mostly legacy/dead URLs instead, the situation is less severe and Step 3 still applies to the primary guides.

## Step 2 — submit / confirm the sitemap

左侧「站点地图」: confirm `sitemap-index.xml` is submitted with status 成功. If never submitted, paste `sitemap-index.xml` and submit. (The site serves `/sitemap-index.xml` 200 and `robots.txt` points to it; `/sitemap.xml` is a 404 and must not be submitted.)

## Step 3 — request indexing, batch 1 (10 URLs, daily quota)

Use 网址检查 → paste URL → 请求编入索引. These are the deepened or hub pages, highest priority:

```
https://visalang.org/guides/goethe-a1-listening-practice/
https://visalang.org/guides/goethe-a1-speaking-topics/
https://visalang.org/guides/goethe-a1-writing-practice/
https://visalang.org/guides/goethe-b1-listening-deep-dive/
https://visalang.org/guides/goethe-b1-speaking-topics/
https://visalang.org/guides/goethe-b1-writing-assessment/
https://visalang.org/guides/goethe-b1-mock-exam-routine/
https://visalang.org/guides/goethe-b1-fees-and-booking/
https://visalang.org/germany-family-reunion-a1/
https://visalang.org/germany-b1-settlement-citizenship/
```

Record for each: requested date and the result Google reports (e.g. "Indexing requested").

## Step 4 — request indexing, batch 2 (next day, remaining primary guides)

If batch 1 succeeds (pages move to indexed within ~1–2 weeks), continue with the remaining primary guides:

```
https://visalang.org/guides/german-family-reunion-language-requirement/
https://visalang.org/guides/german-a1-documents-checklist/
https://visalang.org/guides/german-a1-exam-booking-timeline/
https://visalang.org/guides/german-a1-family-reunion-faq/
https://visalang.org/guides/goethe-a1-germany-family-reunion/
https://visalang.org/guides/goethe-a1-30-day-study-plan/
https://visalang.org/guides/goethe-a1-pre-booking-checklist/
https://visalang.org/guides/goethe-a1-retake-policy/
https://visalang.org/guides/goethe-a1-fees-by-country/
https://visalang.org/guides/goethe-a1-test-centers/
https://visalang.org/guides/goethe-a1-vs-telc-a1/
https://visalang.org/guides/germany-b1-citizenship-language-proof/
https://visalang.org/guides/germany-b1-leben-in-deutschland-and-language-proof/
https://visalang.org/guides/germany-b1-settlement-citizenship-checklist/
https://visalang.org/guides/germany-b1-settlement-citizenship-timeline/
https://visalang.org/guides/goethe-b1-germany-settlement-work/
https://visalang.org/guides/goethe-b1-study-plan/
https://visalang.org/guides/goethe-b1-vs-telc-b1/
```

## Step 5 — also request the tool pages

Tool pages are intentionally indexable and carry real interactive value:

```
https://visalang.org/tools/route-finder/
https://visalang.org/tools/checklist-generator/
https://visalang.org/tools/timeline-calculator/
https://visalang.org/tools/exam-comparison/
```

## Step 6 — watch for 2 weeks, then decide

- If ≥ 6 of batch 1 become indexed: new content passes the quality bar; proceed with batch 2 and keep a weekly update cadence.
- If batch 1 stays "Crawled - currently not indexed" after 2+ weeks: content depth is still insufficient; a bigger differentiation pass is needed before any AdSense resubmission.
- AdSense resubmission makes sense only when the index count recovers to roughly 40+ of the 53 sitemap URLs.

## Boundary

This list is repository-side evidence plus owner instructions. The agent cannot and must not operate the owner's Search Console or AdSense account. Request-indexing outcomes are reported by the owner; none are fabricated. An AdSense resubmission remains a separate owner gate, and approval cannot be guaranteed.
