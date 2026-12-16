# 2026 年 12 月 16 日研究更新

本期新增 10 条记录，更新 5 条既有记录。时间线保留原始事件日期，后续核验记在原卡片内。

## 算法

[Mikan 的两版论文、作者分工与 Isabelle 证明](MIKAN_2026-12-16.md)给出了整数负权有向图上的确定性单源最短路算法。12 月 15 日原稿与 16 日修订稿合记一次。公开证明覆盖形式程序的正确性和时间界，本站未独立重放。

## 数学

[OpenAI 第 385 族的四篇手稿](https://github.com/openai/math/pull/9)标注 12 月 14 日，仓库于北京时间 15 日 15:46 合并。以下按两个主要问题归档。

- **Beal 猜想。** [手稿](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf)主张，当三个指数均至少为 3 时，正整数幂和等式的三个底数必有公共素因子。同指数时可推出费马大定理。[MIT 的 Andrew Sutherland](https://math.mit.edu/~drew/beal/)报告，两个命题都通过所列检查。[形式化说明](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md)明确指出 Lean 证明与论文证明走了不同路线。
- **Erdős–Mollin–Walsh 猜想。** 若正整数的每个素因子都至少出现两次，就称它为强数。[手稿及计算附件](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/README.md)主张，公差为 1 或 2 的三项等差数列不可能全部是强数。同批两篇基础论文研究同时阿代尔比较与射影直线上的高度不等式。这三篇论文的主结果均未被上述 Lean 检查覆盖。

四张旧卡片已按独立检查报告更新。

| 项目 | 本次核对结果 |
| --- | --- |
| [Alpöge、匿名合作者与 Claude](https://math.mit.edu/~drew/alpoge-anon-claude/) | 12 月 12 日收到的 15 个 Lean 工程覆盖早先公开的 41 项命题。MIT 报告全部通过命题比对和 Lean 内核检查，部分附加检查器达到资源上限。 |
| [OpenAI 的 abc](https://math.mit.edu/~drew/abc/) | 四组检查全部通过，包括上次出现差异的四项和式例外集。挑战文件有调整，证明导出未变。 |
| [有效 Vojta](https://math.mit.edu/~drew/vojta/) | 三组挑战文件调整了实例优先级，证明导出未变，所列检查全部通过。 |
| [有效 Zilber–Pink](https://math.mit.edu/~drew/zilber-pink/) | 截至北京时间 16 日 03:56，单项检查通过，另有一次完整依赖闭包重放仍在运行。 |

## 物理

- **三维被动量子存储。** [Patrick Hayden 的第一篇预印本](https://arxiv.org/abs/2611.21749)于 11 月 16 日首投。[作者仓库](https://github.com/pmhayden/passive-quantum-memory)列出两项 Lean 存在性定理，分别讨论热噪声与零温扰动，以及特定温区和降温条件下两者并存的情形。[项目说明](https://github.com/pmhayden/passive-quantum-memory/blob/HEAD/formalization.yaml)记录了 Hayden 的证明策略和 Gemini 4 Argon、Carbon 的分工。档案以 [12 月 15 日的协作报告](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/)为日期。结论针对数学模型。
- **OpenPhysics-Bench。** [12 月 11 日预印本](https://arxiv.org/abs/2612.18501)报告，20 种模型与工具组合合计在 41 个开放任务中的 30 个超过了参考结果。[论文图 5](https://arxiv.org/html/2612.18501v1)中最高综合分为 GPT-6.2 Astra 的 50.9。超过基线的任务数不能当作已完全解决的问题数。
- **科学模拟软件。** [Google 的测试报告](https://antigravity.google/blog/accelerating-simulation-engines-with-gemini/)列出八个软件家族已合并的 63 个改动。xTB 的一项改动减少了迭代中的重复矩阵运算，可查[上游合并记录](https://github.com/grimme-lab/xtb/pull/1466)。所测标准工作流的平均用时缩短 44%，是多项优化的综合结果。

## 生物

- **蛋白质结构预测。** [Gemini 与 AlphaFold 3 的对照报告](https://antigravity.google/blog/gemini-extends-protein-structure-prediction/)中，15 个已有实验坐标的 CASP17 靶标平均 TM-score 从 0.66 提高到 0.84。预测在正式提交截止后、实验结构揭晓前进行，未参加官方排名。
- **酶实验。** [实验报告](https://antigravity.google/blog/exploring-enzyme-sequence-structure-space-with-gemini/)覆盖三类酶、超过 800 个设计。细菌 Rubisco 首轮最佳周转速率为野生型的 1.37 倍。特异性测量仍属初步结果，尚无作物产量数据。

## 算法竞赛

12 月 16 日核对 [QOJ 汇总帖](https://qoj.ac/blog/qingyu/blog/4412)的题目主表，逐行统计得到 473 项，其中 437 行署名 Astra。按表格条目计数，未逐项核验最优性。两道代表题解均于 12 月 12 日发布，已包含在上述清单内。

- [IOI 2026 Monuments](https://qoj.ac/problem/19102/discussion/5149) 利用有序输入，把堆替换为桶和指针，将 O(N log N) 改进至 O(N)。
- [NWERC 2026 Branch Manager](https://qoj.ac/problem/29051/discussion/5456) 用全单调矩阵和 SMAWK 将树形动态规划从 O(nk²) 降至 O(nk)，沿用原题定精度模型。

两项依据赛后公开推导收录为社区题解。本站未独立复跑提交。[上期研究记录](RECENT_RESEARCH_2026-12-14.md)
