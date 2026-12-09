# 非德国英文指南处置方案（2026-12-03）

本文件只供负责人决定。它不是来源复核，不把任何指南标成已复核，也不讨论 noindex、站点地图或广告门控。

打开日期都是 2026-12-03。能打开的页面只记录当天可见的文字。打不开的页面写“未能打开”，不用指南里的旧表述代替页面内容。`docs/` 里的旧复核只说明历史上核过什么，不能代替当天的打开结果。

当前正文词数按仓库里的英文词计数，低于任务说明里的旧数字。下面的薄厚判断用的是当前正文。

有四对指南的正文已经互相指向：意大利要求页指向对比页，西班牙级别页指向 DELE A2 页，两篇葡萄牙指南互相指向。其余 11 篇的正文没有链到另一篇指南。指南库列表之外，没有别的英文指南在正文里链到这 15 篇。

## 结论摘要

| 处置 | 篇数 | 指南 |
|---|---:|---|
| 补充 | 7 | `ielts-ukvi-uk-visa`、`languagecert-selt-uk-visa`、`tef-canada-immigration`、`cils-b1-cittadinanza-for-italian-citizenship`、`tcf-irn-french-residence`、`dutch-inburgering-a2-b1-for-integration-and-citizenship`、`portuguese-ciple-a2-for-citizenship-and-residence` |
| 合并 | 1 | `dele-levels-spanish-citizenship` 并入 `dele-a2-ccse-spanish-citizenship` |
| 保持现状 | 7 | `tcf-canada-vs-tef`、`cils-vs-celi-vs-plida-for-italian-citizenship`、`dele-a2-ccse-spanish-citizenship`、`delf-b1-b2-french-work-study`、`yki-finnish-citizenship`、`staatsexamen-nt2-for-work-and-higher-education`、`portuguese-language-for-golden-visa-and-citizenship` |

同一国家的两篇，关系如下：

| 国家 | 关系 |
|---|---|
| 英国 | 前后相接：先确认路线要不要 SELT，再核对某一个考试产品 |
| 加拿大 | 前后相接：先确认 Express Entry 项目，再比较 TEF Canada 和 TCF Canada |
| 意大利 | 前后相接：先确认入籍语言证据，再比较三种证书产品 |
| 西班牙 | 级别页目前几乎只是要求页的重复，外加一个尚未被官方页面支持的 SIELE 问题 |
| 法国 | 互不相关：一篇是索邦文学院招生，一篇是法国国籍程序 |
| 荷兰 | 互不相关：一篇是 IND 居留或入籍与融入义务，一篇是阿姆斯特丹大学荷语本科 |
| 葡萄牙 | 前后相接：先确认国籍情形，再核对 CIPLE 产品 |
| 芬兰 | 只有一篇，已经把要求和 YKI 产品放在同一页 |

## 逐篇建议

### 英国 `ielts-ukvi-uk-visa`

