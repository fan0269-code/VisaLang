# VisaLang AdSense 站长账户操作清单（Day 5）

日期：2026-11-30
适用对象：网站站长（账户持有人）
执行者：站长本人在自己的浏览器中登录 Google 账户操作
仓库侧配套文件：`docs/ADSENSE_CONTENT_STANDARDS_AND_REMEDIATION_SPEC.md` 第 13.4 节（窗口 E）、`docs/TASK_LOG.md`

## 0. 本清单的定位和边界

- 本清单是**操作指引**，不是结果记录。每一项都需要站长本人在 AdSense / Search Console 后台完成后，把实际看到的状态回报。
- Agent 侧不能代替站长操作账户，不索取也不接受密码、验证码、OAuth 授权或任何凭证。
- 清单中出现的“预期看到什么”描述的是**应当成立的状态**，不是已核验的结果。未经站长回报或截图确认的内容，不得写成“已通过”。
- 整改只能降低明显风险，**不能保证 AdSense 复审通过**。最终是否通过由 Google 决定。
- 复审提交（重新提交审核）不在本清单范围内。提交需要站长单独授权，并放在 Day 6 证据包之后。
- 仓库侧当前状态：`advertisingRuntimeEnabled: false`（`src/data/site.ts`）。广告脚本不加载，站长在审核通过前不要开启。

## 1. 仓库侧与公网现状（Agent 已核对，供站长对照）

以下为 2026-11-30（UTC）由 Agent 只读核对的结果，作为站长在后台对照的基线。

| 项目 | 观测结果 | 观测方式 |
| --- | --- | --- |
| 站点首页 | HTTP 200 | `curl -sI https://visalang.org/` |
| `ads.txt` | HTTP 200，内容与仓库 `public/ads.txt` 一致 | `curl -s https://visalang.org/ads.txt` |
| `robots.txt` | HTTP 200，含 `Sitemap: https://visalang.org/sitemap-index.xml` | `curl -s https://visalang.org/robots.txt` |
| sitemap | `sitemap-index.xml` 200；`sitemap-0.xml` 200，含 53 条 URL。其中 23 篇 noindex 指南与 10 个 noindex 分类页不在列；`/guides/category/germany-a1/`、`/guides/category/germany-b1/` 在列且可索引；工具页也在列 | `curl -s https://visalang.org/sitemap-0.xml` |
| `www` 跳转 | 301 → `https://visalang.org/` | `curl -sI https://www.visalang.org/` |
| 404 页 | 404 且 `noindex,follow`。注意：404 页面同样输出 `noindex,follow`，所以只查 robots 标签会把 404 误判为通过，务必同时看 HTTP 状态码 | `curl -s -o /dev/null -w "%{http_code}\n" https://visalang.org/不存在的路径/` |
| 广告脚本 | 抽查页面未出现 `googlesyndication` / `adsbygoogle` | `curl -s <页面> \| grep -c adsbygoogle` |
| noindex 指南 | 共 23 篇（15 篇 `verification-pending` + 8 篇 `starter-overview`）渲染为 `noindex,follow`；本次逐页 curl 抽验了其中 13 篇，完整清单见 6.5 | 逐页抓取 `<meta name="robots">` |
| noindex 分类页 | 共 10 个（8 个国家分类页 + `/guides/category/germany-testdaf/`、`/guides/category/germany-telc/`）；均 HTTP 200 且渲染 `noindex,follow`，不在 sitemap 中。`/guides/category/germany-a1/` 与 `/guides/category/germany-b1/` 可索引且在 sitemap 中 | 逐页抓取 + sitemap 比对 |
| 本地门禁 | `npm test` 全套通过；`npm run launch-check` 46/46，READY | 本地执行 |

`ads.txt` 中的发布商 ID 是仓库既有文件 `public/ads.txt` 的原文，**不是本清单生成或推测的**。站长需要自行在 AdSense 后台核对它与账号显示的发布商 ID 是否一致（见 3.2）。

分类页的真实路径是 `/guides/category/<slug>/`，共 12 个分类页，其中 10 个是 noindex（8 个国家分类页，加上内容全部 noindex 的 `germany-testdaf` 与 `germany-telc`）。顶层 `/uk/`、`/canada/` 这类路径返回 404；因为 404 页面也输出 `noindex,follow`，只看 robots 标签会误判。第 8 节的命令会同时打印 HTTP 状态码。

## 2. Google AdSense — 政策中心（Policy Center）

