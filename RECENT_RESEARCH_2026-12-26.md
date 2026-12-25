# 2026-12-26 每周研究更新

核对时间为北京时间 12 月 26 日。接续仓库的弱 BSD 专题及 12 月 24 日子集和补录，新增 **9 条**（数学 3、算法 1、物理 4、生物医学 1），更新 **2 条**。种子版本 **30：221 → 230 条**。首投、机构发布和历史漏项日期分开记录。

## 新增及一手来源

| 记录 | 来源与日期 | 核验范围 |
| --- | --- | --- |
| Granville 的多项 abc 型界 | [作者首版与 AI 分工](https://hexagonmath.org/2612.06917v1)，12 月 24 日；[AxiomMath 工程](https://github.com/AxiomMath/AbcDConjecture) | 保留代数例外集、无零真子和及两两互素等不同条件。仓库的已证猜想层级和条件附注不扩写成全部猜想已证；未取得独立重建报告。 |
| 分拆奇偶计数 | [Axiom Math 首版](https://hexagonmath.org/2612.06195v1)，12 月 22 日；[源码](https://github.com/AxiomMath/EtaPowers)、[差异与外部输入](https://raw.githubusercontent.com/AxiomMath/EtaPowers/main/DEPARTURES.md)、[结果矩阵](https://raw.githubusercontent.com/AxiomMath/EtaPowers/main/RESULTS.md) | 一致下界与沿无穷多个截止点的指数分开。形式陈述仍携带逐项列出的文献假设；标准公理审计不代表这些假设已全部证明。 |
| 量子拓扑 golden library | [David Jordan 的作者说明](https://www.anthropic.com/research/tools-for-a-golden-library)，12 月 23 日；[公告所链固定源码](https://github.com/formal-math-library/quantum-topology/tree/4934c65) | 既有地标定理、猜想陈述和定义审计基础设施合记一条。固定源码本次未成功完整读取，规模和工具效果按作者报告。外部库的疑似问题尚未经人工确认。 |
| Doppio | [主仓库](https://github.com/leanprover/doppio)、[主定理、基准和可信基础](https://raw.githubusercontent.com/leanprover/doppio/main/README.md)，12 月 24 日公告与测试 | 归算法与验证工程：机器码保证针对固定二进制和所列机器模型。性能来自项目测试，不表明本站已独立复跑，也不自动确认导出命题的数学含义。 |
| GPT-Ada 与 de Sitter 模型 | [12 月 18 日首投](https://arxiv.org/abs/2612.30255)、[作者计算材料](https://github.com/gbdl/ds-frontier)、[21 日机构介绍](https://openai.com/index/gpt-ada-physics/) | 亚稳极小值依赖有效场论与局域源假设；所选 Lean 性质不能代替全模型验证。按首投日补录，不写成观测证实。 |
| GPT-Ada 与手征 Hamiltonian | [Craig 原始预印本](https://cdn.openai.com/pdf/e30847dd-30ae-4b10-94c2-d0797c97be47/hamiltonian-formulation-of-chiral-lattice-gauge-theories.pdf)、[12 月 21 日发布](https://openai.com/index/gpt-ada-physics/) | 严格原理构造与较实用参数的数值方案分列，保留弱耦合条件。新作与旧欧氏格点条目不同；只核对摘要、正文结论及 AI 披露，未审定全篇。 |
| CAL 轴子探测设计 | [Safdi 作者说明](https://www.anthropic.com/research/will-claude-discover-dark-matter)，12 月 22 日；[axionMultiPhysics](https://github.com/bsafdi/axionMultiPhysics) | 开放仿真与原型建设属于实验设计进展。未探测到轴子；成本为设计估计，软件状态与验证按模块说明。 |
| PtPb₃Bi 低温超导 | [Nature Materials 论文](https://www.nature.com/articles/s41563-026-02819-9)、[Cornell 研究组报道](https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors)，均 12 月 16 日 | 历史漏项，保留专用 GP-Tc 模型和合成测量的分工。命中材料的预测与实验支持不外推至整个候选目录。 |
| IS-MAN 机器人超声 | [Nature Biomedical Engineering 研究](https://www.nature.com/articles/s41551-026-01856-8)、[论文 PDF](https://www.nature.com/articles/s41551-026-01856-8.pdf)，12 月 22 日；[作者代码](https://github.com/MedAI-UAIX/IS-MAN) | 前瞻性、双中心、受监督工作流的证据。扫描完成、影像质量、风险分层和临床确诊分别处理；甲状腺证据不能直接继承给其他器官。 |

本站核对原始材料与研究范围，未重建上述大型 Lean 工程、运行科学仿真或复做材料、临床实验。预印本、作者报告、同行评议发表和独立验证在各卡片分别标注。

## 已有记录的两项后续

**Google Formal Papers。**直接读取[目录 manifest](https://google-deepmind.github.io/formal-papers/data/manifest.json)，`built_at` 为 `2026-12-25T08:27:15Z`，`paper_count` 与 `opensource_count` 均为 **24,834**。比前次记录的 24,807 增加 27；没有逐篇核实增减原因，不当作新增解决问题数。

原卡片同时补入 [Anthropic 12 月 23 日语义审计说明](https://www.anthropic.com/research/tools-for-a-golden-library)。报告将该库列为审计对象，但其机器标记的疑似错误尚未经人工确认。保留原有证据标签，不把疑似语义问题改写为已确认撤稿或机检失效。

**Craig 的欧氏手征格点。**保留 10 月 6 日原 ID、日期和适用条件，新增 12 月 21 日 Hamiltonian 工作的后续链接。两个研究产物分别计数，不将连续时间的新构造反写为旧欧氏定义已经完成实时模拟。

## 其余追踪

- [OpenAI 发布历史](https://raw.githubusercontent.com/openai/math/main/history.md)最新批次仍为 12 月 19 日第 386 族，已收录，不重复新增。
- [MIT 弱 BSD 检查页](https://math.mit.edu/~drew/openai-bsd/)更新于 12 月 24 日，仍报告 48 项检查全部通过。此次未据此增加新 BSD 结果，ℚ 上一般首项公式的范围保留。
- Daniel Litt 关于 Tate 论证的两条原始社交帖本次无法读取。未仅凭聚合摘要把替代论证或人类理解程度写入卡片。
- 竞赛方面，12 月 22 日 [Um_nik 的 O(S) 子集和教程](https://codeforces.com/blog/entry/160077)已于本仓库 24 日补录，沿用现有记录。未找到应另计的重要新赛事结果。
- [Claude Conjectures](https://www.anthropic.com/conjectures)的候选目录与四项初步实验沿用原条目，未因媒体再述扩大实验支持范围。

## 数据迁移与发布检查

9 个新增稳定 ID 登记在版本 30 的增量清单；Google、Craig 两条后续存入完整旧快照，仅迁移未编辑且仍匹配快照的种子。保护本地修改、自建条目与删除状态。沿用现有完整档案构建和首页缓存机制，不更改其加载策略。

发布前检查语法、现有迁移／构建／缓存测试、数据完整性及构建产物，并核对搜索、领域筛选与证据详情。部署跟进 GitHub Pages，确认线上版本、记录总数和本期来源文档。

本轮 28 项现有测试、语法与数据检查通过；发布版构建保留 230 条完整档案。Chrome 预览已核对记录总数、Doppio 搜索与证据弹窗、生物领域搜索筛选及页面布局。本地存储保护由现有迁移测试覆盖。
