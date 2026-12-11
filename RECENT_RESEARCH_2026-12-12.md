# 2026-12-12 每周研究更新

核对时间：2026-12-12（北京时间）。接续 12 月 9 日更新，新增 11 张卡片（数学 7、物理 2、生物 2），更新 2 张已有卡片。保留原始首投、公告与工程发布日期，晚发现的材料不改成当天成果。本轮查阅数学、算法、算法竞赛、物理和生物的一手资料；未收录的领域不凑数。

## 数学：公开证明与验证进度

| 新记录 | 一手材料、日期及 AI 分工 | 收录范围 |
| --- | --- | --- |
| 交错群 Noether 问题 | Scavia、Tschinkel、Zhang，[arXiv:2612.15264](https://arxiv.org/abs/2612.15264)，12 月 9 日首投；[定理与致谢](https://arxiv.org/html/2612.15264v1) | 声称任意底域、所有 n 的自然置换不变域 `k(x₁,…,x_n)^{A_n}` 为纯超越扩张。Astra 协助构造，作者撰写并负责证明；Astra／Claude Fable 5.2 辅助表述与校对。不能推广为任意有限群的 Noether 问题成立。待审阅。 |
| 三维 Oda 与强分解 | Tschinkel、Zhang，[arXiv:2612.15257](https://arxiv.org/abs/2612.15257)，12 月 9 日首投；[条件和 AI disclosure](https://arxiv.org/html/2612.15257v1) | 声称三维环面强分解，再经已有环面化结果得到特征零代数闭域上光滑射影三维簇的强分解。Astra 协助组合证明，人类写作；不扩大为任意维数或正特征。待审阅。 |
| Gowers U⁴ 多项式逆定理 | Green、Peluse，[arXiv:2612.13906](https://arxiv.org/abs/2612.13906)，12 月 8 日首投；[主定理、低特征与 AI declaration](https://arxiv.org/html/2612.13906v1) | 固定 p 时，相关性从准多项式依赖改进到 `c_p δ^{C_p}`；相位为取值 R/Z 的次数至多 3 的多项式，p=2 不能删去非经典相位范围。Astra 依人类熵方法提示给出初稿，人类全面重组重写。不推出所有 U^s 的多项式界；作者收到的 Gemini 辅助 p≥5 平行工作不重复计数。待审阅。 |
| 平衡函数的对称 q-stability | Javanmard、Mirrokni、Woodruff，[arXiv:2612.11578](https://arxiv.org/abs/2612.11578)，12 月 7 日首投；[Google Research 工程](https://github.com/google-research/symmetric-q-stability-lean)，12 月 9 日 UTC 发版 | q∈[1/2,9] 的端点、插值与平衡 Courtade–Kumar 极限；不能改成一般非平衡猜想。作者披露 Gemini 及多代理工具广泛协助。形式化标记表示公开材料及所列检查，不代表本站重跑。 |
| 不可约 Pisot 替换的 PaperLib 集成 | Liu、Liu，[作者投稿与核验说明](https://github.com/google-deepmind/formal-papers-2026/pull/25)、[12 月 9 日集成提交](https://github.com/google-deepmind/formal-papers/commit/c563da3cfb34c6d5f92a43ef54308b0029b3ff4e) | 本轮事件是一般有限字母表不可约 Pisot 替换的纯离散谱证明接入，并消除此前两字母背景定理的额外公理。维护者报告标准公理审计及六内核重放。原作者稿面 8 月 19 日，英文版 12 月 8 日公开；不把数学发现时间推迟到集成日。 |
| 图灵等价非普适性 | Steifer，[arXiv:2612.13960](https://arxiv.org/abs/2612.13960)，12 月 8 日 20:46 UTC 首投；[AI statement](https://arxiv.org/html/2612.13960v1)、[12 月 9 日 Hexagon 存档](https://hexagonmath.org/2612.00938v1) | ZF+依赖选择中的 Borel 归约结构结论，不是判定停机的新算法。作者称以 Astra 获得证明及起草，再做人类引导改写；其“理解全部”是自述，本站未独立审阅。归数学逻辑。 |
| 两类 exotic 辛四维流形 | [Kronheimer 首版](https://hexagonmath.org/2612.00992v1)与[Szabó 首版](https://hexagonmath.org/2612.01009v1)，均 12 月 10 日存档 | 两篇独立工作使用此前 Alpöge–Claude 拼接，分别声称 exotic S²×S² 的辛构造及手术族、exotic CP²#CP̄² 的极小辛结构。按相关应用集合记一张卡片，不再算一次四维球面问题解决。待审阅。 |

除已列明的形式化工程，本站未取得这些新数学结论的完整独立核验。对原文的主张、日期、条件与归属进行了资料核对，没有声称独立验算完整证明或编译大型 Lean。

### q-stability：30 轮检查与最终拼接分开描述

[官方 README](https://github.com/google-research/symmetric-q-stability-lean)和[作者验证记录](https://github.com/google-research/symmetric-q-stability-lean/blob/main/final/VERIFICATION_RECORD.md)报告重建 656,221 个源文件，检查主干与 29 个中间区间，各轮只使用三项标准公理。主干定理带着这 29 个区间假设，另有检查脚本比对已展开的假设和各区间定理的类型。

**q=9 的最终全量单项拼接没有在一个 Lean 进程中展开。**仓库给出的原因是整个导入闭包的内存需求；分块检查之外仍有类型对应检查这一步。因此卡片不写成最终完整项已经一次性通过内核，也不把公开日志改称本站独立复跑。q=1/2 的检查方式另列在作者说明。形式化覆盖范围也不等于论文所有推论逐项被同一规格检查。

### Pisot 与辛四维流形：保留归属和日期差别

[Pisot 原作者英文仓库](https://github.com/smilexiaoyu/pisot-substitution-paper)给出稿面日期；[投稿](https://github.com/google-deepmind/formal-papers-2026/pull/25)披露 ChatGPT 协助，并报告原工程 1,747 项声明的审计。[库集成](https://github.com/google-deepmind/formal-papers/commit/c563da3cfb34c6d5f92a43ef54308b0029b3ff4e)的 1,711 项审计是不同范围，不能混用数字。符号移位与悬挂流的定义对应仍需专业检查；本站引用维护者报告，未重建。

[Kronheimer 的 provenance](https://hexagonmath.org/2612.00992v1)明确稿件主要由 AI 生成、部分有人类理解，模型为 ChatGPT-6.2 Astra 与 Claude Fable 5.2。[Szabó 的存档](https://hexagonmath.org/2612.01009v1)自述全篇理解，将计算归给 ChatGPT，工具清单还列 Claude Fable；这不能替代外部复核。其[第二版页面](https://hexagonmath.org/2612.01009v2)标题区与版本历史的日期不一致，本轮核对了摘要与工具清单，事件日保持明确的首版 12 月 10 日。此前四维球面工作的 Lean 并不自动认证新的辛结论。

## 生物：从预测网络到实验数据分析

**AlphaFold Kinome。**[12 月 10 日官方研究发布](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)介绍基于 AlphaFold 3 的激酶—底物模型，并与 EMBL-EBI 发布覆盖六物种、逾 1.5 亿条带置信度的信号预测。在所测人类位点，已知激酶的典型排名从肽段筛选的约 33 提高到约 12；这属于测试集比较，不能视为每个位点都达到同一水平。

与 Paul Nurse 实验室合作的裂殖酵母活细胞实验关闭 Ark1 后，部分新预测靶标迅速失去磷酸标签，是本轮区分纯预测和实验支持的关键证据。数据库其他连接仍主要是预测，细胞中是否相遇还受表达、定位与时间控制；不宣称已经完成整个虚拟细胞，也不外推为临床疗效。本站未复做实验。

**CryoAnalysisBench。**[OpenAI／Ligo 的官方说明](https://openai.com/index/reconstructing-molecular-structures-with-ai/)于 12 月 10 日发布 100 项冷冻电镜分析基准，包含 50 项图重建、30 项给定密度图建模、10 项完整流程及 10 项局部分辨率改进。Astra 在断网条件下编写自己的分析软件，所示三种标准样本的校正 half-map 分辨率与存档专家值相差不足 0.1 Å。

官方将专家级表现主要限定于较容易复合物，承认错误的早期决策会影响整条分析链。本条标基准进展，不将部分成功例子扩写成全部 100 题都达专家级，也不把实验数据分析说成从零做完湿实验。所链[技术报告](https://cdn.openai.com/pdf/cryoanalysisbench.pdf)本次未成功取得全文，卡片数字依据可读官方说明；没有根据二手报道追加无法直接确认的全套失败率。

## 物理：验证器约束下的科学软件开发

**ACEMD Engine。**[12 月 9 日预印本](https://arxiv.org/abs/2612.15283)与[正文披露](https://arxiv.org/html/2612.15283v1)报告 Claude Opus 5.5、GPT-6.2 Sol 等代理从 2009 年代码出发重写 GPU 分子动力学引擎。论文指定的溶剂化蛋白、恒体积及单 GPU 设置中，相比 OpenMM 加速 3.8–4.4 倍，相比启用 cuPotential 的 OpenMM 加速 1.22–1.32 倍。[开源代码](https://github.com/acellera/acemd-engine)与商业 ACEMD 5 包装区分记录。

限制同样写进卡片：两次过弱验证器曾放过错误优化，随后补充物理测试；商业包装的 332 项保留测试通过 328 项，部分长测试仍有失败。指定时间步长下的能量漂移并未消失。“约 49 小时”是作者列出的代理工作时段、内含并行，不能当成所有代理累计工时。结合自由能结果依赖商业包装，本站没有 GPU 重跑，不称为任意体系、任意设置的最快引擎。

**VibeMaquis。**[12 月 6 日首投](https://arxiv.org/abs/2612.15591)是本轮补漏：[原文](https://arxiv.org/html/2612.15591v1)描述专家引导下，AI 代理数月编写的自旋适配、多 GPU DMRG 量子化学程序。单节点四块 GH200 的结果与其他多 GPU 软件及 1024 核 CPU 实现分别比较；跨硬件差异不能全部归因于 AI 写代码。它是科学软件与计算进展，不是发现新物理定律。本站未独立复跑。

## 已有事件后续与未新增项

**Google Formal Papers 当前快照变为 24,807 篇。**本轮直接读取[官方目录 manifest](https://google-deepmind.github.io/formal-papers/data/manifest.json)：

```json
{
  "built_at": "2026-12-10T13:24:16Z",
  "paper_count": 24807,
  "opensource_count": 24807
}
```

上轮的 25,024 属于 12 月 8 日快照，差值为 217。只更新原卡片，不新增一次规模突破；未核实删减原因，不推断 217 篇都撤回、都出错或被推翻。原仓库对命题翻译与额外公理的准确性说明仍适用，旧快照和传播的“约 2.8 万”口径在原文档中保留。

**ABC 仍是命题文件。**本轮再次下载[作者档案](https://alpo.ge/statements_only.tar.gz)，SHA-256 仍为 `8320c39d8c43ba74d4ba5d3b2e3bb87a6340764d1c2e5d923d3f99f848636796`，与 12 月 9 日一致：41 个 Lean 文件，41 个 `sorry`。更新原卡片的核对日期与状态说明，不增加新成果，不沿用 RH 的核验结论。

[OpenAI 官方历史](https://github.com/openai/math/blob/main/history.md)最新列出的结果批次仍为 12 月 4 日，未重复新增；[Anthropic formal-math](https://github.com/anthropics/formal-math/commits/main/)最新合并仍为 12 月 2 日不变子空间材料。[Cohen–Lenstra 目录](https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra)仍称 Lean 稍后发布，不上调核验状态。

算法与算法竞赛也做了查漏。比赛开放报名、旧复杂度结果的媒体再述和缺少完整评测的转述不增加突破记录。图灵等价归数学逻辑，科学模拟引擎归物理，不为填充栏目重复计数。

## 数据与发布

种子版本 **22：176 → 187 条**。新增 11 个稳定 ID；Google 目录与 ABC 的两个更正只迁移未编辑且与旧快照匹配的种子。用户修改、自建条目、删除状态及原事件日继续保留。同步首页、README、资料核对日与脚本缓存标记，并运行现有迁移测试、语法和数据检查后部署。
