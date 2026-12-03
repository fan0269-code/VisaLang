# VisaLang Cursor 提示词 4/4：15 篇非德国类别指南的处置方案

> 将本文件完整内容复制到新的 Cursor 窗口执行。
> 本提示词只授权一次只读的调研和方案撰写；不要改写、合并、删除任何指南，不要进入提交、推送或部署窗口。
> 开始前请确认提示词 3（中文阅读时间）已经完成并验收。

状态记录（2026-12-03）：同系列的前三份提示词（台账明细表、章节顺序、中文阅读时间）已经执行完成，改动在分支 `content/reading-time-section-order-ledger` 上。前三份提示词文件没有提交，因为它们的前提描述有误，不应再次执行。本文件是这一系列里唯一尚未执行的提示词。

## 1. 角色、目标和完成定义

你是 VisaLang 的内容策略调研 Agent。请对 15 篇非德国类别的英文指南逐篇给出处置建议，写成一份方案文档，供负责人决定。

本窗口只新增一份文档 `docs/NON_GERMANY_GUIDE_DISPOSITION_2026-12-03.md`。不改任何指南、页面、组件、测试或已有文档；不提交、不推送、不部署。

完成只有两种结论：

- `PASS`：方案文档已写好，15 篇各有一条建议，每条建议都附有依据，并且没有改动任何指南；
- `BLOCKED`：无法访问需要的官方页面，或工作树里有范围之外的改动。

不得用“执行了命令”“给出了建议”代替完成定义。每条建议都必须能追溯到具体依据。

## 2. 唯一工作目录

`/Users/a1-6/orca/workspaces/1.visalang.org/guillemot`

开始前先执行 `git status --short`。这个工作树里已经有一批未提交的改动，涉及英文指南、`src/data/zh-germany-a1.ts`、`src/pages/content-update-log.astro`、`tests/content-integrity.test.js`、`tests/fan-43-germany-b1-recheck.test.js`、`docs/CONTENT_MAP.md` 和 `docs/prompts/` 下的提示词文件。这些是前几批工作留下的，属于预期状态：

- 不要还原、覆盖或整理这些改动；
- 不要使用 `git stash`；
- 只新增方案文档，不编辑其他文件。

## 3. 背景

VisaLang 是一个双语（英文和中文）的语言考试证明导航网站，服务签证、居留、入籍、留学和工作的申请人。网站的定位是“核验导航器”：它引导读者找到有最终决定权的官方机构，自己不做决定。

目前 49 篇英文指南中，有 26 篇属于德国 A1、德国 B1 两个成熟类别，会进入搜索索引。其余 23 篇分为两组：

- 8 篇 telc 和 TestDaF 指南，状态为 `starter-overview`；
- 15 篇其他国家类别的指南，状态为 `verification-pending`。

这 23 篇都标记为 `noindex`，不进入站点地图，也不投放广告。

本窗口只调研第二组的 15 篇：

| 类别 | 指南 slug | 正文词数 |
| --- | --- | ---: |
| 英国 | `ielts-ukvi-uk-visa` | 595 |
| 英国 | `languagecert-selt-uk-visa` | 565 |
| 加拿大 | `tef-canada-immigration` | 520 |
| 加拿大 | `tcf-canada-vs-tef` | 677 |
| 意大利 | `cils-b1-cittadinanza-for-italian-citizenship` | 679 |
| 意大利 | `cils-vs-celi-vs-plida-for-italian-citizenship` | 737 |
| 西班牙 | `dele-a2-ccse-spanish-citizenship` | 445 |
| 西班牙 | `dele-levels-spanish-citizenship` | 263 |
| 法国 | `delf-b1-b2-french-work-study` | 318 |
| 法国 | `tcf-irn-french-residence` | 384 |
| 芬兰 | `yki-finnish-citizenship` | 863 |
| 荷兰 | `dutch-inburgering-a2-b1-for-integration-and-citizenship` | 1069 |
| 荷兰 | `staatsexamen-nt2-for-work-and-higher-education` | 383 |
| 葡萄牙 | `portuguese-ciple-a2-for-citizenship-and-residence` | 581 |
| 葡萄牙 | `portuguese-language-for-golden-visa-and-citizenship` | 620 |

