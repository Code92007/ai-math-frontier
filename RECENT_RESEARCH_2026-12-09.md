# 2026-12-09：五页反例、论文形式化与跨领域研究更新

核对日期：2026-12-09（北京时间）。接续 12 月 3 日更新，重点补查近一周数学与 AI 科研消息，并补入少量此前漏项。本轮新增 12 张卡片（数学 9、算法 1、物理 1、生物 1），更新黎曼原卡片。事件日沿用原始发布／首投／版本日期；本次核对日不冒充发现日。

## 用户点名的三项

### Google“2.8 万篇”：既有文献的形式化资料库

[Formal Papers 官方仓库](https://github.com/google-deepmind/formal-papers)公开 AI 生成的数学、计算机科学文献形式化及共享背景库 PaperLib。它与发现新定理、解决新的开放问题是不同的统计对象，本站按一次资料与验证方式的进展记录。

本站读取的[官方目录 manifest](https://google-deepmind.github.io/formal-papers/data/manifest.json)包含：

```json
{
  "built_at": "2026-12-08T12:04:54Z",
  "paper_count": 25024,
  "opensource_count": 25024,
  "released_only": true,
  "release_mode": "allowlist"
}
```

因此首页保留用户所指的“约 2.8 万篇”传播口径，但明确本次可核对的已开放目录数是 **25,024**。这是指定快照的目录规模，不声称复算了全部年份仓库，也不将不同时间／开放口径混为同一个精确数字。主仓库创建于 12 月 4 日 UTC，卡片采用该日，不将各年代分仓上传过程推定为单一发现日。

官方 README 的准确性说明尤为关键：没有 `sorry` 的内核检查，仍可能检查的是翻译偏离后的命题；部分背景定理以 `megatheorem` 形式引入额外公理，需检查依赖。逐篇的差异说明可能来自隐含假设、约定或 AI 翻译错误，不能当作“数万篇人类论文被查出错误”的证据。[所查样例元数据](https://github.com/google-deepmind/formal-papers-2024/blob/main/arxiv/2407.14091/formalization.yaml)标注 Gemini 4、自主生成、`agent-reviewed`、未联系原作者；不将这个样例推广为全库都只用标准公理。本站没有批量重建。

### ABC：作者公告，41 个文件均未附证明

[Alpöge 的原帖](https://x.com/__alpoge__/status/2130080183470411888)发表于 12 月 7 日 23:21 UTC，对应北京时间 **12 月 8 日 07:21**。原帖链接保留用于追溯；网页检索工具未能直接加载 X 正文，本站实际下载并读取的原始材料是[作者网站的 statements_only.tar.gz](https://alpo.ge/statements_only.tar.gz)。

本次直接读取结果：

- 41 个 `.lean` 文件，共 7,424 行；每个文件的最终定理均以 `sorry` 代替证明，总计 41 个占位。
- 文件覆盖 abc 的有理数／数体版本、有效 Roth／Mordell、Vojta、Zilber–Pink、Artin／Dedekind／ERH 等声明。
- 档案 SHA-256：`8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796`。

例如 `AbcInequalityRationals.lean` 定义了 `rad(abc)` 的幂次不等式及显式常数，最终是 `theorem statement : Statement := sorry`。这些材料可以用来比较主张的内容，**不能验证它们的正确性**。不标“已解决”，不标“完整形式化证明”，不把 41 个声明统计成 41 项成果，也不把上一轮 RH 的机检结论套用过来。作者与未具名合作者大量使用 Claude 的归属按公告记录，具体版本和分工尚未披露。

### Tao 与 Claude 五页反例：区分发现者与读稿者

[Anthropic 的原始项目](https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces)于 12 月 2 日公开[论文](https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf)及 Lean。其目标是在复 Hilbert 空间 `ℓ²(ℕ,ℂ)` 上构造有界线性算子，只有零空间和全空间这两个闭不变子空间。它针对经典 Hilbert 空间问题，不能只写成已有的 Banach 空间反例，也不能省略“闭”这一条件。

论文披露证明由内部 Claude 于 11 月 14 日在 Claude Tag 中产出，Anthropic 研究人员核读并改善表述；形式化同样由内部 Claude 完成。仓库给出独立主命题文件、Lean 与纸面论证的偏差清单及多种检查说明。本站未本地重建，所以证据仍标机构／作者发布。

[Tao 本人频道的视频](https://www.youtube.com/watch?v=uMrZxpr8gWE)发布于 12 月 6 日，是他阅读、解释该证明的记录。Tao 是读稿者，不据此写成反例的共同发现者；视频也不另算一次猜想解决。五页自然语言证明与配套形式化工程的大小分开理解。

## 其他数学进展

| 记录 | 原始材料与日期 | 本次收录的范围 |
| --- | --- | --- |
| OpenAI 的 exotic 四维球面 | [官方历史](https://github.com/openai/math/blob/main/history.md)，12 月 4 日版本、12 月 5 日公开合并；[Lean 范围](https://github.com/openai/math/blob/main/lean/docs/381.md) | 六篇按一个家族记档。目标是四维光滑庞加莱猜想，区别于已解决的三维问题。Lean 采用不同于配套论文的路线，直接排除微分同胚，不计算 Yamabe 值；不能扩大为六篇所有主张均已机检。待审阅。 |
| Alpöge／Claude 的另一条四维球面构造 | [Manolescu 原始仓库](https://github.com/manolesc/ExoticFourSphere)，12 月 7 日 UTC 公开 | 发布者说明构造与 OpenAI 的不同；Lean 由 Alpöge 使用内部 Claude 产出。拓扑学家明确不声称已理解两份 Claude 解释稿，代为公开不等于认可。按另一条路线记档，不称为另一个猜想被解决。待审阅。 |
| 虚二次域类群 5-torsion 平均值 | [Google DeepMind 说明](https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra)、[原始手稿](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf) | 声称平均大小为 2，只是 Cohen–Lenstra 启发式的一项预测，不代表全部类群分布。Pagano 引导 Cogentic，另有 Aletheia 2 协助概念推广，使用内部 Gemini 4。Lean 据称已产生，但代码仍待发布。待审阅。 |
| 二次域类群 3-torsion 二阶矩 | [同批说明](https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra)、[原始手稿](https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/second_moment_3_torsion.pdf) | 声称二阶矩有界，推出正比例实／虚二次域类数被 3 整除；有界与精确矩公式不同。两篇均采用 superhuman 仓库 12 月 3 日实际公开提交日；[Google Research 汇总](https://github.com/google-research/google-research/tree/master/cogentic_research_papers)将该批标为 12 月 2 日，保留差别。待审阅。 |
| 正特征／混合特征奇点消解 | [Bhatt、Kollár 的 IAS 原始页面](https://www.math.ias.edu/~bhatt/resolutions/index.html)，12 月 6 日首发、8 日更新；[Birkbeck 镜像](https://github.com/CBirkbeck/resolutionOfSingularities) | 匿名提供约 450 万行 Lean，发布者报告编译成功。镜像已补入正特征完美域到 Formal Conjectures 的命题桥接及标准公理检查，不能再写成“只有编译、完全没有命题对照”；也不能扩大为所有解释稿均通过审阅。证明模型归属未披露，LLM 解释稿不获准确性保证。待审阅。 |
| 三维 Hadwiger 覆盖 | [arXiv:2611.32334](https://arxiv.org/abs/2611.32334)、[定理与 AI 披露](https://arxiv.org/html/2611.32334v3)，11 月 24 日首投、27 日 v3 | 补此前漏项：任意三维凸体由八个更小正位似副本覆盖，一般上界由 14 降至 8。Gemini 4 Carbon 系统发现并形式化，人类核查整理。不是图着色 Hadwiger 问题，也没有解决任意维数；日期保留首投日。 |

四维球面两条路线、匿名奇点消解均未由本站独立编译。纸面陈述、Lean 主命题、公理依赖、实际编译和专家理解分别描述，避免用“已提供 Lean”代替全部验证。

## 算法、物理与生物

**格算法与格密码。**[Anthropic 的四篇原始论文集合](https://github.com/anthropics/formal-math/tree/main/lattices)于 11 月 30 日公开，涉及准多项式量子格算法、search-SVP 归约、SIVP／LWE 的低噪声量子关系，以及基于 GapSVP 的公钥加密。仓库列出 132 个主要与 190 个进一步声明的形式化对应。本轮按一个集合补录。

准多项式结论保留固定模秩、足够大维数、模数及实例分布等条件。作者明确算法对当前 ML-KEM／ML-DSA 参数不实用。[偏差文档](https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md)区分量子 word-RAM 步数、纸面位操作／门数、额外对数因子和未覆盖的启发式；不写成“所有后量子密码已被破解”。本站未编译，标形式化／机构发布。

**生成式 Monte Carlo 粒子输运。**[PNAS 原始论文](https://doi.org/10.1073/pnas.2536588123)的[文献摘要与日期](https://pubmed.ncbi.nlm.nih.gov/43138002/)报告，用条件流匹配采样单元出口状态，绕过逐次散射轨迹，在所测厚介质区间获得数量级加速。常数成本是针对已训练模型的一次单元穿越，不是整个任意输运问题的总复杂度。卡片采用索引的 12 月 4 日文章日期，并注明 12 月 8 日期次日期；本站取得的是摘要与文献信息，未复跑全文实验。

**PostProt 蛋白生成后训练。**[arXiv:2612.06694](https://arxiv.org/abs/2612.06694)于 12 月 4 日首投，[正文](https://arxiv.org/html/2612.06694v1)报告自纠正微调加 RL，将 DPLM 生成由 500 步降至 20 步，并减少重复序列，另测试 ESM3 与 DISCO。所谓 25 倍主要是相同实验设置下的生成步数效率，不可扩写为训练、全部硬件或整个实验流程均加速 25 倍。折叠质量依靠计算预测，本条不称为湿实验功能成功；[代码已公开](https://github.com/jsilbergDS/PostProt)，本站未复跑。

**未新增为近期发现的消息。**12 月媒体再次传播的 TheoPhysEval“49／50 道理论物理题”对应[10 月 9 日首投、11 月 12 日修订的论文](https://arxiv.org/abs/2610.16733)。本轮留下背景来源，不把新闻重述日期改成成果发现日。该基准测量可核对的具体计算，不代表建立新物理理论。生物综述、企业合作公告与没有完整评测的算法竞赛传闻，本轮未据此增加突破卡片。

## 更新已有卡片与数据兼容

[Clay 12 月 4 日的 Millennium Prize Problems Update](https://www.claymath.org/news/millennium-prize-problems-update/)评价 RH 已形式验证的证明公告具有重大历史意义，并强调严格的人类理解和奖项评估程序。补入原 RH 卡片，不再让首页只保留 11 月 22 日时的 Clay 状态，也不据此宣布已经授奖或新增一项 RH 证明。

种子版本 **21：164 → 176 条**。新增 12 个稳定 ID；RH 后续只迁移仍匹配历史快照且未编辑的种子。保留本地修改、自建条目与删除，不更改原 RH 事件日。同步首页、核对日和脚本缓存标记。上一轮尚在工作区的版本 20 内容与来源文档一并保留。