### 2.1 查看政策状态

- [ ] **操作入口**：登录后从 AdSense 左侧导航进入“政策（Policy）”→“政策中心（Policy Center）”。控制台域名下的控制台路径形如 `https://adsense.google.com/adsense/home`（2026-11-30 核对：未登录访问会 302 跳转到登录页 `…/adsense/login?continue=…`；该域下未登录的 `/adsense/*` 路径一律这样跳转，因此该 URL 只能证明域名与登录路由，具体菜单位置请以登录后的左侧导航为准；不要用 `https://adsense.google.com/home/`，该路径返回 404）。官方说明：`https://support.google.com/adsense/answer/9485926`（Overview of the Policy center）。注意：`adreview.google.com` 是 Google Ads（广告主）控制台的审核页，不是 AdSense 政策中心的入口。
- **预期看到什么**：政策中心列出该账号下的**政策问题（policy issues）**、**监管问题（regulatory issues）**与**广告主偏好（advertiser preferences）**条目，以及广告投放状态（广告服务是否被暂停等）。这些类别来自 Google 官方说明 `https://support.google.com/adsense/answer/9485926`（2026-11-30 核对）。账号整体状态以站长实际看到的文字为准，本清单不预设具体措辞。
- **通过标准**：政策中心没有任何标记为“需要修复 / 违规 / Action required / Rejected”的条目；也没有任何处于“部分完成”的待办。
- **发现问题怎么办**：先不要重新提交。截图记录违规类型、涉及的具体页面 URL、提示的整改方向，逐条写进第 7 节的自检表，再回到仓库逐项处理。

### 2.2 历史被拒原因的针对性整改说明

- [ ] **操作入口**：AdSense 首页 → “网站（Sites）”或“账户（Account）” → 历史申请记录；被拒原因通常显示在账户首页的通知/消息中心，或在“网站”列表中该站点旁的说明。
- **预期看到什么**：能看到此前因“低价值内容（Low Value Content）”被拒的记录，或对应的站点状态为“已拒绝 / Rejected / Needs review”。
- **通过标准**：被拒原因已被逐条对应到本清单第 7 节的一票否决项自检，且每一项都有“仓库侧证据路径 + 处理结果”。
- **发现问题怎么办**：不要只写一句“内容已优化”。按被拒原因逐条对应：哪一个页面/哪一类页面曾经存在哪一类问题（例如模板化、重复页、未完成页面挂广告、作者身份不可信、商业页写死价格），现在改成什么状态，证据在哪个文件或哪条公网检查结果里。复审请求流程见 `https://support.google.com/adsense/answer/7003627`（Fix policy issues that affect ad serving）。

> 提交复审时，Google 可能要求说明整改内容。请在本节下方直接写出可提交给 Google 的整改说明草稿，由站长最终定稿。

## 3. Google AdSense — 站点状态与 ads.txt

### 3.1 站点验证状态

- [ ] **操作入口**：AdSense → 左侧“网站（Sites）”→ 找到 `visalang.org`。
- **预期看到什么**：站点列表中 `visalang.org` 存在，状态为“已验证 / Ready / Needs attention”中的某一种明确标注。
- **通过标准**：站点状态不是“未验证 / Not verified / Action required”；如果仍是被拒或待处理，记录准确状态文字。站点状态说明见 `https://support.google.com/adsense/answer/12170222`（Check the status of your AdSense sites）。
- **发现问题怎么办**：若显示“未验证”，按 AdSense 的提示选择验证方式（向 DNS 添加 TXT 记录，或在首页放置 meta 标签）。DNS 变更属于站长账户操作，Agent 不代做；完成后回到本项重新勾选。

### 3.2 ads.txt 状态与公网一致性

- [ ] **操作入口**：AdSense → “网站”→ 选中 `visalang.org` → “广告设置 / Ad settings”或账户级“诊断（Diagnostics）→ ads.txt”；不同界面版本位置不同，可用 AdSense 帮助搜索 “ads.txt status”。官方说明：`https://support.google.com/adsense/answer/12171612`（Ads.txt guide）。
- **预期看到什么**：ads.txt 状态显示为“已找到 / Authorized / 已授权”（或英文 Authorized/Found）。
- **通过标准**：后台显示 ads.txt 有效；并且后台记录的发布商 ID 与 `https://visalang.org/ads.txt` 中的 `google.com, pub-..., DIRECT, ...` 行一致。
- **发现问题怎么办**：先跑第 8 节的 curl 命令确认公网文件确实可访问且内容一致。如果公网正常但后台仍未更新，按 Google 官方说明处理：`https://support.google.com/adsense/answer/12171612`（Ads.txt guide，2026-11-30 核对）写明，ads.txt 的改动“可能需要几天才会在 AdSense 中体现，最长可达一个月”。请按这个时间窗复查并记录复查日期与结果。如果内容不一致，以 AdSense 后台显示的 ID 为准，请把差异回报给 Agent，不要自行猜测修改。

