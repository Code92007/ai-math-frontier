# 2026-12-19 每周研究更新

北京时间 12 月 19 日核对，接续本仓库 12 月 16 日更新。新增 **8 条**（数学 4、算法 2、物理 1、生物 1），更新 **2 条**既有机检记录，总数 **209 → 217**。首投、稿面、版本和新闻日期分别记录；早期漏项不改成当天发现。

## 新增材料

| 记录 | 原始来源与日期 | 收录判断 |
| --- | --- | --- |
| Brocard–Ramanujan | [Tariolle 预印本](https://arxiv.org/abs/2612.26449)，12 月 16 日首投；[源码](https://github.com/Tariolle/brocard-ramanujan)；[第三方复核](https://erdosproblemaday.com/day/398-brocard-factorial-plus-one-square-lean-rebuilt)，17 日 | 证明声明为 `n!+1` 是平方当且仅当 `n∈{4,5,7}`。复核者报告重建、命题比对和另算有限证书；同内核重放与人类审稿分开标注。 |
| AFTD | [12 月 16 日初步报告](https://arxiv.org/abs/2612.25922)、[§7.4 重点结果](https://arxiv.org/html/2612.25922v1)、[开放库](https://github.com/rainwangphy/aftd-platform) | 10,754 是所报时窗内接受的定理数，含辅助结果。五项重点结果的重建和意义评级均来自作者；未有领域专家盲审。Shukla 范围采用原文所有 `n>r≥1`，不沿用二手摘要的仅 scale-three 说法。 |
| Rocq4All | [12 月 16 日作者公告](https://discourse.rocq-prover.org/t/rocq4all-a-verified-type-checker-for-the-type-theories-of-lean-and-rocq/3315)、[规格、假设和运行表](https://github.com/MetaRocq/Rocq4All) | 收录为证明核验基础设施。fast 与 safe 配置分列；额外优化、正规化及单射性假设和 guard 限制保留在卡片中。 |
| 椭圆曲线离散对数 | [Zhang 稿件](https://hexagonmath.org/2612.02490v1)、[15 日 20:18 UTC 发布包](https://github.com/kzoacn/math/releases/tag/ec-dlog-sqrt12-v1)、[Kiltz 独立稿](https://hexagonmath.org/2612.03048v1) | 两篇相关工作合为一张卡片。`L[1/2,√12]` 与 `L[1/2,2]` 的纸面界、阶信息条件及另一个未指定常数的完整 Lean 声明分别描述；未获得独立确认。 |
| 二元域离散对数 | [12 月 14 日 v1.1 发布](https://github.com/kzoacn/math/releases/tag/binary-dlog-v1.1)、[作者导读](https://github.com/kzoacn/math/blob/binary-dlog-v1.1/preprints/A-deterministic-polynomial-time-algorithm-for-discrete-logarithms-in-binary-fields-December-14-2026/short-proof.md) | 历史漏项，保留作者报告的多项式形式化与另外分析的数值位界。其群为二元有限域乘法群，单独归档。 |
| Carmichael 数纸面证明 | [Granville with Claude 首投历史](https://arxiv.org/abs/2612.25606)，15 日 23:15 UTC；[主定理和致谢](https://arxiv.org/html/2612.25606v1) | 将已有 Lean 路线重组为第二个纸面证明；更精细的 Pomerance 渐近式仍需额外分布假设。稿面 11 日、列表 17 日，卡片沿用首投日。 |
| Claude Conjectures | [12 月 17 日官方说明](https://www.anthropic.com/conjectures)、[开放目录](https://conjectures.claude.com/) | 数百项精选候选与四项初步实验分别描述。所链 [bioRxiv 稿](https://www.biorxiv.org/content/10.64898/2026.12.17.774882v1)本次无法取得全文，未据此追加实验细节。 |
| DiscoverPhysics | [版本历史](https://arxiv.org/abs/2605.26087)、[12 月 10 日 v3](https://arxiv.org/html/2605.26087v3)、[15 日机构介绍](https://www.simonsfoundation.org/news/can-ai-models-think-creatively-scientists-fed-them-fake-universes-to-find-out/) | 历史补录：首稿在 5 月，当前版本在 12 月 10 日。22 个模拟世界的实验设计评测属于基准；解释评分、轨迹预测和真实物理发现分别处理。 |

以上核对原始材料的结论、日期、AI 分工和验证范围。本站没有重建大型证明、复做实验或审定新数学证明。

## 两条独立检查的后续

**有效 Zilber–Pink。**[MIT 完成报告](https://math.mit.edu/~drew/zilber-pink/)更新于 12 月 16 日 02:15 UTC。导出检查和命题对照通过，`lean4lean --fresh` 的完整依赖闭包重放已完成；此前运行中的 Lean 自身内核完整闭包重放因机器中断而结束，不能算通过。新版有挑战文件和三个证明模块的小幅改动。机检范围仍是所给 Lean 陈述。

**Alpöge／匿名合作者／Claude 的 41 项命题。**[MIT 报告](https://math.mit.edu/~drew/alpoge-anon-claude/)于 12 月 16 日 16:08 UTC 更新为全部完成：448 项检查、50 次完整闭包重放全部通过，没有检查器超限。可读版说明有 12 处编辑。另有 60 项附加定理的 480 项检查，未并入原始 41 项计数；陈述与数学意图的对应仍留给专业审阅。

## 其他核对

- [OpenAI 历史](https://raw.githubusercontent.com/openai/math/main/history.md)最新成果批次仍为 12 月 14 日，已在上期收录，未重复新增。
- [Google 目录 manifest](https://google-deepmind.github.io/formal-papers/data/manifest.json)本次直接读取为 `built_at: 2026-12-12T05:11:24Z`、`paper_count: 24807`、`opensource_count: 24807`。规模与原卡片相同，保留该卡片的历史快照，不计新成果。
- [QOJ 汇总主表](https://qoj.ac/blog/qingyu/blog/4412)可读版本仍列 473 项，尾行为 Magus Night。本次直接下载返回 403，改用可读页面核对；未声称重新运行其中的程序。保留 12 月 16 日完整统计，不因定时更新再增加竞赛卡片。
- [Mikan 当前说明](https://raw.githubusercontent.com/oToToT/mikan-sssp/main/README.md)仍列已收录的主时间界和两项 Isabelle 主定理，未发现需更改该卡片结论的材料。

## 发布与迁移

种子版本 **27**，8 个新稳定 ID，两个后续只更新未编辑且仍匹配旧快照的种子。保留用户自建条目、本地修改与删除状态；同步首页、README、核对日期和脚本缓存标记。部署前执行语法、现有迁移测试、数据检查及页面搜索与筛选检查。

验证结果：16 项迁移测试、语法与数据完整性检查通过；临时 jsdom／IndexedDB 集成检查覆盖 217 条渲染、搜索、领域筛选、证据弹窗及 26→27 升级，并确认本地编辑、自建条目和删除保留。本地 HTTP 返回正确。当前浏览器工具不可用、原生 Chrome 检查超时，本轮未完成真实浏览器视觉检查。
