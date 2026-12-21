# 2026-12-21 · BSD 的秩等式走到了哪一步？

[OpenAI 12 月 19 日发布的第 386 族](https://github.com/openai/math/blob/main/history.md#december-19-2026)给出了弱 BSD 的 Lean 证明。对任意有理数域上的椭圆曲线 E，**有理点群的秩等于 L(E,s) 在 s=1 的消失阶数**。秩衡量有多少个相互独立的无限阶有理点方向。

## 这次去掉了什么限制？

10 月的工作在某个素数对应的 Selmer 余秩为 0 或 1 的条件下给出完整公式。12 月的秩等式不再需要这个条件。两次结果回答的问题深度不同。

例如，若秩为 2，弱 BSD 告诉我们展开式为 L(E,s) = c(s−1)² + 更高次项，其中 c ≠ 0。完整 BSD 还预测 c 的精确值，涉及周期、调节子、Tamagawa 数、扭点群和 Tate–Shafarevich 群。即使知道最后这个群有限，也还需要把这些量与 c 精确联系起来。OpenAI 明确保留了 ℚ 上的一般首项系数问题。

## 48 项检查分别验证了什么？

[Andrew Sutherland 的报告](https://math.mit.edu/~drew/openai-bsd/)于北京时间 12 月 21 日 06:42 更新。受检提交为 `25d68c071b48`。报告将独立构建的目标与证明导出文件比对，并用多个内核检查。弱 BSD 陈述与 Formal Conjectures 的 `weakBSD` 一致。

| 受检命题 | 结果 |
| --- | --- |
| ℚ 上所有椭圆曲线的弱 BSD | 8/8 |
| ℚ 上椭圆曲线的 Tate–Shafarevich 群有限 | 8/8 |
| 数域上阿贝尔簇的 Tate–Shafarevich 群有限 | 8/8 |
| 全局函数域上阿贝尔簇的完整 BSD 和上述群的有限性 | 8/8 |
| 有限域上维数至多为 2 的光滑射影概形的除子 Tate 猜想 | 8/8 |
| 从证明提取的 ℚ 上椭圆曲线黎曼假设 | 8/8 |

最后一项针对椭圆曲线的完备 L 函数。经典黎曼猜想涉及黎曼 ζ 函数，不能从这张表推断其已解决。同样，函数域上的完整公式不能直接移到 ℚ 上。

本站核对了发布记录与第三方机检报告，未自行重建 Lean 工程。机检确认给定形式陈述下的证明通过检查。数学界对定义、论文和证明的审阅以及奖项认定另行追踪。[Clay 官方页面](https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/)核对时仍列 Unsolved。

## 其他四个领域

- **算法** · [Refit](https://arxiv.org/abs/2612.27557) 让模型为不同形状的仓储机器人改写路径规划的决策函数。作者报告小车队上手调的 MAPF-LNS2 仍有优势。
- **物理** · [Jiajie Mei 的预印本](https://arxiv.org/abs/2612.27063)报告 AI 团队参与推导两个负螺旋度、任意外腿数的 Born–Infeld 波函数，并记录后续宇宙学递推研究。两篇补录均按 12 月 16 日首投日归档。
- **算法竞赛** · [QOJ 汇总](https://qoj.ac/blog/qingyu/blog/4412)本次可读快照的主表仍以 Magus Night 收尾。快照可能滞后，沿用上期统计。
- **生物** · [Anthropic 公告](https://www.anthropic.com/conjectures)仍报告四项初步实验支持，未将整个候选目录计作实验发现。

种子版本 28 新增 3 条，累计 220 条。保留 10 月 BSD 卡片，便于对照当时的假设和结论。