## 4. Google AdSense — Auto Ads 与广告位

### 4.1 Auto ads 开关状态

- [ ] **操作入口**：AdSense → 左侧“广告（AdSense）”→ “Auto ads”，每个网站名称右侧有开关；顶部“网站”标签下也可能有站点级 Auto ads 状态。官方说明：`https://support.google.com/adsense/answer/9261307`（Set up Auto ads on your site）。
- **预期看到什么**：所有站点的 Auto ads 开关为关闭（Off）。本站在审核通过前不应有自动广告投放。
- **通过标准**：Auto ads 对 `visalang.org` 为关闭状态，且账号内没有新建的手动广告单元（Ad unit）处于投放中。
- **发现问题怎么办**：关闭 Auto ads，并暂停任何“Active / 已生效”的广告单元；记录关闭前的状态截图。这属于账户设置变更，只能由站长本人执行，Agent 不代改。

### 4.2 页面排除（Page exclusions）

- [ ] **操作入口**：AdSense → “广告”→ “Auto ads”→ 选中站点 → “页面排除 / Page exclusions”。官方说明：`https://support.google.com/adsense/answer/2782667`（AdSense guide to allow and block ads on your site）。
- **预期看到什么**：当前没有针对 `visalang.org` 的排除规则（因为 Auto ads 本就不投放，排除列表可以是空的）。若已有排除项，列出具体 URL。
- **通过标准**：若 Auto ads 保持关闭，则不依赖排除列表兜底；但排除列表应与下面的仓库规则一致，作为第二层保险。
- **发现问题怎么办**：如果站长决定在审核通过后开启 Auto ads，请先在此处排除下面第 4.3 节列出的全部“广告关闭”路径（仓库规则见第 7 节），再开启开关。仓库当前的广告资格集合很小：只有 3 个顶层页面（`/`、`/germany-family-reunion-a1/`、`/germany-b1-settlement-citizenship/`）和 26 篇可索引指南；其余页面全部不加载广告。

### 4.3 仓库侧对应事实（供站长核对，不需改动）

- 仓库当前不加载广告脚本：`src/layouts/BaseLayout.astro` 中的广告脚本由 `site.advertisingRuntimeEnabled` 总开关控制，该值为 `false`。页面级 `enableAds` 只是“未来可投放表面”的标记。
- **广告资格集合（仓库侧）**：只有 3 个顶层页面（`src/pages/index.astro`、`src/pages/germany-family-reunion-a1.astro`、`src/pages/germany-b1-settlement-citizenship.astro`，均为 `enableAds={true}`）和 26 篇指南（`src/layouts/GuideLayout.astro` 的判定为 `primaryDiscoveryEligible && enableAds !== false`；`primaryDiscoveryEligible` 由 `isGuidePrimaryDiscoveryEligible` 判定，即 `sourceReviewStatus === 'reviewed'` 且状态为 `complete-route` 或 `core-route`，并且 `noindex !== true`，共 26 篇；其 `adsEligible` 前置字段默认 true 且未被显式关闭）。这 29 个表面是未来开启广告运行时后唯一可能加载广告脚本的位置。
- **广告关闭集合（仓库侧，其余全部）**：全部 12 个分类页（`src/pages/guides/category/[category].astro` 统一 `enableAds={false}`）、`/guides/`、`/exams/`、`/routes/`、`/about/`、`/contact/`、`/content-update-log/`、`/zh/` 及全部 `/zh/*` 页面、`/tools/` 与 5 个工具页（`src/layouts/ToolLayout.astro`）、Privacy/Cookie/Terms/Editorial Policy/Affiliate Disclosure、404、5 个商业占位页、23 篇带 `noindex: true` / `adsEligible: false` 的指南（15 篇 `verification-pending` + 8 篇 `starter-overview`）。这些页面多数是刻意可索引的（工具页、`/about/`、`/exams/`、`/routes/`、`/guides/`、`/zh/*` 等），但都不加载广告。
- **通过标准**：广告关闭集合里的每个页面都不加载广告运行时；即使某页面可索引、可进入 sitemap，也不代表它具备广告资格。同时 `advertisingRuntimeEnabled` 保持 `false`，且审核通过前不新增广告位。