这 15 篇有两个共同问题：

- 没有任何其他指南在正文里链接到它们，读者只能从指南库的列表进入；
- 内容偏薄，最短的一篇只有 263 词，有相当篇幅是提醒读者向主管部门核实。

负责人需要在三个方向中做选择：补充内容、把同一国家的两篇合并、保持现状。你的方案要为每一篇给出建议。

## 4. 调研步骤

对 15 篇中的每一篇：

1. 通读指南全文，记录它回答了哪个具体问题。
2. 列出它的 frontmatter 中的 `primaryOfficialAuthorityUrl` 和 `examOwnerUrl`，以及正文里引用的全部外部链接。
3. 打开这些官方页面，记录：能否正常打开、打开日期、页面是否支持指南中的核心表述。
4. 在 `docs/` 目录中查找与这篇指南相关的已有来源复核记录。`docs/CONTENT_MAP.md` 的"P0 five-country claim matrix"一节、`docs/FRANCE_HIGH_RISK_SOURCE_REVIEW_2026-07-19.md`、`docs/NETHERLANDS_INBURGERING_SOURCE_REVIEW_2026-08-15.md` 等文件可能包含相关记录。
5. 判断这篇指南与同类别另一篇的关系：它们回答的是同一个问题、前后相接的两个问题，还是互不相关的问题。
6. 找出这篇指南可以补充的具体内容：官方页面上有明确依据、指南目前没有写的信息。只记录能在官方页面上直接找到依据的内容。

## 5. 方文档的格式

文件名：`docs/NON_GERMANY_GUIDE_DISPOSITION_2026-12-03.md`，使用中文。

结构如下：

1. **结论摘要**：15 篇中建议补充、合并、保持现状的各有几篇，用一张表列出。
2. **逐篇建议**：每篇一节，包含：
   - 这篇指南回答的问题；
   - 已核对过的官方页面清单，每条注明能否打开、打开日期、是否支持指南的核心表述；
   - 建议的处置方式（补充、合并或保持现状），以及一到三句话的理由；
   - 如果建议补充：列出可以补充的具体信息，每一条都注明它来自哪个官方页面的哪一部分；
   - 如果建议合并：说明并入哪一篇、哪些内容保留、哪些内容删除、旧网址如何处理；
   - 如果官方页面无法打开或与指南表述不一致：明确写出，并建议在核实之前保持现状。
3. **执行顺序建议**：按“证据充分程度”和“对读者的价值”两个维度排序，说明理由。
4. **未能核实的项目**：所有没能打开或没能确认的官方页面，逐条列出。

## 6. 明确不要做的事

- 不要修改、合并、重命名或删除任何指南文件。
- 不要修改 frontmatter，包括 `noindex`、`contentStatus` 和 `sourceReviewStatus`。
- 不要修改任何测试、页面、组件或已有文档。
- 不要把某篇指南标记为“已复核”。这次调研的结果不构成来源复核，正式复核需要按现有流程另行执行并经独立审查。
- 不要推测官方页面的内容。打不开的页面就如实写“未能打开”，不要根据指南现有的表述推断页面写了什么。
- 不要建议放宽发布门槛。`noindex`、站点地图和广告的门控规则不在本方案的讨论范围内。
- 不要提交、推送、部署，不要执行 `git add`。

## 7. 验证

执行下面的命令，确认除新增的方案文档外没有其他改动：

```bash
git status --short
```

把输出写进报告。新增的方案文档应该出现在未跟踪文件列表中；其余已修改的文件应该与开始时记录的一致，不能多出新的文件。

## 8. 交付报告

报告使用中文，包含：

1. 结论：`PASS` 或 `BLOCKED`；
2. 方案文档的路径；
3. 结论摘要表：建议补充、合并、保持现状的篇数；
4. 未能核实的官方页面数量；
5. 第 7 节命令的输出；
6. 你在执行中发现的、范围之外的问题，每条一句话，不要自行修复。
