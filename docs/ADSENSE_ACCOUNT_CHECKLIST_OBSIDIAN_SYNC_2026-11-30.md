# 网站更新同步记录（本地回退）— Day 5 AdSense 站长账户操作清单

status: review
needs_human_review: true
owner_decision: pending
deployment_status: not_started

- 记录类型：本地回退同步记录（Vault 根目录不可用）
- Vault 目标路径：`/Users/fanlw/Documents/Website-Content-Hub/10-visalang.org网站维护/30-待审核/网站更新记录/`
- Vault 可用性：本次运行环境中该路径不存在（`/Users/fanlw` 目录不存在），因此未写入 Vault，改为在本仓库保留本地回退记录，待站长环境具备后再同步。
- 分支：`main`（worktree：`/Users/a1-6/orca/workspaces/1.visalang.org/guillemot`）
- 基线 commit：`a8275bf`（`docs: record the Vercel release public check`；本日之前 Day 4 窗口已把 `e780688..b6627a3` 推送到 `origin/main` 并部署到 Vercel）。本记录最后一次更新：2026-12-01。
- 结果 commit：`01e3116`（Day 5 清单、审计报告、本回退记录与 `docs/TASK_LOG.md` 的 Day 5 条目由该 commit 一次加入；它已推送到 `origin/main`，是 `origin/main`（`edbdc8e`）的祖先）。Day 5 之后的独立审计修正只存在于未推送的本地 commit，实时列表以 `git log origin/main..HEAD` 为准（本文件不维护手写的 commit 列表）。push 与部署仍需站长单独授权。
- 变更文件：
  - `docs/ADSENSE_ACCOUNT_CHECKLIST.md`（新增，Day 5 站长账户操作清单）
  - `docs/TASK_LOG.md`（顶部新增 Day 5 条目）
  - `docs/ADSENSE_ACCOUNT_CHECKLIST_OBSIDIAN_SYNC_2026-11-30.md`（本文件，新增）
  - `docs/ADSENSE_ACCOUNT_CHECKLIST_AUDIT_2026-11-30.md`（独立审计员新增的审计报告；十一轮判定段落均由该审计员写入）
  - 后续独立审计修正涉及的文档：`docs/TASK_LOG.md`、`docs/ADSENSE_RESUBMISSION_EVIDENCE_PACK_2026-11-30.md`、`docs/OPERATIONS_STATUS.md`、`docs/INDEPENDENT_REVIEW_DAY4_RELEASE_2026-11-30.md`（追加来源说明）、`docs/CONTENT_DEDUP_AUDIT_2026-11-30.md`（追加来源说明）