## 5. Google AdSense — 隐私与消息（Privacy & messaging / CMP）

- [ ] **操作入口**：AdSense → 左侧“隐私与消息（Privacy & messaging）”→ “隐私设置 / Privacy settings”与“消息 / Messaging”。官方说明：`https://support.google.com/adsense/answer/10924669`（About Privacy & messaging）。
- **预期看到什么**：
  - 在广告尚未投放、且站点代码不含 CMP 的情况下，“Privacy & messaging”中与欧洲法规同意消息相关的状态应显示为“未设置 / Not set up”或类似的无生效消息状态。
  - “消息 / Messaging”页不应有正在展示的、描述“本站正在投放广告”的同意横幅文案。
- **通过标准**：后台的同意消息状态与仓库事实一致——站点代码不加载同意消息，`/privacy-policy/` 与 `/cookie-policy/` 均明确写明“未加载广告运行时、未加载同意消息”。若后台显示存在已生效的同意消息或已投放广告，则与仓库事实冲突。
- **发现问题怎么办**：
  - 如果后台显示“同意消息已生效”而仓库没有 CMP：说明账号侧与站点状态不一致。请记录该状态截图，并确认站点上是否真的向访客显示了横幅。
  - 如果站长准备在审核通过后投放广告：按 Google 的公开政策，Google 产品要求在 EEA、英国和瑞士向终端用户作出相应披露。这里包含两项不同的义务：① 就 cookie 或其他本地存储的使用，在法律要求的情况下取得同意；② 就广告个性化所涉个人数据的收集、共享与使用，取得同意。原文中的 “where legally required” 只限定第 ① 项，不限定第 ② 项。官方来源（2026-11-30 核对）：`https://www.google.com/about/company/user-consent-policy.html`（EU user consent policy）、`https://support.google.com/adsense/answer/10961068`（About European regulations messages）、`https://support.google.com/adsense/answer/10960768`（Create a European regulations message）、`https://support.google.com/adsense/answer/10207733`（How IAB requirements affect European regulations messages）。Google 的说明写明：无论站长使用哪一家 CMP，只要用 IAB Europe TCF 框架创建欧洲法规消息，就需满足 IAB Europe 的相应要求——即 CMP 供应商不止一家。
  - 在 AdSense 的 “Privacy & messaging” 里可以创建“European regulations message”（面向合格的 EEA / UK 用户）；同时 `privacy-policy/` 与 `/cookie-policy/` 的描述必须同步更新为实际生效状态。这两件事必须一起做，且需要站长明确授权仓库改动范围。本清单不预先承诺具体法律合规结论，也不代替法律意见。

## 6. Google Search Console

### 6.1 站点所有权验证

- [ ] **操作入口**：`https://search.google.com/search-console` → 左上角属性下拉 → 添加属性（网址前缀或域名）。
- **预期看到什么**：属性列表中存在 `visalang.org`（域名属性或网址前缀属性均可），验证状态为“已验证”。
- **通过标准**：属性存在且已验证；站点当前没有“所有权已失效”提示。
- **发现问题怎么办**：若不存在，用 DNS TXT 记录添加 `google-site-verification`（域名属性）或在首页放 meta 标签（网址前缀属性）。DNS 与首页改动分别属于站长账户操作和仓库改动，需要站长单独授权；Agent 不代做，也不在清单里预填任何验证令牌。

### 6.2 索引覆盖与 noindex 状态

- [ ] **操作入口**：Search Console → 左侧“索引 / Indexing”→“页面 / Pages”（旧版称“网址检查 / URL Inspection”）。官方说明：`https://support.google.com/webmasters/answer/7440203`（Page indexing report）、`https://support.google.com/webmasters/answer/9012289`（URL Inspection tool）。
- **预期看到什么**：
  - 已编入索引的 URL 中，不包含第 6.5 节列出的 23 篇 noindex 指南和 10 个 noindex 分类页；
  - 抽查任意一个 noindex URL（用“网址检查”输入具体路径），结果显示“已编入索引：否 / Indexed: No”，并显示 `noindex` 元标签。
