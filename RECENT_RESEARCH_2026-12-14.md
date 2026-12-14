# 2026-12-14 研究更新

核对截至北京时间 12 月 14 日。OpenAI 官方历史记为 12 月 12 日，合并时间为 17:28 UTC，即北京时间 12 月 13 日 01:28。该批 12 篇手稿分属第 382–384 族。仓库将成果归给未具名内部模型。档案按成果收录为 10 张数学卡片，其中三篇基础手稿合记。另补录 1 张天体物理卡片。[发布记录](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/history.md#december-12-2026) · [合并记录](https://github.com/openai/math/pull/8) · [模型说明](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/README.md)

## abc、π+e 与扩展黎曼猜想

- **abc 猜想。** 手稿给出互素正整数三元组的显式 abc 界。对每个 ε>0，常数 Kε 使得 a+b=c 时有 c≤Kε·rad(abc)^(1+ε)，其中 rad 取互异素因子之积。Lean 范围另列数体上的推广，以及有理 ε 下计算最优常数的程序。MIT 的 Andrew Sutherland 报告经典、有效和尖锐高阶三组通过所列检查。四项和式例外集的辅助类型类证明项在两个 Comparator 中不一致，其余所列检查通过。[手稿](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf) · [第 383 族 Lean 范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) · [MIT 检查报告](https://math.mit.edu/~drew/abc/)
- **复 Schanuel 猜想。** 若有限个复数在有理数域上线性无关，这些数及其指数生成的域具有至少同样高的超越次数。随稿发布的代数独立性结论意味着 e 与 π 之间没有非零有理系数多项式关系，π+e 和 πe 都是超越数。MIT 报告这一组的九个命题文件通过逐项检查，包括直接陈述 e、π 代数独立以及其和、积代数独立的命题。报告仍将另一次完整依赖闭包重放列为进行中。[手稿](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf) · [第 382 族 Lean 范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) · [MIT 检查报告](https://math.mit.edu/~drew/schanuel/)
- **Dedekind ζ 函数的扩展黎曼猜想。** 任意数体 K 的 Dedekind ζ 函数在开临界带内的零点实部均为 1/2。K=ℚ 给出经典版本。Lean 还列出本原 Dirichlet 特征、有限阶 Hecke 特征以及 Artin L 函数的结论，其中 Artin 版本允许临界线上的极点。Sutherland 与滑铁卢大学的 Michael Rubinstein 各自报告所列检查全部通过。Rubinstein 的报告也记录了人工阅读命题陈述这一环节。[第 384 族 Lean 范围及手稿](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/384.md) · [MIT 检查报告](https://math.mit.edu/~drew/erh/) · [Rubinstein 复跑与日志](https://mrubinst.github.io/openai-erh-lean-check/)

### 公告与公开证明的时间线

北京时间 12 月 8 日，Levent Alpöge 公布了与合作者大量使用 Claude 获得的结果，涉及数体上的 abc、Vojta 等与本批重叠的问题。本站上期核对的公开包有 41 个 Lean 文件，证明位置均为 `sorry`。北京时间 12 月 13 日，OpenAI 发布自己的手稿与 Lean 解答。OpenAI 的 abc 手稿在「Earlier work」节引用 Alpöge 公告，并明确未主张优先权。卡片保留这两次公开事件及各自证据。[Alpöge 原始公告](https://x.com/__alpoge__/status/2130080183470411888) · [作者命题档案](https://alpo.ge/statements_only.tar.gz) · [OpenAI 手稿的在先工作说明](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/build/main.tex#L373)

## 同批其他手稿

每张卡片都附原始手稿。下表中的检查结论限于外部报告列出的 Lean 命题。手稿的同行评议仍待跟进，本站未重建这些 Lean 工程。

| 收录内容 | 声明及核验范围 |
| --- | --- |
| 算术张量几何、阿代尔比较、周期关系三篇基础稿 | 公开 Comparator 覆盖若干周期逼近及子空间结论。一般张量界、Hodge 滤过的阿代尔比较及周期关系的单值化定理在覆盖之外。三篇合记一张待审阅卡片。[官方范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) |
| 阿贝尔簇的 Mumford–Tate 猜想 | 手稿主张数体上的阿贝尔簇在各素数 ℓ 的比较结论，另讨论 1-motive。猜想本身在本批 Comparator 覆盖之外。[手稿及官方范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) |
| 奇整数 ζ 值的联合代数独立性 | π 与 ζ(3)、ζ(5)、ζ(7) 等的联合代数独立性，以及相关的 Hoffman 基和 Zagier 维数公式，列入通过的逐项检查。[MIT 检查报告](https://math.mit.edu/~drew/leopoldt/) |
| Leopoldt 与 Gross–Kuz’min、p 进 Schanuel | 前者列出调节子的秩与 p 单位局部范数对数公式。后者在 p 进指数的开收敛圆盘内给出超越次数下界。对应命题组的逐项检查通过，完整依赖闭包重放仍在报告中标为进行中。[官方范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md) · [MIT 检查报告](https://math.mit.edu/~drew/leopoldt/) |
| 有界次数截断 Vojta 与强 Bombieri–Lang | 手稿给出有效的例外闭集和常数，并列出有限性应用。三个命题组在 lake comparator 遇到辅助类型类证明项不一致，其余所列检查通过。有限性陈述未给出只由曲线亏格及数体决定的点数上界。[官方范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) · [MIT 检查报告](https://math.mit.edu/~drew/vojta/) |
| 混合 Shimura 簇的有效 Zilber–Pink | 手稿给出最优子簇总次数的可计算上界和枚举算法。构建与若干命题比较通过，lake comparator 遇到不匹配，部分内核检查因资源限制未完成。[官方范围](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md) · [MIT 检查报告](https://math.mit.edu/~drew/zilber-pink/) |

## 天体物理补录

12 月 8 日，Nolan Koblischke 披露他用 Claude Fable 5.2 在 TESS 档案中独立搜索到 TESS TNO-2。MIT 团队的平行搜索也找到了同一天体。Subaru 存档在预测位置检出该天体，合并观测后团队报告轨道拟合精度约为原来的四倍。估计直径约 700–900 公里，取决于反照率，矮行星分类仍待确认。卡片日期采用 Claude 搜索报告的公开日，观测论文首版在 11 月公开。[Koblischke 的报告](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data) · [Han 等的观测论文](https://arxiv.org/abs/2611.18452)

种子版本 23 共 198 条。新增 11 条，更新 Alpöge 的 1 条历史记录，继续使用快照迁移保护浏览器里的本地编辑与删除。[上期研究更新](RECENT_RESEARCH_2026-12-12.md)