回答的问题：这条英国签证、定居或入籍路线要不要 Secure English Language Test，以及它指向的是不是 IELTS for UKVI 或 IELTS Life Skills，而不是普通 IELTS。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [GOV.UK SELT](https://www.gov.uk/guidance/prove-your-english-language-abilities-with-a-secure-english-language-test-selt) | 打开，HTTP 200 | 支持。获批名称写的是 “IELTS for UKVI” 或 “IELTS Life Skills”。同一段写明只有名单上的考试和等级获批，并且必须在获批地点参加；成绩须在申请日前两年内签发 |
| [IELTS for UKVI](https://ielts.org/take-a-test/test-types/ielts-tests-for-uk-visas-and-immigration) | 打开，HTTP 200 | 支持。页面列出 IELTS for UKVI，以及 Life Skills A1、A2、B1，并写明所需 CEFR 等级取决于所申请的签证，应去 GOV.UK 核对 |

建议：补充。两页都打开了，指南还停留在“去核对名单”，没有写下当天页面上的产品全称、Life Skills 的三个等级，以及“成绩在申请日前两年内”这句。这些是读者付款前会用错的事实。不要把 Pearson、Trinity、PSI 整份名单抄进这一篇，那些是别的供应商。

可补充的信息：

- GOV.UK “Approved English language tests”：获批的 IELTS 名称是 “IELTS for UKVI” 或 “IELTS Life Skills”；只有名单上的考试和等级获批；必须在获批地点考试；成绩须在申请日前两年内获得。
- IELTS 产品页 “IELTS for UKVI” 一节：UKVI 使用的是 IELTS for UKVI，以及 Life Skills A1、A2、B1；所需等级取决于签证，并指向 GOV.UK。

历史记录：`docs/CONTENT_MAP.md` 的 UK-1、UK-2 在 2026-07-21 已把这两页标成直接支持、保留并加边界。当天打开结果与这个方向一致，并多出了两年有效期和 Life Skills 分等级。

### 英国 `languagecert-selt-uk-visa`

回答的问题：路线已经要求获批英语考试之后，LanguageCert 的哪一个 SELT 产品还在内政部名单上。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [GOV.UK SELT](https://www.gov.uk/guidance/prove-your-english-language-abilities-with-a-secure-english-language-test-selt) | 打开，HTTP 200 | 支持指南里已有的替换事实，同时还有指南没写的两点，见下 |
| [LANGUAGECERT ESOL SELT](https://www.languagecert.org/en/language-exams/english/languagecert-esol-selt) | 未能打开。HTTP 403，页面正文是 Incapsula “Request unsuccessful” | 不能确认产品页上的报名、证件或技能组合 |

建议：补充，而且只补充 GOV.UK 上当天可见、指南还没写的两句。产品页没打开，不要补报名条款，也不要改写“4-skills 已被替换”这句。

可补充的信息：

- GOV.UK “Changes to LANGUAGECERT SELT from 6 July 2025”：自 2025-07-06 起，LANGUAGECERT ESOL SELT 4-skills 由 Academic SELT 和 General SELT 替换；已经持有的 4-skills 成绩在两年内仍然有效。
- 同一页获批名称清单仍同时列出 “LANGUAGECERT International ESOL SELT”、“LANGUAGECERT Academic SELT” 和 “LANGUAGECERT General SELT”。这是名单上的名称，不是产品页对报名规则的说明。

历史记录：`docs/CONTENT_MAP.md` UK-3、UK-4 记录 2026-07-21 打开过产品页，并引用过 “2 or 4 skills depending on your visa need”。那天的产品页句子今天没有重新看见。

### 加拿大 `tef-canada-immigration`

回答的问题：Federal Skilled Worker、Federal Skilled Trades 或 Canadian Experience Class 现在接受哪一个法语考试，以及成绩怎么换算、有效到什么时候。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [IRCC language test results](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html) | 打开 | 支持。法语获批名称是 TEF Canada 和 TCF Canada；三个项目各自有换算段；“How long your results are valid for” 写明建立 Express Entry 档案时和提交永久居民申请时，成绩都必须不满两年 |
| [TEF Canada journey](https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/) | 打开，HTTP 200 | 支持产品事实：4 个必考部分是 reading、listening、writing、speaking。页面开头把用途写成加拿大移民或入籍，这不能当成 IRCC 的接受决定 |
| [TEF Canada registration](https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/registration/) | 打开，HTTP 200 | 支持。费用由考点自定，中心之间可以不同 |

建议：补充。项目范围和“分开换算”已经写了。缺的是两年有效期的原句，以及 2023-12-11 至 2024-05-06 那场 TEF Canada 的特别提示。不要把 CLB/NCLC 分数表抄进指南。

可补充的信息：

- IRCC “How long your results are valid for”：建立档案时和提交永久居民申请时，成绩都必须不满两年；过期成绩会导致申请被拒。
- IRCC “Federal Skilled Worker Program / TEF Canada” 下的提示，Federal Skilled Trades 段也有同一提示：2023-12-11 至 2024-05-06 之间参加的 TEF Canada，可能需要在 Express Entry 档案里处理；该页说明 CCI 曾临时改过 NCLC 与原始分的对应，后来已改回当前计分表。

历史记录：`docs/CONTENT_MAP.md` CA-1、CA-2 的检查日是 2026-07-30，范围限于这三个 Express Entry 项目。

### 加拿大 `tcf-canada-vs-tef`

回答的问题：IRCC 记录已经把 TEF Canada 和 TCF Canada 都留在候选名单上之后，怎样只比较产品，而不把两者的原始分当成同一把尺子。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [IRCC language test results](https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html) | 打开 | 支持。三个项目都分别列出 TEF Canada 和 TCF Canada，并且各自有换算段 |
| [TEF Canada journey](https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/) 与 [registration](https://www.lefrancaisdesaffaires.fr/en/candidate/test-evaluation-francais/tef-canada/registration/) | 打开 | 支持 TEF 一侧的四项必考和考点定价 |
| [TCF Canada](https://www.france-education-international.fr/en/test/tcf-canada) | 未能打开。HTTP 200 的正文是“正在进行安全验证”，不是考试说明 | 不能确认“四项必考”这句今天是否仍在产品页上 |

建议：保持现状。它和上一篇是前后相接的两个问题，不宜合并。TCF 产品页没打开，不能补 TCF 的考试结构，也不能把 IRCC 换算表抄进来。

历史记录：`docs/CONTENT_MAP.md` CA-3、CA-4，检查日 2026-07-30。

### 意大利 `cils-b1-cittadinanza-for-italian-citizenship`

回答的问题：处理这份入籍申请的机关现在要什么意大利语证据，CILS 是不是已经被指定为唯一证书。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [内政部提交入籍申请](https://libertaciviliimmigrazione.dlci.interno.gov.it/cittadinanza-invia-la-tua-domanda) | 打开，HTTP 200 | 支持。页面要求不低于 QCER B1 的意大利语证明，并且没有出现 CILS、CELI、PLIDA |
| [外交部入籍 URL](https://www.esteri.it/it/servizi-consolari-e-visti/italiani-all-estero/cittadinanza/) | 未能打开。最终落在 Radware 验证页，不是领事证据名单 | 不能把它当成认证机构名单 |
| [CILS UNO-B1](https://cils.unistrasi.it/1/79/73/Livello-CILS-UNO-B1.htm) | 打开，HTTP 200 | 支持产品边界。页面写 UNO-B1 是申请意大利入籍所要求的等级。这是考试方的产品说明，不是内政部的接受名单 |

建议：补充。内政部页面已经把豁免写明，指南只说“程序里有豁免”，没有写出是哪几类。

可补充的信息，都在内政部该页 B1 证明后面的 “sono esentati”：

- 已签署 Decreto legislativo 1998 年 7 月 25 日第 286 号第 4 bis 条整合协议的人，或持有同一法令第 9 条欧盟长期居留许可的人。
- 因年龄、病理或残疾而有严重语言学习限制的人；页面引用宪法法院 2025 年 1 月 30 日至 3 月 7 日第 25 号判决，载于 2025 年 3 月 12 日官报。

同一页还写有 250 欧元贡献金。金额会变，本方案不建议把它写进正文，只保留“打开该页核对当前金额”。

历史记录：`docs/CONTENT_MAP.md` IT-1、IT-2，检查日 2026-07-30。IT-1 当时说页面写了 B1 和豁免路径，没有逐条摘豁免。

### 意大利 `cils-vs-celi-vs-plida-for-italian-citizenship`

回答的问题：主管机关已经给出需要核对证书的理由之后，CILS、CELI、PLIDA 各自是什么产品，而不是哪一个“更被接受”。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| 内政部申请页 | 打开 | 支持“该页不点名这三家”。不支持“三家都已被接受” |
| 外交部 URL | 未能打开，仍是验证页 | 与指南“不能把该 URL 当成认证机构名单”一致，但不能提供新的名单 |
| CILS UNO-B1 | 打开 | 只支持 CILS 产品自述与入籍等级有关 |
| [CELI 日历](https://cvcl.unistrapg.it/pagine/calendario-esami-celi-e-dils-pg-000) | 打开，HTTP 200 | 日历上有 “CELI 2 i cittadinanza” 这个场次名称。这是考试安排，不是国籍接受决定 |
| [PLIDA 首页](https://plida.dante.global/) | 打开，HTTP 200 | 能看到 PLIDA 按 A1 以上等级证明意大利语。本次文本没有看到它决定国籍申请是否接受该证书 |

建议：保持现状。外交部名单页没打开，不能补“三家都获接受”，也不能把这一篇并进要求页，否则产品比较和尚未证实的接受名单会混在一起。

历史记录：`docs/CONTENT_MAP.md` IT-3 依赖外交部页面，检查日 2026-07-30。该页今天没有打开，IT-3 的机构名单不能当作当天事实。

### 西班牙 `dele-a2-ccse-spanish-citizenship`

回答的问题：西班牙居留入籍程序从司法部哪一页开始，DELE A2 和 CCSE 是不是每个人都要考，豁免申请在哪一页。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [司法部居留入籍](https://www.mjusticia.gob.es/es/ciudadania/tramites/nacionalidad-residencia) | 打开，HTTP 200。可见正文短，后面是线上手续链接 | 支持可见导语：按情形要求的居住期、合法、持续，并且紧接申请之前，加上良好公民行为和融入。页面链到塞万提斯考试豁免申请和 790 026 表。可见正文没有写 DELE A2 或 CCSE 是人人必考 |
| [电子手续 sede](https://sede.mjusticia.gob.es/es/tramites/nacionalidad-espanola) | 打开，HTTP 200。页面自带日期 2026-12-03 | 支持。可用电子方式提交；创建后有两个月完成；需要 AutoFirma；有塞万提斯考试豁免申请的提示 |
| [塞万提斯国籍考试](https://examenes.cervantes.es/es/presentacion/nacionalidad)、[DELE A2](https://examenes.cervantes.es/es/dele/examenes/a2)、[CCSE](https://examenes.cervantes.es/es/ccse/examen) | 三个 URL 都返回 HTTP 200，但最终都落到 `https://cervantes.org/es/examenes/dele`，标题是 “Información para las convocatorias DELE y CCSE 2027” | 不能确认原产品页。这个落地页不是“国籍档案接受 DELE A2 或 CCSE”的决定 |

建议：保持现状。司法部和电子手续页支持的边界，指南已经写了。塞万提斯三个原 URL 没有打开到产品说明，不能补考试结构或 2027 场次日期。

历史记录：`docs/SPAIN_CONTENT_SOURCE_PILOT_2026-07-16.md` 记录当天这三个塞万提斯 URL 曾打开，并看到“某些情形”和 DELE A2 或以上加 CCSE 的考试方表述。那次记录不能代替今天的跳转结果。`docs/CONTENT_MAP.md` 的西班牙行也还是 2026-07-19 的 partial 状态。

### 西班牙 `dele-levels-spanish-citizenship`

回答的问题：在司法部程序确认之后，该选哪个 DELE 等级，以及 SIELE 能不能当成入籍证据。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| 司法部居留入籍页、电子手续页 | 打开，内容见上一篇 | 支持“先看司法部”。不支持某一个 DELE 等级或 SIELE 已被接受 |
| 塞万提斯国籍页和 DELE A2 页 | 跳转到 2027 场次说明，原产品页未能确认 | 不能用来指定等级 |
| [SIELE](https://siele.org/) | 打开，HTTP 200 | 首页是考试产品介绍。本次文本没有 “nacionalidad” 或入籍接受。不支持“入籍档案接受 SIELE” |

建议：合并进 `dele-a2-ccse-spanish-citizenship`。当前正文约 244 词，主体是重复要求页上的问题清单。它独有的一句是：SIELE 链接只是待核问题，不是接受证据。这句话今天的 SIELE 首页也没有提供相反证据。

合并办法：

- 并入 `dele-a2-ccse-spanish-citizenship`。
- 保留：SIELE 不是已证实的入籍证据；选等级之前必须先有司法部程序和接受的证书名称。
- 删除：级别页上与要求页重复的提问清单，以及整页只起“请去要求页”作用的结构。
- 旧网址 `/guides/dele-levels-spanish-citizenship/` 用 301 指到 `/guides/dele-a2-ccse-spanish-citizenship/`。本文件不执行这条跳转。

两篇是同一条居留入籍路线上的要求页和等级页。等级页目前没有自己的官方等级事实，所以合并优于再写一篇。

### 法国 `delf-b1-b2-french-work-study`

回答的问题：索邦大学文学院国际招生页上，licence 和 master 分别写了哪一档法语，以及这是不是工作和职业准入的规则。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [索邦文学院国际招生](https://lettres.sorbonne-universite.fr/international/venir-etudier-a-la-faculte-des-lettres) | 打开，HTTP 200。页上写着发布于 2023-04-21、更新于 2025-11-14 | 支持。上课和考试需要 licence 申请 B2、master 申请 C1。语言证书请联系该校 SELFEE。Erasmus 段另写相当于 DALF B2，指南没有把这段挪去当 licence 规则，这个分开是对的。本次可见正文没有把 DELF 写成该院唯一接受的文凭 |
| [Service-Public F17450](https://www.service-public.gouv.fr/particuliers/vosdroits/F17450) | 打开，HTTP 200 | 支持“这不是工作路线的 DELF 规则”。页面讲非欧盟人员的法语和共和融入合同，由 OFII 安排口笔试。本次文本没有 DELF |
| [DELF tout public](https://www.france-education-international.fr/diplome/delf-tout-public?langue=fr) 与 [DALF](https://www.france-education-international.fr/diplome/dalf?langue=fr) | 未能打开。返回的是安全验证页 | 不能确认“文凭终身有效”或 DELF B1/B2、DALF C1/C2 的产品分档今天是否仍那样写 |

建议：保持现状。招生页支持的 B2/C1 已经写了。考试方两页没打开，不能补产品细节，也不能把这篇扩成工作指南。它和 TCF IRN 篇回答的不是同一个问题，不要合并。

历史记录：`docs/FRANCE_HIGH_RISK_SOURCE_REVIEW_2026-07-19.md` 把这篇限定在索邦文学院例子和 DELF/DALF 产品身份，并明确排除全国大学规则和雇主接受。

### 法国 `tcf-irn-french-residence`

回答的问题：Service-Public F11926 上的国籍情形要什么法语证据，TCF IRN 是不是可以拿来用，以及这套规则能不能搬到居留卡。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [Service-Public F11926](https://www.service-public.gouv.fr/particuliers/vosdroits/F11926) | 打开，HTTP 200 | 支持 B2，以及自然入籍、法令恢复国籍、婚姻声明这三种情形。页面还列出指南没写的可接受文件，见下 |
| [Service-Public F34501](https://www.service-public.gouv.fr/particuliers/vosdroits/F34501) | 打开，HTTP 200 | 支持边界。首次多年居留卡在未满 65 岁等条件下是 A2，居留卡是 B1，并且不是所有卡都适用；同一页还要求单独的公民考试 |
| [内政部国籍程序 URL](https://www.immigration.interieur.gouv.fr/devenir-francais/procedures-dacces-a-nationalite-francaise) | 未能打开，HTTP 403 | 不能把部委页当成当天已读 |
| [TCF IRN](https://www.france-education-international.fr/test/tcf-irn) | 未能打开。安全验证页；另一次抓取被 403 拒绝 | 不能确认四项考试、时长或“不考历史社会”今天是否仍在产品页上 |

建议：补充。只补 F11926 上已经写明、指南还没有列出的可接受文件。不要补没打开的 TCF IRN 产品结构，也不要把 F34501 的 A2/B1 写成这篇的主规则。

可补充的信息，位于 F11926 “Nationalité française : quels documents sont acceptés pour justifier de son niveau en français ?”：

- 国家文凭 brevet。
- 以国家名义颁发、至少达到国家职业认证框架 3 级的文凭。
- 登记在国家职业认证目录、至少 3 级的职业认证。
- 证明法语至少达到 CECRL B2 的文凭。
- France Éducation international 签发、不满两年的 TCF 通过证明。
- 巴黎工商会签发、不满两年的 TEF 通过证明。

同一页还有豁免提问入口。豁免的具体条件在折叠内容里，本次没有把每一条展开后的条件抄下来，所以不要把豁免写成已经逐条核对。

历史记录：`docs/FRANCE_HIGH_RISK_SOURCE_REVIEW_2026-07-19.md` 的 R 段已经把 F11926 定为国籍语言证据页，并禁止把 TCF IRN 写成所有居留或入籍的唯一途径。当天打开的文件清单比指南正文更具体。

### 芬兰 `yki-finnish-citizenship`

回答的问题：芬兰入籍的语言证据有哪些路径，现有文件对得上哪一条，只有对不上时才考虑 YKI。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [Migri language skills](https://migri.fi/en/language-skills) | 未能打开。HTTP 403，标题 “Just a moment...” | 不能确认 YKI 3 级、公务员语言证明、学历路径或手语路径今天是否仍列在该页 |
| [Migri YKI 组合页](https://migri.fi/en/national-certificate-of-language-proficiency-yki-) | 未能打开，同样是 “Just a moment...” | 不能补口试加笔试的组合 |
| [OPH YKI](https://www.oph.fi/en/national-certificates-language-proficiency-yki) | 打开，HTTP 200 | 支持产品事实：全部 YKI 考试由听力、口语、阅读、写作四个分开评分的分项组成。页面说芬兰语或瑞典语证书可用于申请芬兰国籍或永久居留。这不是 Migri 的接受决定 |
| [OPH 选择考试](https://www.oph.fi/en/education-and-qualifications/selecting-right-yki-test-test-days) | 打开，HTTP 200 | 支持。申请芬兰国籍或永久居留的人，被指向 Finnish Immigration Service 的网站。这与“考试方不决定入籍接受”一致 |

建议：保持现状。证据路径和分项组合都在没打开的 Migri 页上。OPH 能确认的四点分项，指南已经写了。不要凭旧复核补组合。

历史记录：`docs/CONTENT_MAP.md` FI-1 至 FI-4，检查日 2026-07-29，并写明比较页已并入这一篇。FI-1、FI-2 依赖的 Migri 页今天没有打开。

### 荷兰 `dutch-inburgering-a2-b1-for-integration-and-citizenship`

回答的问题：眼前这个任务是某一项 IND 居留、入籍，还是荷兰境内的融入义务，以及该问哪个机关，而不是先选 A2 或 B1。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [IND 更稳定居留的融入要求](https://ind.nl/en/living-in-the-netherlands-with-a-residence-permit/civic-integration-for-more-secure-residence-permit-and-naturalisation) | 打开，HTTP 200。最终 URL 去掉了末尾的 `and-naturalisation`。页上 “Last update: 27 August 2026” | 支持两者不是同一件事。页面写 “The integration requirement is not the same as the civic integration obligation”。同时，对永久常规居留、欧盟长期居民居留和人道非临时居留，页面写通常要先通过 A2 融入考试并取得文凭。指南没有引用这句 A2 |
| [IND 自然入籍](https://ind.nl/en/dutch-citizenship/becoming-a-dutch-national-through-naturalisation) | 打开，HTTP 200。“Last update: 20 October 2026” | 支持向市镇提交申请、由 IND 作决定。要求段写融入考试至少 A2，并写有豁免情形。指南没有引用这句 |
| [Inburgeren 考哪些试](https://www.inburgeren.nl/en/taking-the-integration-exam/index.jsp) | 打开，HTTP 200 | 支持“先看适用哪一部法”。页面写要考哪些试取决于 2013 或 2021 融入法 |
| [Inburgeren 选课](https://www.inburgeren.nl/en/integration-in-the-netherlands/choosing-course.jsp) | 打开，HTTP 200 | 支持课程路径不是 IND 的居留或入籍决定。页面写不是每个人都走同一条选课路径 |

建议：补充。指南正确地禁止用搜索结果里的 A2/B1 给个人下结论，但两个 IND 页已经对指名程序写出了 A2。把这两句按程序分开写上，比继续只写“不要猜等级”更有用。不要把 Inburgeren 的通用考试清单抄成个人清单。

可补充的信息：

- IND 更稳定居留页 “Civic integration diploma”：永久常规居留、欧盟长期居民居留、人道非临时居留通常要先通过 A2 融入考试并取得文凭；融入要求不等于荷兰境内的融入义务；同一页有豁免或免除。
- IND 自然入籍页要求段：融入考试至少 A2，有时可以豁免；申请交给市镇，决定由 IND 作出。页上最后更新日期是 2026-10-20。

历史记录：`docs/NETHERLANDS_INBURGERING_SOURCE_REVIEW_2026-08-15.md` 核对的是机关分工，没有把 A2 写进结论。当天页面已经出现 A2 原句，所以这是补充，不是推翻那次的机关分工。

### 荷兰 `staatsexamen-nt2-for-work-and-higher-education`

回答的问题：阿姆斯特丹大学荷语本科招生页把 Staatsexamen NT2-II 放在哪一份证明名单里，以及文凭会不会自动等于录取。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [UvA Dutch language requirements](https://www.uva.nl/en/education/admissions/bachelors/dutch-taught-programmes/prior-education-non-dutch/dutch-language-requirements/dutch-language-requirements.html) | 打开，HTTP 200。最终 URL 多了 `applying-for-a-bachelors-programme` 这一层 | 支持。名单是 NT2-II、CNaVT Educatief Startbekwaam (STRT)、CNaVT Educatief Professioneel (EDUP)、ITNA B2（可带或不带 C1 写作）。另有文凭豁免。页面还有 8 月 31 日的证书截止日期，指南故意没有抄日期 |
| [DUO 如何运作](https://www.duo.nl/particulier/staatsexamen-nt2/hoe-het-staatsexamen-nt2-werkt.jsp) | 打开，HTTP 200 | 支持。Programma I 是 B1，Programma II 是 B2；两项都考阅读、听力、口语、写作 |
| [什么是 Nt2](https://www.staatsexamensnt2.nl/over-het-staatsexamen-nt2/wat-is-het-staatsexamen-nt2) | 打开，HTTP 200 | 支持 I 为 B1、II 为 B2，四项都考，不必先考 I 再考 II |
| [如何使用文凭](https://www.staatsexamensnt2.nl/over-het-staatsexamen-nt2/hoe-gebruik-je-het-diploma) | 打开，HTTP 200 | 支持。学校和大学自己定要求；持有 Nt2 文凭不能自动开始课程 |

建议：保持现状。产品事实和 UvA 名单已经写了。截止日期留在 UvA 页上，不抄进指南。这一篇和融入篇的接收机关不同，不要合并，也不要扩到雇主或职业执照。

历史记录：`docs/NETHERLANDS_NT2_SOURCE_REVIEW_2026-07-19.md` 与融入复核都把 UvA/NT2 写成另一项终端任务。

### 葡萄牙 `portuguese-language-for-golden-visa-and-citizenship`

回答的问题：葡萄牙国籍按哪一种个人情形申请，那种情形要什么语言证据；过去的居留或投资居留本身是不是语言规则。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| [国籍概览](https://justica.gov.pt/Registos/Nacionalidade/Nacionalidade-portuguesa) | 打开，HTTP 200 | 支持。申请和要交的文件因个人情形而不同，并指向 “Como obter a nacionalidade portuguesa”。本次概览正文没有 CIPLE、A2 或语言证明 |
| [旧指南 URL](https://justica.gov.pt/Guias/como-obter-nacionalidade-portuguesa) | 打开，HTTP 200，最终地址是 `https://justica.gov.pt/Guias-da-Justica/como-obter-nacionalidade-portuguesa` | 与指南“2026-11-14 停在错误页”不一致。落地页现在是情形选择器，列出婚姻或事实婚姻、被葡萄牙人收养、在葡萄牙出生、葡萄牙人的子女或孙子女、住在葡萄牙、曾经是葡萄牙人等。落地页正文没有语言证明或 CIPLE |
| [CAPLE CIPLE](https://caple.letras.ulisboa.pt/exame/2/ciple) | 打开，HTTP 200 | 只证明 CIPLE 是 A2 产品。不证明国籍程序接受它 |

建议：保持现状，直到正式复核打开每一个情形子页。概览页仍然支持“先看情形、概览上没有统一语言规则”。旧 URL 今天已经能打开，和指南里的“错误页”说法不一致；但落地页仍没有语言清单，子页这次没有逐一打开。在子页被打开之前，不要改成“已经知道要考 CIPLE”，也不要和产品页合并。

历史记录：`docs/CONTENT_MAP.md` PT-1 记录概览页写文件因情形而异，且概览上没有语言规则。这与今天的概览页一致。PT-1 没有覆盖今天已经恢复的指南选择器。

### 葡萄牙 `portuguese-ciple-a2-for-citizenship-and-residence`

回答的问题：国籍记录已经给出核对 CIPLE 的理由之后，CIPLE 是什么考试，本地报名归谁。

官方页面：

| 页面 | 打开 | 是否支持核心表述 |
|---|---|---|
| 国籍概览与指南选择器 | 打开，见上一篇 | 支持“概览和选择器落地页不决定 CIPLE 是否被接受” |
| [CAPLE CIPLE](https://caple.letras.ulisboa.pt/exame/2/ciple) | 打开，HTTP 200 | 支持 A2。组件名称是指南没写的，见下 |
| [CAPLE 考试列表](https://caple.letras.ulisboa.pt/exames) | 打开，HTTP 200 | 支持 CIPLE 是 CAPLE 的一项产品，旁边还有 ACESSO、DEPLE、DIPLE 等。这不是国籍接受名单 |

建议：补充产品结构，不补充国籍接受。要求页仍应单独留下。

可补充的信息，位于 CAPLE CIPLE 页 “As componentes deste exame são três”：

- 阅读理解，以及书面产出与互动。
- 听力理解。
- 口语产出与互动。
- 同一段写明有面向约 12 至 15 岁的学校版。学校版不是国籍规则。

历史记录：`docs/CONTENT_MAP.md` PT-4 在较早的行号引用里已经摘过“三个组成部分”。当前指南正文只说 CAPLE 描述了组成部分，没有写出这三项的名称。

## 执行顺序

按“当天页面是否直接写出缺口”和“读者会不会在付款前用错”排序。

1. `tcf-irn-french-residence`。F11926 整页打开，可接受文件清单是读者最容易凭记忆订错的一项。
2. `dutch-inburgering-a2-b1-for-integration-and-citizenship`。两个 IND 页都对指名程序写出了 A2，指南仍只写“不要猜等级”。
3. `cils-b1-cittadinanza-for-italian-citizenship`。内政部页打开，豁免类别已经点名，指南还没有。
4. `ielts-ukvi-uk-visa`。主管页和考试方页都打开，缺的是获批全称、Life Skills 分等级和两年签发期。
5. `languagecert-selt-uk-visa`。只补 GOV.UK 上的两年有效和仍在名单上的 International ESOL SELT 名称。产品页仍关着，放在 IELTS 之后。
6. `portuguese-ciple-a2-for-citizenship-and-residence`。只补三项组件。国籍是否接受 CIPLE 仍未在司法部子页上确认，所以价值低于前几项。
7. `tef-canada-immigration`。补两年有效期和 2023-12-11 至 2024-05-06 的 TEF 提示。不要粘贴换算表。
8. `dele-levels-spanish-citizenship`。没有新的等级事实，合并比重写更合适。放在西班牙要求页保持不动之后，避免两篇同时大改。

保持现状的七篇里，如果以后要再开一窗，先重试打不开的页面：Migri 两页、外交部入籍 URL、France Éducation international 四页、LanguageCert 产品页、内政部国籍 URL。这些页没有打开之前，不要给芬兰、意大利对比、法国 DELF 或 TCF 产品结构加句子。

## 未能核实的项目

下列页面在 2026-12-03 没有得到可核对的正文：

| 页面 | 结果 |
|---|---|
| `https://www.languagecert.org/en/language-exams/english/languagecert-esol-selt` | HTTP 403，Incapsula 拒绝 |
| `https://www.esteri.it/it/servizi-consolari-e-visti/italiani-all-estero/cittadinanza/` | 落到 Radware 验证页 |
| `https://www.france-education-international.fr/en/test/tcf-canada` | 安全验证页，不是考试说明 |
| `https://www.france-education-international.fr/diplome/delf-tout-public?langue=fr` | 安全验证页 |
| `https://www.france-education-international.fr/diplome/dalf?langue=fr` | 安全验证页 |
| `https://www.france-education-international.fr/test/tcf-irn` | 安全验证页；另一次请求 HTTP 403 |
| `https://www.immigration.interieur.gouv.fr/devenir-francais/procedures-dacces-a-nationalite-francaise` | HTTP 403 |
| `https://migri.fi/en/language-skills` | HTTP 403，Cloudflare “Just a moment...” |
| `https://migri.fi/en/national-certificate-of-language-proficiency-yki-` | HTTP 403，Cloudflare “Just a moment...” |
| `https://examenes.cervantes.es/es/presentacion/nacionalidad` | HTTP 200，但跳到 `https://cervantes.org/es/examenes/dele` 的 2027 场次说明，原国籍考试说明未能确认 |
| `https://examenes.cervantes.es/es/dele/examenes/a2` | 同上，DELE A2 产品说明未能确认 |
| `https://examenes.cervantes.es/es/ccse/examen` | 同上，CCSE 产品说明未能确认 |

另外，葡萄牙 “Como obter a nacionalidade portuguesa” 落地页上的各个情形子页这次没有逐一打开，所以那些子页上的文件清单也未核实。