- **通过标准**：23 篇指南 + 10 个分类页在索引报告中不被计为已编入索引；且公网 HTML 的 `<meta name="robots">` 确为 `noindex,follow`（Agent 已用 curl 抽验 13 篇指南与 10 个分类页，站长可按第 8 节命令复验全部 23 篇指南与 12 个分类页）。
- **发现问题怎么办**：若某页被索引，先确认页面是否真的输出了 `noindex`；如果已输出但仍被索引，属于历史残留，请在“网址检查 → 移除 / Request removal”中提交移除请求，并记录该 URL。官方说明：`https://support.google.com/webmasters/answer/7479439`（Remove information on your website from Google）。noindex 页面不得使用“请求编入索引 / Request indexing”，也不要为了索引覆盖率把 noindex 页面改成可索引。

### 6.3 Sitemap

- [ ] **操作入口**：Search Console → 左侧“索引 / Indexing”→“站点地图 / Sitemaps”。官方说明：`https://support.google.com/webmasters/answer/7451001`（Sitemaps report）。
- **预期看到什么**：已提交的 `https://visalang.org/sitemap-index.xml` 状态为“已读取 / Success”；最后读取时间不是很久以前。
- **通过标准**：sitemap 状态为成功读取；报告中不出现“提交的 URL 包含 noindex 页面”之类的错误提示。
- **发现问题怎么办**：若状态为“错误”，按报错信息处理（常见为 robots.txt 中的 Sitemap 行、或 4xx/5xx URL）。修复后点击“重新提交”，并记录时间。注意：sitemap 只提交可索引页面，noindex 页面本来就不应出现在里面。

### 6.4 404、重定向链与核心网页指标

- [ ] **操作入口**：Search Console → “网址检查 / URL Inspection”→ 选中任意已索引 URL → 查看“索引 / Indexing”与“网页体验 / Page experience”；核心指标看左侧“网页体验 / Core Web Vitals”→“概览 / Overview”。官方说明：`https://support.google.com/webmasters/answer/9205520`（Core Web Vitals report）。
- **预期看到什么**：
  - 没有大量“已发现但未编入索引（Discovered – currently not indexed）”的批量积压；
  - 核心网页指标（LCP / INP / CLS）没有红色“不佳 / Poor”失败项；
  - 抽查 3–5 个旧 `.html` 或旧路径，确认是单跳 301 而不是多跳重定向链。
- **通过标准**：404 与重定向类问题数量属于正常范围，核心网页指标没有红色失败项。
- **发现问题怎么办**：把具体 URL 与问题类型回报给 Agent；重定向链的修复会涉及 `vercel.json` / `public/_redirects`，属于仓库改动范围，需要单独授权后才能修改。

### 6.5 需要确认“未被索引”的页面清单（23 篇指南 + 10 个分类页）

- [ ] **23 篇 noindex 指南**（15 篇 `verification-pending` + 8 篇 `starter-overview`）：
  - `verification-pending`（15 篇）：`cils-b1-cittadinanza-for-italian-citizenship`、`cils-vs-celi-vs-plida-for-italian-citizenship`、`dele-a2-ccse-spanish-citizenship`、`dele-levels-spanish-citizenship`、`delf-b1-b2-french-work-study`、`dutch-inburgering-a2-b1-for-integration-and-citizenship`、`ielts-ukvi-uk-visa`、`languagecert-selt-uk-visa`、`portuguese-ciple-a2-for-citizenship-and-residence`、`portuguese-language-for-golden-visa-and-citizenship`、`staatsexamen-nt2-for-work-and-higher-education`、`tcf-canada-vs-tef`、`tcf-irn-french-residence`、`tef-canada-immigration`、`yki-finnish-citizenship`
  - `starter-overview`（8 篇）：`telc-b1-b2-exam-format-and-preparation`、`telc-b1-b2-fees-and-test-centers`、`telc-b1-b2-germany-work-nursing`、`telc-vs-goethe-for-german-visa`、`testdaf-germany-university-admissions`、`testdaf-levels-and-scoring`、`testdaf-preparation-and-practice`、`testdaf-vs-goethe-dsh`