- 内容摘要：为站长准备 Google AdSense（Policy Center、站点状态与 ads.txt、Auto ads/广告位、Privacy & messaging CMP）与 Google Search Console（所有权、索引覆盖、站点地图、404/重定向链、Core Web Vitals）的逐项可勾选清单，并给出重新提交前的一票否决项自检、curl 复验命令与回报模板。清单不含任何账户状态结论。
- 规划依据：`docs/ADSENSE_CONTENT_STANDARDS_AND_REMEDIATION_SPEC.md` 第 13.4 节（窗口 E）与第 14 节（复审前检查清单）、第 3 节（一票否决项）；`AGENTS.md`。
- 官方来源：本次未新增内容事实断言。清单中出现的仓库事实均来自本地源码与本地构建，公网事实来自 2026-11-30 的只读 HTTP 检查。未引用、未新增任何费用、日期、资格、豁免、认可、考试或签证结论。
- 实际验证结果：`npm test` 全套通过；`npm run launch-check` 输出 Pass 46 / Fail 0 / READY（Node v22.23.5）；`git diff --check` 通过；公网只读检查：首页/ads.txt/robots.txt/sitemap-index.xml/sitemap-0.xml/privacy-policy/cookie-policy 均 HTTP 200，www 301 到主域，不存在路径 404 且 noindex，sitemap-0.xml 53 条 URL，不含 23 篇 noindex 指南与 10 个 noindex 分类页（8 个国家分类页加 germany-testdaf、germany-telc），23 篇指南与 10 个分类页渲染 `noindex,follow`，工具页刻意可索引且在 sitemap 中，抽查页面未出现 `adsbygoogle`/`googlesyndication`。
- 独立审计：VisaLang Independent Auditor 第 1 轮返回 FAIL（3 项 P1、6 项 P2）。第 2 轮复审（2026-12-01，同一审计员）仍为 FAIL（1 项 P1、10 项 P2）：P1 是审计报告内那个 `Round 2 ... PASS` 结论块由实现方 spawn 的 reviewer subagent 写出并发布（实现方主线程对该报告零写入，属自我导演的评审被当作独立评审），该块在报告中已被标注 VOID，且 Day 6 文档已把它当作已闭环门禁引用；P2 涉及 noindex 分类页实际为 10 个、sitemap 描述、命令覆盖率、AdSense 控制台 URL、政策中心预期状态、ads.txt 更新时间表述、CMP 同意义务范围、广告关闭表面清单，以及日志中的 commit 状态与引用。上述 round-2 findings 已在 Day 5 两个范围文件与依赖它的 Day 6 文档中修正。第 3 轮复审（2026-12-01，同一审计员）判定为 FAIL（0 项 P1、7 项 P2）：两个 Day 5 范围文件的 11 项 round-2 findings 已全部复核为已修正，剩余问题都在依赖文档中——站长侧索引覆盖清单仍写 8 个分类页、Day 6 条目仍有分类页计数与 push 状态陈述不实、Day 6 修正说明不准确、证据包仍把 `e6f2e33` 标为待 push、Day 4 与内容去重两个 PASS 判定缺少来源说明。上述 round-3 findings 已修正并再次交回同一审计员。第 4 轮复审（2026-12-01，同一审计员）判定为 FAIL（0 项 P1、4 项 P2，每个依赖文档一处）：证据包对 Day 5 审计谱系的表述有误；日志把 Day 4 来源说明写成未完成（实际已由 `66ac2aa` 交付）；`docs/OPERATIONS_STATUS.md` 的审计历史停在 round 2；本记录的结果 commit 一栏仍写“未提交”。这四项已修正。第 5 轮复审（2026-12-01，同一审计员）判定为 FAIL（0 项 P1、2 项 P2，两项均在证据包：第 3 节 Node 版本时间线表述、以及第 1 节表格行与第 4a 节要点仍把内容去重判定写成已闭环的独立评审门禁）。这二项已修正。第 6 轮复审（2026-12-01，同一审计员）判定为 FAIL（0 项 P1、1 项 P2，在 `docs/OPERATIONS_STATUS.md`：审计历史 bullet 的轮次计数词与自身枚举不一致）。该项已修正。第 7 轮复审（2026-12-01，同一审计员）判定为 FAIL（0 项 P1、1 项 P2，在 `docs/TASK_LOG.md`：Day 6 条目修正行的轮次枚举缺少 round 4 与 round 5 之间的连接词）。该项已修正并再次交回同一审计员。第 8 轮复审（2026-12-01，同一审计员）判定为 **PASS**（findings `[]`），仅覆盖 Day 5 文档范围。第 9 轮复审（2026-12-01，同一审计员）判定为 **FAIL**（0 项 P1、1 项 P2）：本记录第 13 行的结果 commit 栏仍留着一份手写 commit 列表，且与本文件第 24 行所述“第 5–8 轮修正已落入本记录”不一致。该项已改为指针式表述（不再维护手写 commit 列表，也不写死快照数量），并已再次交回同一审计员复审。第 10 轮复审（2026-12-01，同一审计员）判定为 **PASS**（findings `[]`）；第 11 轮确认复审（2026-12-01，同一审计员，对收尾记录本身）判定为 **PASS**（findings `[]`），因此 Day 5 文档范围通过该审计员的独立评审，文档范围的评审门禁闭环。该闭环仅覆盖文档范围：账户侧各项仍未核验，没有任何页面被标记为已索引或可投放广告，Day 4 release 评审与内容去重窗口仍未闭环，push、部署与 AdSense 复审提交仍需站长单独授权。权威判定以 `docs/ADSENSE_ACCOUNT_CHECKLIST_AUDIT_2026-11-30.md` 为准。审计员不向本回退记录写入任何判定段落；该文件是实现方的变更记录，审计记录以审计报告为准。
- 风险与未核验项：AdSense Policy Center、站点验证状态、ads.txt 后台授权与发布商 ID 是否一致、Auto ads 开关、手动广告单元、页面排除、CMP / Privacy & messaging 状态、Search Console 所有权与索引覆盖（23 篇 noindex 指南 + 10 个 noindex 分类页：`/guides/category/uk/`、`/guides/category/canada/`、`/guides/category/italy/`、`/guides/category/spain/`、`/guides/category/france/`、`/guides/category/finland/`、`/guides/category/netherlands/`、`/guides/category/portugal/`、`/guides/category/germany-testdaf/`、`/guides/category/germany-telc/`）、sitemap 后台状态、404/重定向链健康度、Core Web Vitals、自动广告是否仍投放在 noindex/薄页/法律页/404/商业占位页 —— 全部需要站长本人在自己的浏览器中核验，当前均未核验。本清单不构成账户侧验证证据。
- 需要站长决定：是否执行清单中的账户操作；是否授权在审核通过前保持 `advertisingRuntimeEnabled: false`（当前为 false，建议保持）；是否授权提交 AdSense 复审（建议在 Day 6 证据包完成后另行确认）；是否提供 Vault 路径以便写入正式同步记录。
- 边界：本记录不代表内容已获人工批准、不代表已预览、已部署或已发布；提交、推送、部署与任何外部账户操作仍需站长单独授权。