- [ ] **10 个 noindex 分类页**：8 个国家分类页 `/guides/category/uk/`、`/guides/category/canada/`、`/guides/category/italy/`、`/guides/category/spain/`、`/guides/category/france/`、`/guides/category/finland/`、`/guides/category/netherlands/`、`/guides/category/portugal/`，加上 `/guides/category/germany-testdaf/`、`/guides/category/germany-telc/`（这两个分类下的指南全部 noindex，分类页因此也被判为不可索引）。顶层 `/uk/` 这类路径不是分类页（返回 404，404 页同样输出 `noindex,follow`），核对时必须看 HTTP 状态码。可索引的分类页只有 `/guides/category/germany-a1/` 与 `/guides/category/germany-b1/`，这两个在 sitemap 中属于正常收录项。
- **通过标准**：以上 33 个 URL 在索引报告中均不被计为已编入索引。

## 7. 重新提交前的最终自检（一票否决项）

对每一项打勾。“通过”必须有具体证据（文件路径、测试输出或公网检查结果），不能只写“已处理”。

- [ ] **未编造作者、审阅人或资质**：全部 49 篇指南的作者字段统一为 `VisaLang Editorial team`，`reviewedByRole` 是角色名而非个人姓名；页面不声称官方认可、人工审批或人工复核以外的资质。检查路径：`src/content/guides/*.md` 前置字段、`/about/`、`/editorial-policy/`。
- [ ] **未批量把 pending 翻成 reviewed**：15 篇 `contentStatus: "verification-pending"` 指南仍然保持 pending 状态，并保留 `noindex: true` / `adsEligible: false`。这些页面的 `sourceReviewStatus: "reviewed"` 指的是“来源复核状态”，与页面成熟度状态是两个字段，不得互相覆盖。检查路径：`src/content/guides/*.md`、`docs/MANUAL_SPOT_CHECK_2026-11-30.md`。
- [ ] **未成熟页面不挂广告，且不在 sitemap 中**：15 篇 pending 指南 + 8 篇 `starter-overview` 指南 + 10 个 noindex 分类页（`/guides/category/<slug>/`）+ 5 个商业占位页 + 404 + 所有法律页，均不加载广告运行时，且都不在 sitemap 中。检查路径：`src/layouts/GuideLayout.astro`、`src/layouts/BaseLayout.astro`、`src/components/products/CommercialPageShell.astro`、`tests/adsense-risk-exposure.test.js`。
- [ ] **广告关闭集合与第 4.3 节完全一致**：广告运行时关闭时，站点上不加载广告脚本的页面集合应与第 4.3 节列出的“广告关闭集合”逐条对应：全部 12 个分类页、`/guides/`、`/exams/`、`/routes/`、`/about/`、`/contact/`、`/content-update-log/`、`/zh/` 及全部 `/zh/*`、`/tools/` 与 5 个工具页、Privacy/Cookie/Terms/Editorial Policy/Affiliate Disclosure、404、5 个商业占位页、23 篇 noindex 指南。只有第 4.3 节列出的 3 个顶层页面与 26 篇可索引指南属于广告资格集合；集合外的任何页面出现广告脚本即为不合格。检查路径：`src/layouts/GuideLayout.astro`、`src/layouts/ToolLayout.astro`、`src/layouts/BaseLayout.astro`、`src/data/site.ts`。
- [ ] **工具页不挂广告，但刻意可索引**：工具页与工具 hub（`/tools/` 及 5 个工具页）使用 `enableAds={false}`，不加载广告运行时；同时它们是刻意可索引的，出现在 sitemap 中，robots 为可索引。工具页在 sitemap 里不等于具备广告资格，不要把它误判为违规，也不要为了统一而把工具页改成 noindex。检查路径：`src/layouts/ToolLayout.astro`、`src/pages/tools/index.astro`、`dist/sitemap-0.xml`。
- [ ] **商业页没有虚假价格**：商业占位页与定价页把价格标为**未确认**——`/pricing/` 显示 “Price to be confirmed”，产品页与 `/route-review/` 显示等效的“价格与交付条款尚未确认、不能收款、不能交付”表述（各页措辞不完全相同）。核查时按语义核对，不要只按单一字符串核对。定价页写明在价格、货币、税费、退款与交付方式确认前不展示付费价格。检查路径：`src/data/commercial-offers.ts`、`src/pages/pricing.astro`、`src/pages/products/*.astro`、`src/pages/route-review.astro`。
- [ ] **广告运行时仍是关闭状态**：`src/data/site.ts` 中 `advertisingRuntimeEnabled: false`。
- [ ] **公网与本地预期一致**：首页、sitemap、robots.txt、ads.txt、404、法律页、分类页、pending 指南的公网状态与仓库预期一致（可用第 8 节命令复验）。
- [ ] **窗口 E 账户侧检查已由站长完成并回报**（对照规范 13.4，共六项）：① AdSense Policy Center；② 站点状态与 ads.txt；③ Auto ads 开关与页面排除（页面级限制）；④ Privacy & messaging（CMP 状态）；⑤ Search Console（所有权、索引覆盖、sitemap、CWV）；⑥ 确认自动广告没有投放在 noindex 页面、薄页、法律页、404 或商业占位页上。

**只有以上全部为“是”，才进入 Day 6 证据包与最终门禁检查。是否提交复审仍由站长单独决定。**

## 8. 站长快速复验命令（Day 5 公网结果复现）

在终端逐条执行。这些命令只读，不会修改站点。**每条都同时打印 HTTP 状态码**：404 页面同样输出 `noindex,follow`，只看 robots 标签会把 404 误判为通过。

```bash
# 1. 基础可达性
curl -s -o /dev/null -w "root:%{http_code}\n" https://visalang.org/
curl -s -o /dev/null -w "ads.txt:%{http_code}\n" https://visalang.org/ads.txt
curl -s -o /dev/null -w "robots:%{http_code}\n" https://visalang.org/robots.txt
curl -s -o /dev/null -w "sitemap-index:%{http_code}\n" https://visalang.org/sitemap-index.xml
curl -s -o /dev/null -w "privacy:%{http_code}\n" https://visalang.org/privacy-policy/
curl -s -o /dev/null -w "cookie:%{http_code}\n" https://visalang.org/cookie-policy/

# 2. www 跳转到主域
curl -s -o /dev/null -w "www:%{http_code} %{redirect_url}\n" https://www.visalang.org/

# 3. ads.txt 内容（确认与 AdSense 后台的发布商 ID 一致）
curl -s https://visalang.org/ads.txt

# 4. 404 页面：状态码应为 404（robots 标签同为 noindex,follow）
curl -s -o /dev/null -w "404:%{http_code}\n" https://visalang.org/this-page-does-not-exist-xyz/
curl -s https://visalang.org/this-page-does-not-exist-xyz/ | grep -o 'name="robots" content="[^"]*"' | head -1

# 5. 广告脚本不应出现在页面中（输出应为 0）
curl -s https://visalang.org/ | grep -c "adsbygoogle"
curl -s https://visalang.org/guides/tcf-irn-french-residence/ | grep -c "adsbygoogle"
curl -s https://visalang.org/tools/route-finder/ | grep -c "adsbygoogle"

# 6. 23 篇 noindex 指南：状态码应为 200，robots 应为 noindex,follow
for s in cils-b1-cittadinanza-for-italian-citizenship cils-vs-celi-vs-plida-for-italian-citizenship dele-a2-ccse-spanish-citizenship dele-levels-spanish-citizenship delf-b1-b2-french-work-study dutch-inburgering-a2-b1-for-integration-and-citizenship ielts-ukvi-uk-visa languagecert-selt-uk-visa portuguese-ciple-a2-for-citizenship-and-residence portuguese-language-for-golden-visa-and-citizenship staatsexamen-nt2-for-work-and-higher-education tcf-canada-vs-tef tcf-irn-french-residence tef-canada-immigration yki-finnish-citizenship telc-b1-b2-exam-format-and-preparation telc-b1-b2-fees-and-test-centers telc-b1-b2-germany-work-nursing telc-vs-goethe-for-german-visa testdaf-germany-university-admissions testdaf-levels-and-scoring testdaf-preparation-and-practice testdaf-vs-goethe-dsh; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://visalang.org/guides/$s/")
  meta=$(curl -s "https://visalang.org/guides/$s/" | grep -o 'name="robots" content="[^"]*"' | head -1)
  echo "$s => $code | $meta"
done

# 7. 12 个分类页：真实路径是 /guides/category/<slug>/，状态码应为 200
#    其中 10 个应渲染 noindex,follow 且不在 sitemap 中；germany-a1 与 germany-b1 应渲染 index,follow 且在 sitemap 中
for c in germany-a1 germany-b1 germany-testdaf germany-telc uk canada italy spain france finland netherlands portugal; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "https://visalang.org/guides/category/$c/")
  meta=$(curl -s "https://visalang.org/guides/category/$c/" | grep -o 'name="robots" content="[^"]*"' | head -1)
  in_sitemap=$(curl -s https://visalang.org/sitemap-0.xml | grep -o "guides/category/$c/" | wc -l | tr -d ' ')
  echo "$c => $code | $meta | in_sitemap=$in_sitemap"
done

# 7b. 顶层 /uk/ 不是分类页：状态码应为 404（不要把它当成分类页通过）
curl -s -o /dev/null -w "uk-top:%{http_code}\n" https://visalang.org/uk/

# 8. sitemap 中不应出现 10 个 noindex 分类页与 23 篇 noindex 指南（输出应为 0）
#    用 grep -o | wc -l 计数；sitemap 是压缩成一行，grep -c 只能给出 0 或 1
curl -s https://visalang.org/sitemap-0.xml > /tmp/visalang-sitemap.xml
for c in germany-testdaf germany-telc uk canada italy spain france finland netherlands portugal; do
  grep -o "guides/category/$c/" /tmp/visalang-sitemap.xml | wc -l
done | sort | uniq -c
for s in cils-b1-cittadinanza-for-italian-citizenship cils-vs-celi-vs-plida-for-italian-citizenship dele-a2-ccse-spanish-citizenship dele-levels-spanish-citizenship delf-b1-b2-french-work-study dutch-inburgering-a2-b1-for-integration-and-citizenship ielts-ukvi-uk-visa languagecert-selt-uk-visa portuguese-ciple-a2-for-citizenship-and-residence portuguese-language-for-golden-visa-and-citizenship staatsexamen-nt2-for-work-and-higher-education tcf-canada-vs-tef tcf-irn-french-residence tef-canada-immigration yki-finnish-citizenship telc-b1-b2-exam-format-and-preparation telc-b1-b2-fees-and-test-centers telc-b1-b2-germany-work-nursing telc-vs-goethe-for-german-visa testdaf-germany-university-admissions testdaf-levels-and-scoring testdaf-preparation-and-practice testdaf-vs-goethe-dsh; do
  grep -o "guides/$s/" /tmp/visalang-sitemap.xml | wc -l
done | sort | uniq -c

# 9. 工具页刻意可索引：在 sitemap 中、robots 可索引、但不加载广告脚本
curl -s https://visalang.org/sitemap-0.xml | grep -o "visalang.org/tools/[a-z-]*/" | sort -u   # 预期 5 个工具页
curl -s https://visalang.org/tools/route-finder/ | grep -o 'name="robots" content="[^"]*"' | head -1
```

## 9. 回报模板（站长填完后发回，用于写入 TASK_LOG 与证据包）

```
日期：
执行人：站长本人
AdSense 政策中心状态：<无未解决问题 / 有问题：类型 + 页面 URL>
历史被拒原因与对应整改：
站点状态（visalang.org）：<已验证 / 待验证 / 其他>
ads.txt 后台状态：<已授权 / 未授权>；后台发布商 ID：<与公网一致 / 不一致>
Auto ads：<关闭 / 开启>
账号内是否存在生效中的手动广告单元：<有 / 无>
页面排除（若 Auto ads 关闭）：<空 / 列表>
Privacy & messaging / CMP 状态：<未设置 / 已生效 / 其他>
Search Console 所有权：<已验证 / 未验证>
23 篇 noindex 指南是否被索引：<是 / 否>
可索引分类页 germany-a1 / germany-b1 是否正常收录：<是 / 否>
10 个 noindex 分类页（/guides/category/<slug>/）是否被索引：<是 / 否>
sitemap 状态：<已读取 / 错误>
404 / 重定向链：<正常 / 有问题：URL>
Core Web Vitals：<无红色失败 / 有红色失败：指标>
第 7 节一票否决项自检：<全部通过 / 未通过：项>
自动广告是否投放在 noindex/薄页/法律页/404/商业占位页：<没有 / 有：页面>
是否授权提交复审：<暂不提交 / 授权（另行确认）>
```

## 10. 边界声明

- 本清单中的所有账户操作项均由站长本人在自己的浏览器中完成。Agent 不登录、不代替操作、不索取凭证。
- 清单不代表任何账户状态已被核验。只有站长回报并留存的观察才算事实记录。
- 仓库侧改动（提交、推送、部署、以及任何配置变更）在获得站长明确授权前一律不执行。本日新增内容仅为本文档与 `docs/TASK_LOG.md` 的记录条目。
- `advertisingRuntimeEnabled` 保持 `false`。审核通过前不投放广告，不新增广告位，不新增 CMP 或第三方追踪。
- 整改只能降低明显风险，不能保证 AdSense 复审通过。
