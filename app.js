const STATUS = {
  solved: "已解决",
  progress: "实质推进",
  formalized: "形式化",
  benchmark: "基准跨越",
  community: "社区复现",
  review: "待审阅",
};

const DOMAIN = { math: "数学界", algorithms: "算法界", cp: "算法竞赛界", physics: "物理界", biology: "生物界" };
const EVIDENCE = {
  verified: "已核验 / 可机检",
  reported: "机构或作者发布",
  community: "社区整理 / 复现",
};

const SEED_VERSION = 30;
// Begin bundled data
const SEED_EVENTS = [
{
  "id": "math-2026-granville-abcd",
  "domain": "math",
  "date": "2026-12-24",
  "title": "Granville 与 Claude 推广多项 abc 型不等式，AxiomMath 公开 Lean 工程",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Andrew Granville / AxiomMath",
  "model": "Claude 为主、ChatGPT 辅助；AxiomProver 形式化",
  "summary": "预印本声称：n+1 个非零整数的本原零和元组，在适当代数例外集外满足 1+ε 的根基指数界；只排除真子和为零时，得到 n(n−1)/2+ε。四项两两互素时可改进到 2+ε，并给出高次幂方程的有限性应用。",
  "impact": "作者提出问题，Claude 主要完成证明工作，AxiomMath 另作形式化。仓库报告主结果仅依赖三项标准公理，但部分猜想只证指定层级，一条附注仍以 Alpöge 的公告界为前提。不能删去例外集或互素条件。本站未独立重建，也未审定最新版论文与全部 Lean 定义的对应。",
  "before": "从三项 abc 与 Vojta 向多项零和估计推广",
  "after": "不同条件下的多项根基界 / 作者形式化",
  "featured": true,
  "sources": [
    {
      "title": "The abc…d-conjecture and beyond",
      "url": "https://hexagonmath.org/2612.06917v1",
      "type": "作者首版 · 2026-12-24"
    },
    {
      "title": "AxiomMath：结果对应、已证层级及条件附注",
      "url": "https://github.com/AxiomMath/AbcDConjecture",
      "type": "公开 Lean 工程 · 本站未重建"
    }
  ]
},
{
  "id": "algorithms-2026-doppio-machine-code-checker",
  "domain": "algorithms",
  "date": "2026-12-24",
  "title": "Doppio 将证明检查器的保证延伸到 x86-64 可执行字节",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Lean / Doppio 项目团队",
  "model": "人类引导的 AI 代理直接编写汇编、算法及 Lean 证明",
  "summary": "项目公开 AI 直接编写的汇编检查器和针对固定二进制文件的 Doppio.sound：在所列机器与系统模型下，接受意味着输入获 con-leche 规则认可，并满足所述模型一致性结论。项目报告单 CPU 检查 Mathlib 导出用时 55.76 秒、峰值内存 10.65 GiB。",
  "impact": "性能来自 12 月 24 日、单个 EPYC vCPU 与预热文件缓存的项目测试。证明依赖处理器、Linux 启动和读文件模型、集合论及 Lean 可信基础；正确接受导出文件不保证包含用户本想检查的命题。项目为实验预览，本站未执行二进制或重建证明。",
  "before": "高级语言检查器的证明未涵盖编译与运行环节",
  "after": "固定机器码的形式保证 / 项目报告基准",
  "featured": true,
  "sources": [
    {
      "title": "Doppio：主定理、机器模型、基准与限制",
      "url": "https://github.com/leanprover/doppio",
      "type": "作者源码及 2026-12-24 基准"
    },
    {
      "title": "可读说明：What you trust 与 Limits",
      "url": "https://raw.githubusercontent.com/leanprover/doppio/main/README.md",
      "type": "固定二进制、导出语义及可信基础"
    }
  ]
},
{
  "id": "math-2026-quantum-topology-golden-library",
  "domain": "math",
  "date": "2026-12-23",
  "title": "Jordan 与 Anthropic 发布量子拓扑形式化库及定义审计工具",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "David Jordan / Shayne Longpre / Agnes Beaudry / Nima Afkhami-Jeddi / Anthropic 团队",
  "model": "Claude 代理团队（公告未逐项列模型版本）",
  "summary": "团队报告量子拓扑库含 385 项地标定理、36 项高层猜想陈述，并公开来源编目、定义锁定、测试与审计流程。重点在检验 Lean 定义是否对应文献，涵盖配边假设和几何 Langlands 等既有研究。",
  "impact": "这些是既有数学的形式化与基础设施，不等于新解 385 个开放问题。公告对外部库的机器审计标记为疑似问题，尚未经人工确认；不能据此宣称原结果被推翻。本站未重建数千万行工程；公开规模与工具效果属于作者报告，保留独立语义审阅的边界。",
  "before": "形式化新定义的含义与文献对应难以规模检查",
  "after": "量子拓扑公共库 / 定义锁定和审计流程",
  "featured": true,
  "sources": [
    {
      "title": "David Jordan：Tools for building a golden library",
      "url": "https://www.anthropic.com/research/tools-for-a-golden-library",
      "type": "作者及机构说明 · 2026-12-23"
    },
    {
      "title": "公告所指量子拓扑库固定版本",
      "url": "https://github.com/formal-math-library/quantum-topology/tree/4934c65",
      "type": "源码链接 · 本次未成功完整读取"
    }
  ]
},
{
  "id": "math-2026-axiom-partition-parity",
  "domain": "math",
  "date": "2026-12-22",
  "title": "AxiomMath 发布分拆函数奇偶计数新下界，Lean 明列外部输入",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Axiom Math 研究团队",
  "model": "AxiomProver（人类与 AI 协作，作者称自主形式化）",
  "summary": "作者声称分拆数 p(n) 的奇偶两类较小计数 N(X) 满足 N(X) ≫ X^(3/4)/(√log X·log log X)。另区分一致截止点与无穷多个截止点，后者可达指数至少 (1+√5)/4≈0.809。配套工程列出 29 项编号结果。",
  "impact": "0.809 是沿任意大截止点的指数，不能改成所有充分大 X 的一致界。Lean 目标签名保留模形式、有效素数估计等文献假设，具体输入按结果矩阵列出；仅用标准逻辑公理不表示这些假设均已内部证明。本站未重建或取得独立审阅，不宣称奇偶各半猜想已解决。",
  "before": "分拆数奇偶计数的定量下界",
  "after": "改进对数因子 / 次序列指数与条件形式化",
  "featured": true,
  "sources": [
    {
      "title": "The Parity of the Partition Function and the Arithmetic of Eta Powers",
      "url": "https://hexagonmath.org/2612.06195v1",
      "type": "作者首版 · 2026-12-22"
    },
    {
      "title": "EtaPowers：目标、依赖及验证说明",
      "url": "https://github.com/AxiomMath/EtaPowers",
      "type": "29 项结果及 challenge"
    },
    {
      "title": "DEPARTURES：签名中的文献假设与差异",
      "url": "https://raw.githubusercontent.com/AxiomMath/EtaPowers/main/DEPARTURES.md",
      "type": "作者形式化边界"
    }
  ]
},
{
  "id": "biology-2026-isman-robotic-ultrasound",
  "domain": "biology",
  "date": "2026-12-22",
  "title": "IS-MAN 机器人超声发表双中心前瞻性研究，保留人工监督",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "IS-MAN / SonoMind 研究团队（中山大学附属第一医院等）",
  "model": "Qwen3 系列 / SonoMind 多代理与专用机器人控制",
  "summary": "Nature Biomedical Engineering 报告 301 人双中心前瞻性随机交叉诊断研究。系统结合机器人探头控制、扫描规划、影像分析和报告，在甲状腺检查中扫描成功率为 91.7%，获得影像支持的结节风险分层 AUC 为 0.849。",
  "impact": "这是受监督的流程自主性，存在扫描失败，成功率不等于诊断准确率。风险分层参考由独立超声专家建立，不是所有病例的病理确诊；肝脏和颈动脉扩展评测也不能直接继承甲状腺临床证据。结果限于研究人群及条件，本站未独立复现实验。",
  "before": "超声采集及解释依赖熟练操作者",
  "after": "真实参与者的受监督机器人检查 / 前瞻性评价",
  "featured": true,
  "sources": [
    {
      "title": "Large-scale clinical validation of a large language model-driven embodied intelligence system for autonomous robotic ultrasound",
      "url": "https://www.nature.com/articles/s41551-026-01856-8",
      "type": "原始研究 · 2026-12-22"
    },
    {
      "title": "研究 PDF：摘要、参照标准与失败病例",
      "url": "https://www.nature.com/articles/s41551-026-01856-8.pdf",
      "type": "同行评议论文 · 研究条件下证据"
    },
    {
      "title": "IS-MAN 作者代码",
      "url": "https://github.com/MedAI-UAIX/IS-MAN",
      "type": "公开代码；个体临床数据有访问限制"
    }
  ]
},
{
  "id": "physics-2026-claude-cal-axion-design",
  "domain": "physics",
  "date": "2026-12-22",
  "title": "Safdi 与 Claude 开放轴子探测器仿真软件，推动 CAL 实验设计",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Ben Safdi / UC Berkeley CAL 合作团队",
  "model": "Claude（所读公告未统一列明版本）",
  "summary": "团队公开 axionMultiPhysics 多物理场有限元软件，用于磁体、拾取回路及噪声模型的联合优化，支持 CAL 等轴子探测器设计。作者称新设计有望降低大型实验成本，半米原型正在建设，计划于 2027 年初运行。",
  "impact": "这是实验设计和软件进展，尚无轴子探测信号。成本节省属于设计估算；仓库将多项功能标为 alpha 或 beta，验证范围按模块而异。公告也披露代理把自行选择误当成人类要求的失败模式。本站未复跑数值基准或验证硬件性能。",
  "before": "专有仿真与分散的探测器优化流程",
  "after": "开放仿真 / CAL 原型与全尺寸设计支持",
  "featured": false,
  "sources": [
    {
      "title": "Ben Safdi：Claude 与 CAL 实验的协作及限制",
      "url": "https://www.anthropic.com/research/will-claude-discover-dark-matter",
      "type": "作者说明 · 2026-12-22"
    },
    {
      "title": "axionMultiPhysics：源码、验证和 alpha / beta 状态",
      "url": "https://github.com/bsafdi/axionMultiPhysics",
      "type": "作者科学软件"
    }
  ]
},
{
  "id": "physics-2026-ada-hamiltonian-chiral-lattice",
  "domain": "physics",
  "date": "2026-12-21",
  "title": "Craig 与 GPT-Ada 提出连续时间的手征格点 Hamiltonian 构造",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Nathaniel Craig / OpenAI Voyager",
  "model": "GPT-Ada；人类主写正文、AI 主写补充材料并交叉编辑",
  "summary": "新预印本在三维空间格点、连续时间中构造手征规范理论，以保持规范对称的相互作用给镜像费米子开隙。以三代 SU(5) 为主要例子，给出严格的存在原理构造及更接近可模拟参数的另一构造，推进实时演化研究。",
  "impact": "严格构造限于充分弱的非零规范耦合及极端参数选择；第二构造的可模拟性以数值和弱耦合估计支持，测试并不全面。不能写成已完成任意参数下的标准模型实时模拟或解决所有连续极限。本站读取摘要、正文结论和 AI 披露，未审定 224 页完整证明或重建形式材料。日期取 12 月 21 日发布。",
  "before": "此前欧氏格点候选定义仍有实时重建障碍",
  "after": "连续时间 Hamiltonian / 原理证明和数值构造",
  "featured": true,
  "sources": [
    {
      "title": "Hamiltonian Formulation of Chiral Lattice Gauge Theories",
      "url": "https://cdn.openai.com/pdf/e30847dd-30ae-4b10-94c2-d0797c97be47/hamiltonian-formulation-of-chiral-lattice-gauge-theories.pdf",
      "type": "Nathaniel Craig 原始预印本"
    },
    {
      "title": "官方发布：与此前欧氏格点工作的差别",
      "url": "https://openai.com/index/gpt-ada-physics/",
      "type": "2026-12-21 · 两项物理研究"
    }
  ]
},
{
  "id": "physics-2026-frontier-desitter-m-theory",
  "domain": "physics",
  "date": "2026-12-18",
  "title": "De Luca、Silverstein、Torroba 与 GPT-Ada 给出 M 理论 de Sitter 模型",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "G. Bruno De Luca / Eva Silverstein / Gonzalo Torroba",
  "model": "OpenAI GPT-Ada",
  "summary": "预印本给出显式 M 理论紧致化模型，结合通量、局域源与 Casimir 能量得到亚稳的正能局部极小值。团队以数值与解析估计研究均匀及 Kaluza–Klein 方向的稳定性，并公开 Python 计算与部分 Lean 材料。",
  "impact": "结论依赖局域源匹配、响应及有效场论幂次计数等假设，未构成我们宇宙的实验证实。Lean 主要核对壁面向量丛等选定性质，不等于完整 M 理论模型已机检。本站未重跑；日期为 12 月 18 日首投，21 日机构发布是后续介绍。",
  "before": "量子引力中可控制的加速膨胀模型构造",
  "after": "有明确假设的亚稳 de Sitter 模型",
  "featured": true,
  "sources": [
    {
      "title": "A Frontier de Sitter model in M theory：首投和假设",
      "url": "https://arxiv.org/abs/2612.30255",
      "type": "作者首投 · 2026-12-18"
    },
    {
      "title": "数值、参考数据及所选 Lean 证明",
      "url": "https://github.com/gbdl/ds-frontier",
      "type": "作者复现材料 · 本站未重跑"
    },
    {
      "title": "GPT-Ada 协作与稳定性检验说明",
      "url": "https://openai.com/index/gpt-ada-physics/",
      "type": "官方后续说明 · 2026-12-21"
    }
  ]
},
{
  "id": "physics-2026-gptc-ptpb3bi-superconductor",
  "domain": "physics",
  "date": "2026-12-16",
  "title": "GP-Tc 预测新超导候选 PtPb₃Bi，合成测得约 2.98 K 转变",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Cornell / Princeton / MIT 等；Eun-Ah Kim、Leslie Schoop 团队",
  "model": "GP-Tc 专用统计学习模型；AI 文献检索",
  "summary": "研究以晶体局域图结构和电子亲和能差等特征训练 GP-Tc，预测 PtPb₃Bi 在 2.93 K 转为超导。Princeton 团队合成晶体并测得约 2.98 K 的转变，磁性和电学测量提供体超导证据。",
  "impact": "本条为 12 月 16 日发表研究的历史补录。一个命中候选与邻近家族的实验，不意味着目录中逾千项预测均已验证，也不构成所有超导机理的统一解释。模型输出含不确定性；本站核对原论文信息及所属机构报告，未复做测量。",
  "before": "材料候选的预测缺少同一候选的定量测量闭环",
  "after": "结构驱动预测 / 合成与低温测量相符",
  "featured": false,
  "sources": [
    {
      "title": "Electron-affinity difference distributions as an organizing principle for superconductivity and the discovery of PtPb3Bi",
      "url": "https://www.nature.com/articles/s41563-026-02819-9",
      "type": "原始论文 · 2026-12-16"
    },
    {
      "title": "Cornell：预测温度、合成与测量细节",
      "url": "https://news.cornell.edu/stories/2026/12/chemical-clue-leads-custom-ai-model-new-family-superconductors",
      "type": "所属机构研究报告 · 2026-12-16"
    }
  ]
},
{
  "id": "cp-2026-umnik-linear-subset-sum",
  "domain": "cp",
  "date": "2026-12-22",
  "title": "Um_nik 详解如何用 O(S) 时间求出所有可达子集和",
  "status": "community",
  "evidenceLevel": "community",
  "actor": "Um_nik（教程与实现） · dvb1r（赛后研究） · Ferume（转介）",
  "model": "ChatGPT（据原帖致谢）",
  "summary": "S 是输入正整数的总和。每加入一个数，算法只找这一轮新出现的子集和。从第二轮起，这些和可以分成若干等差数列，公差就是上一个加入的数。利用子集与补集的对称性，上一轮的每个新和只需给出两个候选起点。",
  "impact": "从候选起点沿等差数列枚举，遇到已记录或不可达的和就停。各轮新增的和互不重复，合计至多 S 个，因此总耗时为 O(S)。按输入的二进制长度衡量，这仍是伪多项式算法。dvb1r 赛后用 ChatGPT 研究此题，Ferume 将解法介绍给 Um_nik。原帖未确定算法首创者。",
  "before": "竞赛常用 bitset 优化 O(S√S / ω)，ω 为机器字长",
  "after": "确定性 O(S) 时间、O(S) 空间",
  "featured": true,
  "sources": [
    {"title":"Um_nik · Integer Subset Sum in O(S)","url":"https://codeforces.com/blog/entry/160077","type":"Codeforces 教程、证明与致谢"},
    {"title":"dvb1r 分享的 ChatGPT 回答","url":"https://chatgpt.com/s/t_6b28d699641881918e995e8585d3b9a6","type":"原帖所引 · 俄文"},
    {"title":"Um_nik 在 CF755F 中的 O(S) 实现","url":"https://codeforces.com/contest/755/submission/403183877","type":"原帖所列提交"},
    {"title":"errorgorn · Subset Sum Speedup 1","url":"https://codeforces.com/blog/entry/98663","type":"竞赛做法对照"}
  ]
},
{
  "id": "math-2026-openai-weak-bsd",
  "domain": "math",
  "date": "2026-12-19",
  "title": "弱 BSD 猜想覆盖所有有理数域椭圆曲线，Lean 证明通过独立检查",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI · Andrew Sutherland（MIT）独立检查",
  "model": "OpenAI 研究模型 · Claude Code 辅助复核",
  "summary": "OpenAI 第 386 族给出 Birch–Swinnerton-Dyer 秩猜想的形式化证明。对每条 E/ℚ，L(E,s) 在 s=1 的零点阶数等于有理点群 E(ℚ) 的秩，涵盖任意高秩。Sutherland 报告该命题与 Formal Conjectures 的 weakBSD 陈述一致，8 项检查全部通过。",
  "impact": "同批检查还包括数域上阿贝尔簇的 Tate–Shafarevich 群有限性和全局函数域上的完整 BSD。对 ℚ 上的一般椭圆曲线，首个非零项的系数仍待确定。Clay 页面仍列为未解决。",
  "before": "10 月结果要求低 Selmer 余秩",
  "after": "任意秩的秩等式 · 一般首项公式仍开放",
  "featured": true,
  "sources": [
    {
      "title": "OpenAI 第 386 族及四篇论文",
      "url": "https://github.com/openai/math/blob/main/history.md#december-19-2026",
      "type": "作者发布 · 12 月 19 日"
    },
    {
      "title": "Sutherland 的六组检查与命题对照",
      "url": "https://math.mit.edu/~drew/openai-bsd/",
      "type": "独立机检 · 12 月 20 日 UTC"
    },
    {
      "title": "Clay 千禧年问题与官方说明",
      "url": "https://www.claymath.org/millennium/birch-and-swinnerton-dyer-conjecture/",
      "type": "状态核对 · 12 月 21 日"
    }
  ]
},
{
  "id": "algorithms-2026-refit-mapf",
  "domain": "algorithms",
  "date": "2026-12-16",
  "title": "Refit 用大模型为不同形状的仓储机器人调整路径规划算法",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Eyal Weiss 等",
  "model": "大语言模型与进化搜索",
  "summary": "研究者固定多智能体路径规划算法的主体，留出一个决策函数让模型反复改写。函数可以利用机器人尺寸、占用格子和转弯扫过的区域，测试包含开发时未见的一种机器人模型。",
  "impact": "作者报告，按成功率挑出的最佳方案通常追平或超过已有方案。小规模车队中，作者手调的 MAPF-LNS2 仍占优。实验没有给出一般最优性保证。",
  "before": "逐种机器人手工改写算法",
  "after": "在固定框架内搜索决策函数",
  "featured": false,
  "sources": [
    {
      "title": "Refit 的测试设置与例外",
      "url": "https://arxiv.org/abs/2612.27557",
      "type": "作者预印本"
    }
  ]
},
{
  "id": "physics-2026-cosmological-wavefunction",
  "domain": "physics",
  "date": "2026-12-16",
  "title": "AI 团队参与推导 Born–Infeld 电动力学的宇宙学波函数",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Jiajie Mei",
  "model": "多智能体研究系统",
  "summary": "作者报告得到适用于任意外腿数、恰有两个负螺旋度的 Born–Infeld 波函数，并在后续宇宙学 BCFW 递推研究中记录主代理如何结合与研究者的讨论修正失败路线。",
  "impact": "任意外腿数限于指定螺旋度构型。论文记录了人机协作过程，本站未独立复算推导。",
  "before": "特定螺旋度下寻找通式",
  "after": "两个负螺旋度、任意外腿数",
  "featured": false,
  "sources": [
    {
      "title": "宇宙学波函数与研究过程",
      "url": "https://arxiv.org/abs/2612.27063",
      "type": "作者预印本"
    }
  ]
},
{
  "id": "biology-2026-claude-conjectures",
  "domain": "biology",
  "date": "2026-12-17",
  "title": "Claude Conjectures 发布数百项生物候选，并报告四项初步实验",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Anthropic 分子生物学团队",
  "model": "Claude 研究模型与代理团队（未逐项披露版本）",
  "summary": "团队从公开基因组与蛋白数据中筛选数百项候选，发布可追溯证据的开放目录。官方同时报告四项初步实验支持，涉及 RNA 引导 DNA 切割酶 FRIDGE、细菌酶功能、珊瑚核酸酶和动物蛋白自剪接。",
  "impact": "目录多数条目尚未经实验确认；遗传密码、脑部新基因等候选不能直接当作发现。四项初步结果仅支持各自所测现象，尚不意味着临床用途。本站读取官方说明；所链 bioRxiv 全文未成功取得，未复做实验。",
  "before": "从公开序列提出可检验线索",
  "after": "开放候选目录 / 四项所报初步实验",
  "featured": true,
  "sources": [
    {
      "title": "Claude Conjectures：候选性质、搜索方法与实验范围",
      "url": "https://www.anthropic.com/conjectures",
      "type": "官方发布 · 2026-12-17"
    },
    {
      "title": "开放候选目录",
      "url": "https://conjectures.claude.com/",
      "type": "逐项证据与后续研究方向"
    },
    {
      "title": "官方所链生物预印本",
      "url": "https://www.biorxiv.org/content/10.64898/2026.12.17.774882v1",
      "type": "本次未成功取得全文"
    }
  ]
},
{
  "id": "math-2026-brocard-ramanujan-lean",
  "domain": "math",
  "date": "2026-12-16",
  "title": "Brocard–Ramanujan 问题公开 Lean 证明，并获第三方源码重建",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Florent Tariolle；Erdős Problem a Day 复核团队",
  "model": "OpenAI GPT-6.3 Astra 代理（复核页披露）",
  "summary": "公开证明将 n!+1=m² 的自然数解分类为 n=4、5、7。借用 OpenAI 库中的六次循环谱高度不等式，把范围压至 n<10⁶，再由 Lean 内核检查有限模证书。第三方报告源码重建及与 Formal Conjectures 命题比对通过。",
  "impact": "复核团队还独立计算了有限证书；从空环境重放使用同一 Lean 内核，不能称为异构内核复核。上游高度不等式尚无所知的人类审稿。日期取 12 月 16 日 arXiv 首投；作者仓库记录 15 日已有完整证明。本站未重跑。",
  "before": "阶乘加一何时为平方的长期开放问题",
  "after": "{4,5,7} 分类 / 第三方重建与证书检查",
  "featured": true,
  "sources": [
    {
      "title": "A Lean Proof of the Brocard-Ramanujan Conjecture",
      "url": "https://arxiv.org/abs/2612.26449",
      "type": "作者首投 · 2026-12-16"
    },
    {
      "title": "证明、依赖与复跑说明",
      "url": "https://github.com/Tariolle/brocard-ramanujan",
      "type": "作者源码及核验范围"
    },
    {
      "title": "第三方 AI 辅助重建和命题比对",
      "url": "https://erdosproblemaday.com/day/398-brocard-factorial-plus-one-square-lean-rebuilt",
      "type": "2026-12-17 · 复核者报告"
    }
  ]
},
{
  "id": "math-2026-aftd-open-formal-research",
  "domain": "math",
  "date": "2026-12-16",
  "title": "AFTD 公布持续研究的 Lean 资料库与开放问题报告",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Xinrun Wang / Chang Yang / Shiji Xing / Runsheng Yu / Bo Li",
  "model": "Codex / Claude Code；12 月 12 日起 Codex 长任务使用 GPT-6.3 Astra",
  "summary": "作者报告 10 月 4 日至 12 月 15 日接受 10,754 项新陈述的 Lean 定理，并公布证明、来源和依赖。报告列出 Shukla 超立方体 Vietoris–Rips 复形塌缩猜想、split system 二次界等应用。",
  "impact": "定理数含辅助引理，不等于解决同样多的开放问题。作者对五项重点结果报告干净重建与命题人工对照，领域专家盲审尚未进行；Shukla 条目按论文覆盖所有 n>r≥1。长任务比较同时更换判据、目标要求和模型，不能单独归因为 Lean 反馈。本站未重建。",
  "before": "长期代理研究的进度与正确性主要靠自评",
  "after": "Lean 约束的持续研究 / 公开来源和失败记录",
  "featured": true,
  "sources": [
    {
      "title": "AFTD 初步报告与提交日期",
      "url": "https://arxiv.org/abs/2612.25922",
      "type": "作者首投 · 2026-12-16"
    },
    {
      "title": "重点结果、审计与限制：§7.4、§8",
      "url": "https://arxiv.org/html/2612.25922v1",
      "type": "作者完整报告"
    },
    {
      "title": "公开 Lean 库和来源记录",
      "url": "https://github.com/rainwangphy/aftd-platform",
      "type": "源码 · 本站未重建"
    }
  ]
},
{
  "id": "math-2026-rocq4all-checker",
  "domain": "math",
  "date": "2026-12-16",
  "title": "Rocq4All 发布跨 Lean／Rocq 检查器，报告大型库重放",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Nicolas Tabareau 协调的 Rocq4All / MetaRocq 团队",
  "model": "Rocq 开发、导出 OCaml 的证明检查器",
  "summary": "团队公开共同类型论、检查器及相对规格的正确性证明，并报告 Mathlib、CSLib 和 GRH 工程导出的检查。12 月 17 日 fast 运行使用默认 Lean 结构递归 guard；直接提取的 safe 版已完成 CSLib，Mathlib 与 GRH 的 safe 测试仍在进行。",
  "impact": "可靠性使用当前假设的单射性，完备性与终止另用正规化假设。fast 版额外缓存等优化的正确性尚在证明，不能把 fast 成绩等同于完整认证 safe 程序；Rocq 自检还使用 unsafe guard。本站依据项目记录，未运行检查器。",
  "before": "由不同实现复核大型形式化证明的可信基础",
  "after": "跨系统规格与检查实现 / 分配置公开核验",
  "featured": false,
  "sources": [
    {
      "title": "Rocq Prover 首次发布公告",
      "url": "https://discourse.rocq-prover.org/t/rocq4all-a-verified-type-checker-for-the-type-theories-of-lean-and-rocq/3315",
      "type": "作者公告 · 2026-12-16"
    },
    {
      "title": "源码、safe / fast 区别、假设与基准表",
      "url": "https://github.com/MetaRocq/Rocq4All",
      "type": "项目状态 · 核对至 2026-12-19"
    }
  ]
},
{
  "id": "algorithms-2026-ecdlp-lhalf-claims",
  "domain": "algorithms",
  "date": "2026-12-16",
  "title": "椭圆曲线离散对数出现 L[1/2] 新界声明，需区分纸面常数与 Lean",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Kaiyi Zhang；Eike Kiltz（两篇独立预印本）",
  "model": "OpenAI Codex / GPT-6.3 Astra",
  "summary": "Zhang 声称任意有限域椭圆曲线的确定性单带算法达到 L_q[1/2,√12]。Kiltz 另声称 L_q[1/2,2] 位时间：给定基点阶，或群阶的素因子分解时为确定性最坏界；无阶信息时为 Las Vegas 期望界。",
  "impact": "Zhang 的完整 Lean 声明覆盖另一算法的某个未指定常数 c，√12 的端到端界未形式化。Kiltz 稿未提供同等完整机检。作者披露主要由 AI 生成、缺少完整人类理解；未取得独立确认。渐近改进未给出现有密码参数上的实用破解。日期采用 Zhang 发布北京时间 16 日，Kiltz 存档标 16 日。",
  "before": "此前一般椭圆曲线离散对数的次指数路线",
  "after": "L[1/2] 新常数主张 / 理论与形式化分别记录",
  "featured": true,
  "sources": [
    {
      "title": "Zhang：摘要、AI 归属与证明范围",
      "url": "https://hexagonmath.org/2612.02490v1",
      "type": "稿面 12-16 / 存档标 12-15"
    },
    {
      "title": "Zhang 发布包及完整与补充 Lean 的区别",
      "url": "https://github.com/kzoacn/math/releases/tag/ec-dlog-sqrt12-v1",
      "type": "2026-12-15 20:18 UTC 发布"
    },
    {
      "title": "Kiltz：阶信息条件与实用限制",
      "url": "https://hexagonmath.org/2612.03048v1",
      "type": "独立预印本 · 存档标 2026-12-16"
    }
  ]
},
{
  "id": "algorithms-2026-binary-field-dlog-polynomial",
  "domain": "algorithms",
  "date": "2026-12-14",
  "title": "Zhang 发布二元域离散对数多项式时间声明及 Lean 材料",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Kaiyi Zhang（清华大学）",
  "model": "OpenAI Codex（作者披露主要贡献研究与写作）",
  "summary": "作者声称在 F_(2^n) 乘法群中，输入幂基表示及非零 g、h，可确定性求出 g 的精确阶，并返回最小离散对数或非成员证据。发布包报告完整多项式时间 Lean 结果；另分析 Õ(n¹⁴) 位操作和 Õ(n⁹) 工作位。",
  "impact": "数值时间与空间指数另作分析，不能全部归给同一 Lean 定理。二元有限域乘法群与椭圆曲线群不同；该结果不自动给出任意素域或所有密码系统的多项式算法。作者称尚无部分同时被人类核对并理解，等待外部审阅。作为 14 日漏项补入，本站未独立编译。",
  "before": "二元有限域离散对数的次指数算法",
  "after": "多项式界公开声明 / 作者 Lean 与数值分析分列",
  "featured": true,
  "sources": [
    {
      "title": "v1.1 发布、复杂度与验证范围",
      "url": "https://github.com/kzoacn/math/releases/tag/binary-dlog-v1.1",
      "type": "2026-12-14 · 作者材料"
    },
    {
      "title": "作者证明导读",
      "url": "https://github.com/kzoacn/math/blob/binary-dlog-v1.1/preprints/A-deterministic-polynomial-time-algorithm-for-discrete-logarithms-in-binary-fields-December-14-2026/short-proof.md",
      "type": "证明结构 · 本站未复跑"
    }
  ]
},
{
  "id": "math-2026-granville-carmichael-prose",
  "domain": "math",
  "date": "2026-12-15",
  "title": "Granville 与 Claude 将 Carmichael 计数的 Lean 路线转为纸面证明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Andrew Granville；此前 Kohlmeyer / Kruer / Howe / Huffman",
  "model": "Claude（具体型号未披露）",
  "summary": "新稿重组此前 Lean 路线，给出 Carmichael 数计数 C(x)=x^(1−o(1)) 的纸面证明，并将 Pomerance 更精细渐近式归结为更强的光滑素数分布下界。作者称多数新想法由自己提出，Claude 协助改写与补全细节。",
  "impact": "这是一项既有形式结果的人类理解与再证明进展。更精细的 Pomerance 渐近式仍依赖文中额外假设，不能标为无条件解决。日期保留 arXiv 15 日 UTC 首投，稿面为 11 日、列表于 17 日出现。本站未独立审稿或编译此第二证明。",
  "before": "Carmichael 数近线性计数的形式化证明路线",
  "after": "更可读的第二证明 / 更精细渐近式的条件归约",
  "featured": false,
  "sources": [
    {
      "title": "The number of Carmichael numbers up to x：首投历史",
      "url": "https://arxiv.org/abs/2612.25606",
      "type": "2026-12-15 UTC 首投"
    },
    {
      "title": "主定理、条件性结果与 Claude 分工",
      "url": "https://arxiv.org/html/2612.25606v1",
      "type": "作者正文与致谢"
    }
  ]
},
{
  "id": "physics-2026-discoverphysics-worlds",
  "domain": "physics",
  "date": "2026-12-10",
  "title": "DiscoverPhysics 用 22 个模拟世界检验 AI 设计实验与修正物理假设",
  "status": "benchmark",
  "evidenceLevel": "reported",
  "actor": "Wiemann / Smith / Melchior / Mishra-Sharma / Wilson / Izmailov / Cuesta-Lázaro",
  "model": "Claude Fable 5、Opus 5.5 等；各版本榜单分开比较",
  "summary": "12 月 10 日 v3 报告让代理在 22 个非标准物理世界中主动安排实验，再提交运动定律与代码，最强代理通过约 73% 世界。预测按留出轨迹误差评价，解释另由模型按专家量表评分；潜在粒子及隐藏维度仍困难。",
  "impact": "本条为历史补录：首稿 5 月 25 日，当前结果来自 12 月 10 日修订，机构报道在 15 日。通过比例属于模拟任务，不能当成发现真实暗物质或新物理定律；较准预测也未必给出正确解释。榜单后续模型与初稿样本数不混用，本站未重跑。",
  "before": "固定数据上的物理问答和公式拟合",
  "after": "主动实验的模拟评测 / 发现隐藏结构仍有限",
  "featured": false,
  "sources": [
    {
      "title": "论文版本历史",
      "url": "https://arxiv.org/abs/2605.26087",
      "type": "v1 2026-05-25 / v3 2026-12-10"
    },
    {
      "title": "v3 实验方法与局限",
      "url": "https://arxiv.org/html/2605.26087v3",
      "type": "作者基准报告"
    },
    {
      "title": "Simons Foundation 研究组介绍",
      "url": "https://www.simonsfoundation.org/news/can-ai-models-think-creatively-scientists-fed-them-fake-universes-to-find-out/",
      "type": "2026-12-15 · 新旧模型结果分开"
    }
  ]
},
{
  "id": "algorithms-2026-mikan-negative-weight-shortest-paths",
  "domain": "algorithms",
  "date": "2026-12-15",
  "title": "Mikan 改进确定性负权单源最短路上界，公开 Isabelle 证明",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Yu-Hsun Chiang 与四个 AI 模型",
  "model": "GPT-6.2 Astra、Gemini 4 Neon、Claude Opus 5.5、Claude Fable 5.2",
  "summary": "给定 n 个顶点、m 条边、整数边权至少为 −W 的有向多重图，Mikan 在 word RAM 上计算精确单源距离的最坏时间为 O(n + m (log n)^(3/2) log(nW) / √(log log n))。若存在可达负环，算法可在同一时间界内返回所有可达环中平均边权最小的环。",
  "impact": "日期沿用 12 月 15 日稿。16 日修订稿详列协作分工，Claude Code 参与分解和合并，Codex 提出对齐队列等改进，Gemini 提出共享余量与缩短网格。Isabelle/HOL 证明覆盖 word RAM 和计时 LLVM 模型的正确性、步数及字宽。代码导出、原生编译、接口和手写 C++ 在证明范围外。本站核对了定理与源码，未独立重放。",
  "before": "Duong 的确定性时间上界",
  "after": "m = Θ(n) 时节省 √(log n) · (log log n)^(3/2) 因子",
  "featured": true,
  "sources": [
    {"title":"Mikan 论文全文 · 12 月 16 日修订稿","url":"https://github.com/oToToT/mikan-sssp/blob/394e524dd341b6291d9cfdc78c8049e5637efced/paper/paper.pdf","type":"论文 PDF"},
    {"title":"12 月 15 日稿件及原始署名","url":"https://github.com/oToToT/mikan-sssp/blob/d082605cd9a112e52d71e2c7f845450ab0f9d4b6/paper/paper.pdf","type":"截图对应日期的论文 PDF"},
    {"title":"算法各步骤的来源与模型分工","url":"https://github.com/oToToT/mikan-sssp/blob/394e524dd341b6291d9cfdc78c8049e5637efced/paper/paper.tex#L6491-L6530","type":"作者贡献表"},
    {"title":"mikan_word_ram 与 mikan_llvm","url":"https://github.com/oToToT/mikan-sssp/blob/394e524dd341b6291d9cfdc78c8049e5637efced/proof/main/Mikan_Theorems.thy","type":"Isabelle 主定理"},
    {"title":"Duong 的确定性算法","url":"https://arxiv.org/abs/2609.05590","type":"对比基线"},
    {"title":"两版原文、截图与算法解读","url":"https://github.com/Code92007/ai-math-frontier/blob/main/MIKAN_2026-12-16.md","type":"本站整理"}
  ]
},
{
  "id": "math-2026-openai-beal",
  "domain": "math",
  "date": "2026-12-15",
  "title": "Beal 猜想与费马大定理推论通过 MIT 独立 Lean 检查",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI · Andrew Sutherland（MIT）",
  "model": "OpenAI 内部模型，具体版本未列出",
  "summary": "若正整数满足 xⁱ + yʲ = zᵏ 且三个整数指数都至少为 3，Beal 猜想断言 x、y、z 具有公共素因子。指数相等时，约去公因子就推出费马大定理。",
  "impact": "MIT 报告两个命题的所列检查全部通过。Lean 证明与论文中的证明路线不同。费马大定理在本项目中是直接推论。官方版本标注 12 月 14 日，按仓库合并时间记为北京时间 15 日。",
  "before": "允许三个指数互不相同的幂和问题",
  "after": "Beal 与等指数推论两项通过机检",
  "featured": true,
  "sources": [
    {"title":"Beal’s conjecture and primes of order three","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf","type":"原始手稿"},
    {"title":"第 385 族的 Lean 覆盖范围与证明入口","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md","type":"OpenAI 形式化说明"},
    {"title":"两个命题的复跑和日志","url":"https://math.mit.edu/~drew/beal/","type":"MIT 独立检查 · 12 月 15 日"}
  ]
},
{
  "id": "math-2026-openai-powerful-progressions",
  "domain": "math",
  "date": "2026-12-15",
  "title": "OpenAI 手稿主张排除三个连续强数，并给出等差数列公差下界",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 内部模型，具体版本未列出",
  "summary": "若每个整除正整数 N 的素数 p 都满足 p² 也整除 N，就称 N 为强数。手稿主张不存在三个连续强数，即 Erdős–Mollin–Walsh 猜想的结论，并进一步排除公差为 2 的三项强数等差数列。",
  "impact": "作者另给出依赖中间项的公差下界，发布两次格搜索的表格与素数证书。同批两篇基础手稿涉及同时阿代尔比较与射影直线上的高度不等式。这三篇的主结果均在第 385 族 Lean 检查范围之外。本站未复跑搜索。",
  "before": "三个连续正整数能否都是强数",
  "after": "手稿排除公差 1 和 2，待审阅",
  "featured": false,
  "sources": [
    {"title":"强数等差数列手稿与计算附件","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/The-Erdos-Mollin-Walsh-conjecture-and-gaps-in-powerful-progressions-December-14-2026/README.md","type":"原始手稿及附件入口"},
    {"title":"同批四篇论文的发布记录","url":"https://github.com/openai/math/pull/9","type":"发布与合并时间"},
    {"title":"第 385 族的 Lean 覆盖范围与证明入口","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md","type":"OpenAI 形式化说明"}
  ]
},
{
  "id": "physics-2026-hayden-passive-memory",
  "domain": "physics",
  "date": "2026-12-15",
  "title": "三维被动量子存储在热噪声与弱扰动下的稳定性有了 Lean 证明",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Patrick Hayden · Stanford / Google DeepMind",
  "model": "Gemini 4 Argon、Gemini 4 Carbon",
  "summary": "Hayden 给出一族三维局域量子模型。第一部分分别研究无扰动时的热稳定性与零温下的抗扰性。第二部分给出弱有限程扰动下，在指定正温区间及对数降温条件下的失效概率和存储寿命界。",
  "impact": "作者设定研究方向和证明策略，Argon 完成大部分推导及 Lean 形式化，Carbon 参与写作。公开证明针对两项存在性命题，尚不能据此推断实际器件寿命。日期取 Google 发布协作报告之日，第一篇预印本于 11 月 16 日首投。本站未独立编译。",
  "before": "无扰动时的低温自纠错",
  "after": "弱扰动与热噪声并存时的理论保证",
  "featured": true,
  "sources": [
    {"title":"两项挑战命题、解答与复跑说明","url":"https://github.com/pmhayden/passive-quantum-memory","type":"作者 Lean 4 仓库"},
    {"title":"第一部分的模型与稳定性条件","url":"https://arxiv.org/abs/2611.21749","type":"作者预印本"},
    {"title":"Google DeepMind 科研案例总览","url":"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/","type":"机构报告 · 12 月 15 日"}
  ]
},
{
  "id": "physics-2026-openphysics-bench",
  "domain": "physics",
  "date": "2026-12-11",
  "title": "OpenPhysics-Bench 上，AI 在 41 个开放任务中的 30 个超越参考结果",
  "status": "benchmark",
  "evidenceLevel": "reported",
  "actor": "Yixiong Chen 等",
  "model": "GPT-6.2 Astra、GPT-6.2 Sol、Claude Fable 5.2 等",
  "summary": "团队用 50 项物理任务评估 20 种模型与工具组合，共运行 1,200 次，每次限时 6 小时。汇总全部组合后，41 个开放任务中有 30 个至少有一次超过参考结果。GPT-6.2 Astra 的综合得分最高，为 50.9。",
  "impact": "任务以文献或经核验的结果为参照，使用程序检查候选答案。实例包括量子纠错码距离和周期三体轨道的存在性。超过基线仍可能离最优解有距离，30 项也不能归给单个模型。",
  "before": "已有文献或经验证的参考结果",
  "after": "30 / 41 项取得可检验改进",
  "featured": false,
  "sources": [
    {"title":"OpenPhysics-Bench 预印本","url":"https://arxiv.org/abs/2612.18501","type":"12 月 11 日首投"},
    {"title":"评测设计与各模型成绩","url":"https://arxiv.org/html/2612.18501v1","type":"实验与图 5"}
  ]
},
{
  "id": "physics-2026-gemini-simulation-engines",
  "domain": "physics",
  "date": "2026-12-15",
  "title": "Gemini 协助优化科学模拟软件，八个软件家族已合并 63 个补丁",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind 与开源项目维护者",
  "model": "Gemini 4 · Google Antigravity",
  "summary": "团队报告在量子化学、分子动力学和气候等模拟软件中已有 63 个合并请求获采纳。以 xTB 为例，减少重复矩阵变换和静电项计算等改动，让所测标准工作流平均用时缩短 44%。",
  "impact": "xTB #1466 已在 10 月合并，12 月 15 日是汇总报告日期。加速数字来自各项目的指定算例及多项改动，实际收益随输入及硬件变化。报告中的全年算力节省属于推广估算。",
  "before": "xTB 所测标准工作流",
  "after": "平均用时减少 44%",
  "featured": false,
  "sources": [
    {"title":"各软件的对照测试与补丁清单","url":"https://antigravity.google/blog/accelerating-simulation-engines-with-gemini/","type":"Google 技术报告"},
    {"title":"xTB 自洽电荷循环的矩阵运算优化","url":"https://github.com/grimme-lab/xtb/pull/1466","type":"上游合并记录"}
  ]
},
{
  "id": "biology-2026-gemini-casp17",
  "domain": "biology",
  "date": "2026-12-15",
  "title": "Gemini 辅助 AlphaFold 3 预测，15 个 CASP17 靶标平均 TM-score 从 0.66 升至 0.84",
  "status": "benchmark",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind",
  "model": "Gemini 4 · AlphaFold 3",
  "summary": "Gemini 为不同靶标寻找远缘序列并改进多序列比对，再交由 AlphaFold 3 预测结构。在已公开实验坐标的 15 个靶标中，TM-score 至少为 0.90 的样本由 5 个增至 10 个。",
  "impact": "团队在 CASP17 正式提交窗口关闭后、实验结构公布前进行预测。对照组采用官方基线 Model 1。这组结果只覆盖截至 11 月 29 日可供比较的选定靶标，团队没有正式参赛。",
  "before": "5 / 15 达到 TM-score 0.90",
  "after": "10 / 15 达到该阈值",
  "featured": true,
  "sources": [
    {"title":"15 个靶标逐项比较与提交时间说明","url":"https://antigravity.google/blog/gemini-extends-protein-structure-prediction/","type":"方法和图 1"},
    {"title":"Google DeepMind 科研案例总览","url":"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/","type":"机构报告 · 12 月 15 日"}
  ]
},
{
  "id": "biology-2026-gemini-enzyme-rubisco",
  "domain": "biology",
  "date": "2026-12-15",
  "title": "Gemini 参与逾 800 个酶设计的实验测试，细菌 Rubisco 最快达到野生型的 1.37 倍",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind",
  "model": "Gemini 4 与蛋白质专用模型",
  "summary": "研究团队在三类酶上测试超过 800 个设计。细菌 R. rubrum 的 Rubisco 首轮 224 个设计中约 89% 有活性，最高周转速率为野生型的 1.37 倍。第二轮 180 个设计中有 152 个有活性，最高为 1.24 倍。",
  "impact": "1.37 倍是首轮最佳值。110 个设计的初步特异性测量仍受实验精度限制。结果限于细菌酶的体外实验，尚无植物光合作用效率或作物增产数据。",
  "before": "R. rubrum 野生型 Rubisco",
  "after": "最佳周转速率提升 37%",
  "featured": false,
  "sources": [
    {"title":"三类酶的实验结果与测量限制","url":"https://antigravity.google/blog/exploring-enzyme-sequence-structure-space-with-gemini/","type":"Google 技术报告"},
    {"title":"Google DeepMind 科研案例总览","url":"https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-4-accelerating-science/","type":"机构报告 · 12 月 15 日"}
  ]
},
{
  "id": "cp-2026-astra-monuments",
  "domain": "cp",
  "date": "2026-12-12",
  "title": "IOI 2026 Monuments 赛后题解用桶和指针实现线性时间",
  "status": "community",
  "evidenceLevel": "community",
  "actor": "QOJ 匿名题解",
  "model": "Astra（按题解署名）",
  "summary": "题目给出排好序的坐标。题解从两端扫描，把对称摆放的移动费用化为各层计数差，再用桶和一个指针维护斜率变化。指针向右移动的总量可由新扫到的纪念碑数控制，向左移动的总量也为 O(N)。",
  "impact": "题解报告 O(N) 时间和空间，并称与暴力解对拍 217,902 组。线性扫描利用了原题输入有序的条件。日期取题解发布日，本站未独立复跑，记录仅反映赛后解法。",
  "before": "O(N log N)",
  "after": "O(N)",
  "featured": true,
  "sources": [
    {"title":"Monuments 的线性算法与均摊证明","url":"https://qoj.ac/problem/19102/discussion/5149","type":"QOJ 题解 #5149"},
    {"title":"Tasks surpassed by LLMs","url":"https://qoj.ac/blog/qingyu/blog/4412","type":"QOJ 社区对照表"}
  ]
},
{
  "id": "cp-2026-astra-branch-manager",
  "domain": "cp",
  "date": "2026-12-12",
  "title": "NWERC 2026 Branch Manager 赛后题解把树形 DP 降至 O(nk)",
  "status": "community",
  "evidenceLevel": "community",
  "actor": "QOJ 匿名题解",
  "model": "Astra（按题解署名）",
  "summary": "题解用凸性说明操作可集中到一个子分支，再将每条边上分配操作次数的转移写成全单调矩阵。预算不足的位置自然得不到最优值，SMAWK 可在 O(k) 时间内求出一条边的全部转移。",
  "impact": "复杂度按题目规定的定精度浮点运算计算，空间 O(nk)。原文另讨论浮点舍入与比较。本站核对题解，未独立复跑评测。",
  "before": "O(nk²)",
  "after": "O(nk)",
  "featured": false,
  "sources": [
    {"title":"Branch Manager 的转移与精度分析","url":"https://qoj.ac/problem/29051/discussion/5456","type":"QOJ 题解 #5456"},
    {"title":"Tasks surpassed by LLMs","url":"https://qoj.ac/blog/qingyu/blog/4412","type":"QOJ 社区对照表"}
  ]
},
{
  "id": "cp-2026-chatgpt-linear-decomposition-tree",
  "domain": "cp",
  "date": "2026-12-13",
  "title": "ChatGPT 给出子树异或标号与线性点分树构造：竞赛模板及适用边界",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "yuugureyuu（发布与提交）；ChatGPT（算法、证明、代码与正文，按作者声明）",
  "model": "OpenAI ChatGPT（具体模型未披露）",
  "summary": "洛谷《点分治结束了》用 a[u]=s[u] XOR 各儿子子树大小、h[u]=floor(log₂ a[u]) 一次确定分治优先级。任意连通块的最高层唯一，父链归并可在 O(n) 时间和空间构造高度 O(log n) 的点分树；标号本身也只需 O(n)。",
  "impact": "线性仅覆盖标号和父亲数组构造；常数代价的逐点路径统计仍为 O(n log n)。适合按唯一中心分配路径贡献、同军衔隔离及最近红点维护。P3806 直接枚举 m 次询问为 O(mn log n+K)；CF342E 距离表预处理 O(n log n)、单次 O(log n)；P6329 预处理 O(n log n)、单次 O(log² n)。中心不保证为重心，不能直接替换依赖规模减半的算法。原文披露 ChatGPT 创作贡献，列出两题 AC 与枚举测试；本站未独立复跑完整实现。顶点排名及线性构造已有相关工作，不主张首次发现或最优层数。",
  "before": "常用重心模板反复找中心；已有顶点排名与浅分解研究",
  "after": "显式异或标号 / O(n) 构造对数高度点分树 / 统计另计",
  "featured": true,
  "sources": [
    { "title": "点分治结束了：算法、证明、完整代码及 AI 贡献声明", "url": "https://www.luogu.com.cn/article/2mnmg3kj", "type": "作者原文 · 2026-12-13 23:26" },
    { "title": "P3806 R315375090（原文列为 AC）", "url": "https://www.luogu.com.cn/record/315375090", "type": "原文引用的评测记录" },
    { "title": "P6329 R315375629（原文列为 AC）", "url": "https://www.luogu.com.cn/record/315375629", "type": "原文引用的评测记录" },
    { "title": "本站解读：原理、应用范围与复杂度边界", "url": "https://code92007.github.io/ai-math-frontier/LINEAR_DECOMPOSITION_2026-12-14.md", "type": "技术解读与收录判断" }
  ]
},
{
  "id": "math-2026-openai-abc-conjecture",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 的 abc 猜想与四项和式例外集通过 MIT 独立 Lean 检查",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 383 族。对互素正整数 a+b=c，手稿给出每个 ε>0 对应的显式常数 Kε，使 c≤Kε·rad(abc)^(1+ε)。rad(abc) 是互异素因子之积。Lean 范围还列出数体上的推广及有理 ε 时最优常数的计算。",
  "impact": "12 月 15 日，Andrew Sutherland 报告经典、有效、尖锐高阶 abc 与四项和式例外集四组检查全部通过。OpenAI 调整了例外集挑战文件中的辅助实例，四组证明导出均与上次相同。机检覆盖所列 Lean 命题。手稿引用 Alpöge 团队先前的公告，未主张优先权。",
  "before": "经典 abc 猜想与显式常数问题",
  "after": "四组 Lean 命题通过独立检查",
  "featured": true,
  "sources": [
    {"title":"The abc conjecture","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf","type":"OpenAI 原始手稿 · 12 月 12 日公开"},
    {"title":"OpenAI 第 383 族 Lean 范围说明","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md","type":"作者形式化说明"},
    {"title":"MIT 独立检查与 12 月 15 日更新日志","url":"https://math.mit.edu/~drew/abc/","type":"Andrew Sutherland 独立机检记录"}
  ]
},
{
  "id": "math-2026-openai-schanuel-conjecture",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布复 Schanuel 猜想证明，π+e 与 πe 的超越性获独立 Lean 检查",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族。复 Schanuel 猜想给有理线性无关的复数及其指数生成的域一个超越次数下界。发布材料给出 e 与 π 的代数独立性，由此推出 π+e 与 πe 都是超越数。Lean 还列出 e^e 与 2^e 的超越性。",
  "impact": "Sutherland 的逐项表中，Schanuel、AlgebraicIndependenceEPi、AlgebraicIndependenceExpPi 等九组通过所列检查。报告中另有一次完整依赖闭包的 Lean 重放仍在运行。核验针对公开 Lean 命题，手稿的同行评议仍待跟进。",
  "before": "π 与 e 各自已知超越，两者的代数关系长期未决",
  "after": "复 Schanuel 和 π+e、πe 等推论 / 独立机检",
  "featured": true,
  "sources": [
    {
      "title": "Schanuel’s conjecture",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Schanuels-conjecture-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT：复 Schanuel 及其推论的复跑",
      "url": "https://math.mit.edu/~drew/schanuel/",
      "type": "Andrew Sutherland 独立机检记录"
    }
  ]
},
{
  "id": "math-2026-openai-extended-riemann-dedekind",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 扩展黎曼猜想手稿覆盖所有数体，Lean 获两组独立复跑",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 384 族。任意数体 K 的 Dedekind ζ_K 在开临界带内的零点实部为 1/2。K=ℚ 时给出经典 RH。发布的 Lean 也陈述本原 Dirichlet 特征和有限阶 Hecke 特征的对应结论，以及 Artin L 函数在带内的零点与极点位置。",
  "impact": "Andrew Sutherland（MIT）和 Michael Rubinstein（滑铁卢大学）分别报告两个 Comparator 命题组通过所列复跑。作为经典 RH 的推广收录。Artin 部分给出亚纯延拓及带内零极点的位置，允许临界线上的极点。手稿的同行评议仍待跟进。",
  "before": "经典 RH、Dirichlet GRH 及先前公布的部分数体结论",
  "after": "所有数体的 Dedekind ζ / 两组独立机检",
  "featured": true,
  "sources": [
    {
      "title": "The extended Riemann hypothesis for Dedekind zeta functions",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 384 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/384.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT：Dedekind ζ、Hecke 与 Artin 命题复跑",
      "url": "https://math.mit.edu/~drew/erh/",
      "type": "Andrew Sutherland 独立机检记录"
    },
    {
      "title": "Michael Rubinstein：独立复跑与阅读指南",
      "url": "https://www.math.uwaterloo.ca/~mrubinst/openai_erh/",
      "type": "滑铁卢大学 · 独立检查"
    }
  ]
},
{
  "id": "math-2026-openai-arithmetic-tensor-geometry",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布算术张量几何及周期关系的三篇基础手稿",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族的三篇基础稿从 11 月公开的张量欧氏几何出发，提出算术张量几何、张量与 Hodge 滤过的阿代尔比较，以及周期代数关系的单值化定理，供同批超越数论结果使用。",
  "impact": "公开 Comparator 选取了若干周期逼近和子空间结论。一般张量界、Hodge 滤过的阿代尔比较和周期关系的单值化定理在此次 Comparator 之外，三篇基础稿整体待审阅。",
  "before": "张量的欧氏几何及其复杂度应用",
  "after": "数论框架与周期关系手稿",
  "featured": false,
  "sources": [
    {
      "title": "Arithmetic tensor geometry",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "Adelic comparison for tensors and Hodge filtrations",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "Monodromy and algebraic relations among periods",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Monodromy-and-algebraic-relations-among-periods-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-mumford-tate-abelian-varieties",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布阿贝尔簇 Mumford–Tate 猜想证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族。手稿声称对数体上的阿贝尔簇及每个素数 ℓ，ℓ 进 Galois 像的 Zariski 闭包的单位连通分支等于 Mumford–Tate 群基变换到 ℚℓ 后所得的群，并讨论 1-motive 的推广。",
  "impact": "本批公开的 Comparator 命题未覆盖阿贝尔簇的 Mumford–Tate 猜想。卡片依据手稿和官方覆盖说明，待进一步核验。",
  "before": "阿贝尔簇的 Hodge 与 ℓ 进比较猜想",
  "after": "公开手稿 / 待审阅",
  "featured": false,
  "sources": [
    {
      "title": "The Mumford–Tate conjecture for abelian varieties",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-Mumford-Tate-conjecture-for-abelian-varieties-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-odd-zeta-independence",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布 π 与 ζ(3)、ζ(5)、ζ(7) 等的联合代数独立性证明",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族。正式命题给出 π 与 ζ(3)、ζ(5)、ζ(7) 等全族在有理数域上的联合代数独立性，指任一有限子集都没有非零有理系数多项式关系。材料另列 Hoffman 基与 Zagier 维数公式。",
  "impact": "Sutherland 的 HoffmanBasis、ZagierMZV、RiemannZetaValues 三组逐项检查通过。该报告的完整依赖闭包重放仍在进行。",
  "before": "奇整数 ζ 值逐项的超越性与相互关系长期未决",
  "after": "全族联合代数独立性 / 所列命题独立机检",
  "featured": false,
  "sources": [
    {
      "title": "Algebraic independence of odd zeta values",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Algebraic-independence-of-odd-zeta-values-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT：奇 ζ 值与多重 ζ 值相关检查",
      "url": "https://math.mit.edu/~drew/leopoldt/",
      "type": "Andrew Sutherland 独立机检记录"
    }
  ]
},
{
  "id": "math-2026-openai-leopoldt-gross-kuzmin",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布 Leopoldt 与 Gross–Kuz’min 猜想证明",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族。官方范围说明列出任意数体、任意素数的 Leopoldt 调节子秩公式，以及 Gross–Kuz’min 的 p 单位局部范数对数张成公式。",
  "impact": "Sutherland 的 PadicLogarithms 命题组通过所列检查，完整依赖闭包重放仍在进行。Gross 的首项公式在本批 Comparator 覆盖之外。",
  "before": "p 进单位调节子的秩与局部范数的张成问题",
  "after": "所列 p 进秩公式 / 独立机检",
  "featured": false,
  "sources": [
    {
      "title": "The conjectures of Leopoldt and Gross–Kuz’min",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-conjectures-of-Leopoldt-and-Gross-Kuzmin-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT：p 进对数和单位秩公式检查",
      "url": "https://math.mit.edu/~drew/leopoldt/",
      "type": "Andrew Sutherland 独立机检记录"
    }
  ]
},
{
  "id": "math-2026-openai-padic-schanuel",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布 p 进 Schanuel 猜想证明",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 382 族。在每个素数 p 对应的 p 进指数开收敛圆盘内，有限元组及其指数生成的域，其超越次数至少是原元组的有理秩。",
  "impact": "Sutherland 的 PadicSchanuel 命题组通过所列检查，完整依赖闭包重放仍在进行。p 进指数图的局部维数公式在本批 Comparator 覆盖之外。",
  "before": "p 进指数与代数关系的超越次数问题",
  "after": "收敛圆盘内的 p 进 Schanuel 界 / 独立机检",
  "featured": false,
  "sources": [
    {
      "title": "The p-adic Schanuel conjecture",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-p-adic-Schanuel-conjecture-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 382 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/382.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT：p 进 Schanuel 命题复跑",
      "url": "https://math.mit.edu/~drew/leopoldt/",
      "type": "Andrew Sutherland 独立机检记录"
    }
  ]
},
{
  "id": "math-2026-openai-effective-vojta-bombieri-lang",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 发布有效截断 Vojta 不等式及强 Bombieri–Lang 应用",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 383 族。手稿针对数体上光滑、恰当、带正规交叉边界的簇，给出有界次数点的截断高度不等式，并列出特征零有限生成域上强 Bombieri–Lang 的有限性应用。公开材料描述如何计算例外闭集与加性常数。",
  "impact": "12 月 15 日，MIT 报告 TruncatedVojta、EffectiveVojta、UnboundedVojta 的检查全部通过。三个挑战文件调整实例优先级，证明导出保持不变。有限性陈述未给出只由亏格与数体决定的曲线点数上界。",
  "before": "截断高度的不等式及其有效性问题",
  "after": "三个 Vojta 命题组通过独立 Lean 检查",
  "featured": false,
  "sources": [
    {"title":"Vojta’s conjecture and strong Bombieri–Lang","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf","type":"OpenAI 原始手稿 · 12 月 12 日公开"},
    {"title":"OpenAI 第 383 族 Lean 范围说明","url":"https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md","type":"作者形式化说明"},
    {"title":"MIT 独立检查与 12 月 15 日更新日志","url":"https://math.mit.edu/~drew/vojta/","type":"Andrew Sutherland 独立机检记录"}
  ]
},
{
  "id": "math-2026-openai-effective-zilber-pink",
  "domain": "math",
  "date": "2026-12-13",
  "title": "OpenAI 有效 Zilber–Pink 的独立检查完成，完整闭包经 lean4lean 重放",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未具名内部模型",
  "summary": "第 383 族。固定射影嵌入后，手稿给出所有最优子簇总次数的可计算上界。对带有在代数数域上定义的射影嵌入的连通典范模型，手稿给出枚举最优子簇、亏量（defect）与特殊闭包的算法。",
  "impact": "MIT 12 月 16 日 02:15 UTC 更新：所列命题比对、导出多内核检查及 lean4lean 完整闭包重放通过，仅三项标准公理。此前运行中的 Lean 自身内核完整闭包重放因机器中断而结束，未报告完成；不能把它写成也已通过。挑战文件及三项证明模块有小改动。机检确认所给 Lean 陈述，不自动确认与论文全部定义一致；本站未复跑。",
  "before": "混合 Shimura 簇中异常交会的有效控制",
  "after": "所列检查通过 / lean4lean 完整闭包重放完成",
  "featured": false,
  "sources": [
    {
      "title": "Effective Zilber–Pink for mixed Shimura varieties",
      "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf",
      "type": "OpenAI 原始手稿 · 12 月 12 日公开"
    },
    {
      "title": "OpenAI 第 383 族 Lean 范围说明",
      "url": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md",
      "type": "作者形式化说明"
    },
    {
      "title": "MIT 独立检查完成报告 · 12 月 16 日更新",
      "url": "https://math.mit.edu/~drew/zilber-pink/",
      "type": "Andrew Sutherland 独立机检记录"
    }
  ]
},
{
  "id": "physics-2026-claude-tess-tno-2",
  "domain": "physics",
  "date": "2026-12-08",
  "title": "Claude 从望远镜档案找到矮行星候选体 TESS TNO-2",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Nolan Koblischke（多伦多大学） / Te Han 等（MIT 团队）",
  "model": "Claude Fable 5.2（Koblischke 的搜索）",
  "summary": "Claude 编写移位叠加搜索程序，在 TESS 档案找到候选体，并在其他年份和巡天资料中追踪。MIT 团队平行搜索也找到同一天体。Subaru 存档图像随后命中轨道预测位置，合并观测后团队报告轨道拟合精度约为原来的四倍。",
  "impact": "候选体直径约 700–900 公里，估值取决于反照率，矮行星分类仍待确认。MIT 团队以人工设计的搜索流程寻找天体，AI 辅助分析代码和制图。日期采用 12 月 8 日关于 Claude 搜索的公开报告，MIT 论文的首版早在 11 月公开。",
  "before": "银河恒星密集区域的暗天体难以在单帧辨认",
  "after": "多巡天报告同一候选体 / 追加观测改进轨道拟合",
  "featured": false,
  "sources": [
    {
      "title": "Koblischke：Claude 搜索、Subaru 观测与平行发现",
      "url": "https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data",
      "type": "参与者原始报告 · 2026-12-08"
    },
    {
      "title": "Eleven Trans-Neptunian Objects and Eight Candidates Discovered by TESS",
      "url": "https://arxiv.org/abs/2611.18452",
      "type": "Han 等观测论文"
    }
  ]
},
{
  "id": "biology-2026-alphafold-kinome",
  "domain": "biology",
  "date": "2026-12-10",
  "title": "AlphaFold Kinome 发布逾 1.5 亿条激酶信号预测，并获酵母活细胞实验支持",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / EMBL-EBI / Francis Crick Institute",
  "model": "AlphaFold Kinome（基于 AlphaFold 3）",
  "summary": "团队将激酶、完整底物蛋白及辅因子共同建模，预测哪些激酶修饰蛋白磷酸化位点，发布人类及五种模式生物的逾 1.5 亿条预测。在裂殖酵母中，与 Paul Nurse 实验室合作快速关闭 Ark1，发现新预测靶标在几分钟内失去磷酸标签，为部分新连接提供活细胞证据。",
  "impact": "在所测人类位点的 372 个候选激酶中，已知激酶的典型排名由肽段筛选的约 33 提升至约 12。大规模数据库主要由带置信度的预测组成，活细胞验证仅覆盖所测目标；实际细胞作用还依赖表达、定位和时间。不能把 1.5 亿预测视为逐条实验确认或完整虚拟细胞。本站依据官方发布核对，未独立复做实验。",
  "before": "短肽筛选与静态结构难以还原完整信号网络",
  "after": "六物种信号预测 / 所选 Ark1 靶标活细胞支持",
  "featured": true,
  "sources": [
    {
      "title": "DeepMind：AlphaFold Kinome、评估与 Ark1 活细胞实验",
      "url": "https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/",
      "type": "官方研究发布 · 2026-12-10"
    }
  ]
},
{
  "id": "biology-2026-cryoanalysisbench",
  "domain": "biology",
  "date": "2026-12-10",
  "title": "CryoAnalysisBench：GPT-6.2 Astra 自写软件，在部分冷冻电镜任务接近专家",
  "status": "benchmark",
  "evidenceLevel": "reported",
  "actor": "OpenAI / Ligo Biosciences",
  "model": "GPT-6.2 Astra / GPT-6.2 Sol / Codex",
  "summary": "新基准覆盖 100 项冷冻电镜任务：50 项密度图重建、30 项原子模型构建、10 项完整流程及 10 项局部分辨率改进。Astra 在断网环境中编写自己的分析代码；官方报告 apoferritin、β-galactosidase 和 20S proteasome 的校正 half-map 分辨率分别为 1.50、1.76、2.03 Å，与专家存档值相差不足 0.1 Å。",
  "impact": "这是已有实验数据上的分析基准，不是从零完成湿实验。官方明确专家级表现主要见于较容易的复合物，早期错误会影响后续分析；部分成功案例不能推成所有 100 项任务均达专家水平。密度图重建、给定密度图建模和完整流程分别评价，不能混用成绩。本站核对官方说明，技术报告链接未成功读取，未独立重跑。",
  "before": "冷冻电镜分析依赖专家反复调整专用软件",
  "after": "通用代理自主分析 / 部分数据达专家分辨率",
  "featured": true,
  "sources": [
    {
      "title": "OpenAI：Reconstructing molecular structures with AI",
      "url": "https://openai.com/index/reconstructing-molecular-structures-with-ai/",
      "type": "官方基准与结果说明 · 2026-12-10"
    },
    {
      "title": "CryoAnalysisBench 官方技术报告",
      "url": "https://cdn.openai.com/pdf/cryoanalysisbench.pdf",
      "type": "官方链接 · 本次未成功取得全文"
    }
  ]
},
{
  "id": "physics-2026-ai-acemd-engine",
  "domain": "physics",
  "date": "2026-12-09",
  "title": "AI 代理重写 ACEMD，在所测单 GPU 分子动力学中加速并保留物理检查",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Gianni De Fabritiis / Stefan Doerr / Acellera Labs",
  "model": "Claude Opus 5.5 / GPT-6.2 Sol；Claude Fable 5.2 辅助包装与测试",
  "summary": "作者从 2009 年 ACEMD 代码出发，以不可由代理修改的物理验证器约束优化，报告约 49 小时代理工作时段（含并行）产出开源 GPU 引擎。在所测恒体积溶剂化蛋白上，同一 GPU 比 OpenMM 快 3.8–4.4 倍，比启用 cuPotential 的 OpenMM 快 1.22–1.32 倍；检查力误差、温度和能量守恒。",
  "impact": "速度范围属于论文指定体系、GPU、精度与时间步长。两轮优化曾因验证器过弱而放过错误方案，作者随后加强检查；商业 ACEMD 5 包装的 332 项保留测试通过 328 项，部分长程测试仍有失败。结合自由能比较由商业包装完成，不能直接视为开源引擎的独立实验。本站未重跑，不采用无条件“所有体系最快”表述；日期为 arXiv 12 月 9 日首投。",
  "before": "手工维护的 GPU 分子动力学与固定算法优化",
  "after": "物理验证约束下的代理重写 / 所测基准加速",
  "featured": true,
  "sources": [
    {
      "title": "AI agents write the fastest GPU molecular dynamics engine",
      "url": "https://arxiv.org/abs/2612.15283",
      "type": "作者预印本 · 2026-12-09"
    },
    {
      "title": "正文：模型分工、保留测试与能量漂移边界",
      "url": "https://arxiv.org/html/2612.15283v1",
      "type": "原始结果与限制 · 本站未复跑"
    },
    {
      "title": "ACEMD Engine 开源代码",
      "url": "https://github.com/acellera/acemd-engine",
      "type": "作者实现 · 区别商业 ACEMD 5"
    }
  ]
},
{
  "id": "math-2026-noether-alternating-invariants",
  "domain": "math",
  "date": "2026-12-09",
  "title": "Scavia、Tschinkel、Zhang 发布 AI 辅助的交错群 Noether 问题证明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Federico Scavia / Yuri Tschinkel / Zhijia Zhang",
  "model": "ChatGPT-6.2 Astra；Claude Fable 5.2 辅助表述和校对",
  "summary": "预印本声称：对任意域 k 和正整数 n，交错群 A_n 自然置换作用下的不变有理函数域 k(x₁,…,x_n)^{A_n} 在 k 上为纯超越扩张。证明利用 Calogero–Moser 系统中的矩阵构造适配判别式扩张的坐标，统一处理包括特征二在内的情形。",
  "impact": "解决范围是交错群这一系列及文中给出的推论，不推出任意有限群的 Noether 问题均成立。作者披露 Astra 协助发展构造，论文由人类撰写并负责正确性，Astra 与 Claude 另用于表述、校对；不归为无人指导的自主发现。本站核对主定理与分工，未独立验证证明，也未找到本项完整 Lean。日期为 12 月 9 日首投。",
  "before": "A_n 自然置换不变域在一般 n 的有理性问题",
  "after": "所有 n、任意底域的纯超越性声明",
  "featured": true,
  "sources": [
    {
      "title": "Noether's problem for alternating groups",
      "url": "https://arxiv.org/abs/2612.15264",
      "type": "作者预印本 · 2026-12-09"
    },
    {
      "title": "主定理、表示范围与 AI 致谢",
      "url": "https://arxiv.org/html/2612.15264v1",
      "type": "论文原文 · 待独立审阅"
    }
  ]
},
{
  "id": "math-2026-oda-threefold-factorization",
  "domain": "math",
  "date": "2026-12-09",
  "title": "Tschinkel、Zhang 发布三维 Oda 猜想与三维簇强分解证明预印本",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Yuri Tschinkel / Zhijia Zhang",
  "model": "ChatGPT-6.2 Astra；Claude Fable 5.2 辅助表述和校对",
  "summary": "论文声称证明三维环面几何中的 Oda 强分解猜想，再结合既有环面化结果，得到特征零代数闭域上的光滑射影三维簇强分解：任意双有理映射可由共同光滑射影模型向两端的光滑中心吹起复合表示。",
  "impact": "强分解要求共同模型分别以吹起到达两端，范围与允许吹起、吹下交错的弱分解不同；本篇不宣称所有维数和正特征版本。作者披露 Astra 协助发展组合证明，人类撰写并承担正确性责任。本站核对主定理、特征与维数条件，未完成数学审阅或找到完整形式化，保持待审阅。日期采用 12 月 9 日首投。",
  "before": "三维强分解 / Oda 扇细分问题",
  "after": "三维环面强分解及特征零射影三维簇推论",
  "featured": true,
  "sources": [
    {
      "title": "Oda's conjecture in dimension 3",
      "url": "https://arxiv.org/abs/2612.15257",
      "type": "作者预印本 · 2026-12-09"
    },
    {
      "title": "主定理 2、3 与 AI disclosure",
      "url": "https://arxiv.org/html/2612.15257v1",
      "type": "条件与人机分工 · 本站未独立验算"
    }
  ]
},
{
  "id": "math-2026-gowers-u4-polynomial",
  "domain": "math",
  "date": "2026-12-08",
  "title": "Green、Peluse 将有限域 Gowers U⁴ 逆定理推进至多项式界",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Ben Green / Sarah Peluse",
  "model": "ChatGPT-6.2 Astra",
  "summary": "预印本证明：对固定素数 p，若 F_p^n 上模长至多 1 的函数 U⁴ 范数至少为 δ，则它与某个三次以下多项式相位的相关性至少为 c_p δ^{C_p}，把此前准多项式依赖加强为多项式。作者披露以熵方法为提示，由 Astra 生成初始证明，再由人类全面重组和重写。",
  "impact": "相位取值于 R/Z，低特征特别是 p=2 时不能删去非经典多项式的范围；这也不是任意阶 U^s 的统一多项式逆定理。作者另致谢收到 Gemini 辅助的 p≥5 平行论证，本卡不将其重复计为独立结果。本站核对定理和披露，未独立审阅或获得完整 Lean。日期采用 12 月 8 日首投，12 月 10 日列表传播属于本轮查漏。",
  "before": "U⁴ 逆定理的准多项式定量界",
  "after": "固定 p 的相关性 c_p δ^{C_p}",
  "featured": true,
  "sources": [
    {
      "title": "A polynomial inverse theorem for the U⁴(F_p^n)-norm",
      "url": "https://arxiv.org/abs/2612.13906",
      "type": "12-08 首投 · 本轮查漏"
    },
    {
      "title": "原文定理、低特征说明与 AI declaration",
      "url": "https://arxiv.org/html/2612.13906v1",
      "type": "作者全文 · 论文由人类撰写"
    }
  ]
},
{
  "id": "math-2026-symmetric-q-stability",
  "domain": "math",
  "date": "2026-12-07",
  "title": "Gemini 辅助对称 q-stability 证明公开，Lean 分块检查保留拼接边界",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Adel Javanmard / Vahab Mirrokni / David P. Woodruff / Google Research",
  "model": "Google Gemini 模型与多代理工具（具体型号未逐项披露）",
  "summary": "论文声称平衡布尔函数的对称 q-stability 在 q∈[1/2,9]、ρ∈[−1,1] 上由 dictator／anti-dictator 达到极值，q→1 恢复平衡 Courtade–Kumar 不等式。12 月 9 日发布源码与检查记录：作者报告重建 656,221 个 Lean 文件，并完成主干与 29 个中间区间的 30 轮检查。",
  "impact": "q=9 最终全量单项拼接未在一个 Lean 进程中展开；作者分别检查组成定理，再以额外脚本匹配 29 个已展开假设与区间定理类型。不能写成完整最终项已经一次性机检，或一般非平衡 Courtade–Kumar 已解决。源码与日志属于作者报告，本站未下载巨大证书或复跑。日期保留 12 月 7 日预印本首投，形式化发布日另列。",
  "before": "平衡布尔函数噪声稳定性的端点与区间猜想",
  "after": "[1/2,9] 证明声明 / 分块 Lean 与拼接检查",
  "featured": true,
  "sources": [
    {
      "title": "A Proof of the Symmetric q-Stability Conjecture for Boolean Functions on [1/2,9]",
      "url": "https://arxiv.org/abs/2612.11578",
      "type": "作者预印本 · 2026-12-07"
    },
    {
      "title": "官方仓库：Verification status 与 single-term assembly 限制",
      "url": "https://github.com/google-research/symmetric-q-stability-lean",
      "type": "源码及验证说明 · 12-09 发布"
    },
    {
      "title": "30 轮干净重建与检查记录",
      "url": "https://github.com/google-research/symmetric-q-stability-lean/blob/main/final/VERIFICATION_RECORD.md",
      "type": "作者日志汇总 · 本站未复跑"
    }
  ]
},
{
  "id": "math-2026-pisot-paperlib-integration",
  "domain": "math",
  "date": "2026-12-09",
  "title": "PaperLib 纳入不可约 Pisot 替换的纯离散谱证明，并移除一项背景公理",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Chunqing Liu / Chuyu Liu / Google DeepMind Formal Papers 维护者",
  "model": "ChatGPT（具体版本未披露）",
  "summary": "12 月 9 日 PaperLib 合并不可约 Pisot 替换的形式化纯离散谱证明，覆盖有限字母表上的双边移位及正 Perron 瓦片长度对应的悬挂流，并用它替代此前作为 megatheorem 的两字母 Barge–Diamond 背景结果。维护者报告标准公理审计和六个内核重放通过。",
  "impact": "本条日期是库集成与背景公理消除，原作者手稿标 8 月 19 日，英文版 12 月 8 日公开；不能把原数学发现改写为 12 月 9 日。维护者审计的新库声明为 1,711 项，原投稿工程为 1,747 项，二者范围不同。本站读取提交及审阅记录，没有独立重建或确认全体专业审阅完成，保留机构／作者发布标签。",
  "before": "PaperLib 两字母背景定理作为额外假设",
  "after": "一般不可约 Pisot 形式化接入 / 该假设被消除",
  "featured": false,
  "sources": [
    {
      "title": "PaperLib 集成提交与检查记录",
      "url": "https://github.com/google-deepmind/formal-papers/commit/c563da3cfb34c6d5f92a43ef54308b0029b3ff4e",
      "type": "2026-12-09 · 标准公理及六内核报告"
    },
    {
      "title": "原作者投稿：命题对应、工具归属与核验范围",
      "url": "https://github.com/google-deepmind/formal-papers-2026/pull/25",
      "type": "作者及维护者报告 · 本站未重建"
    },
    {
      "title": "原作者英文手稿及日期",
      "url": "https://github.com/smilexiaoyu/pisot-substitution-paper",
      "type": "稿面 8 月 19 日 · 英文版 12 月 8 日公开"
    }
  ]
},
{
  "id": "math-2026-turing-equivalence-nonuniversal",
  "domain": "math",
  "date": "2026-12-08",
  "title": "Steifer 发布 Astra 辅助的图灵等价非普适性证明预印本",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Tomasz Steifer",
  "model": "GPT-6.2 Astra",
  "summary": "论文在 ZF 加依赖选择公理中声称：保持图灵等价的任意可数对一 Borel 映射，其值域与每个图灵锥相交；由此推出两份图灵等价的不交并不能 Borel 归约到一份，回答 Kechris 关于图灵等价是否为普适可数 Borel 等价关系的问题。",
  "impact": "这是描述集合论与可计算性中的 Borel 归约结构结论，不提供判定停机的新算法。作者披露以 Astra 获得证明并起草，再由人类引导重写；Hexagon 的全篇理解标签是作者自述，本站没有取得独立专家审阅或完整形式化。日期采用 arXiv 12 月 8 日 20:46 UTC 首投，Hexagon 于 12 月 9 日公开存档。",
  "before": "Kechris 的图灵等价普适性问题",
  "after": "ZF+DC 中非普适性的公开证明声明",
  "featured": false,
  "sources": [
    {
      "title": "On the nonuniversality of Turing equivalence：提交历史",
      "url": "https://arxiv.org/abs/2612.13960",
      "type": "作者预印本 · 2026-12-08 UTC"
    },
    {
      "title": "原文主定理与 AI statement",
      "url": "https://arxiv.org/html/2612.13960v1",
      "type": "证明与人类引导的改写披露"
    },
    {
      "title": "作者 Hexagon 存档与工具披露",
      "url": "https://hexagonmath.org/2612.00938v1",
      "type": "2026-12-09 · 自述理解范围"
    }
  ]
},
{
  "id": "math-2026-ai-exotic-symplectic-manifolds",
  "domain": "math",
  "date": "2026-12-10",
  "title": "Kronheimer、Szabó 将 Alpöge–Claude 拼接用于两类 exotic 辛四维流形",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Peter Kronheimer / Zoltán Szabó（两篇独立预印本）",
  "model": "ChatGPT-6.2 Astra / Claude Fable 5.2；另一篇标 ChatGPT / Claude Fable",
  "summary": "两篇新预印本在此前 Alpöge–Claude 四维球面的拼接构造上发展辛几何应用：Kronheimer 声称构造 exotic S²×S²，并经环面手术得到无穷多个光滑结构；Szabó 修改拼接并使用 Luttinger 手术，声称得到与 CP²#CP̄² 同胚但不微分同胚的极小辛流形。",
  "impact": "原四维球面材料的 Lean 检查不能自动认证这些新的辛结论。Kronheimer 的发布自述为主要 AI 生成、仅部分人类理解；Szabó 自述全篇理解并将计算归给 ChatGPT，两者不能混称同等独立核验。本站核对原始摘要、归属与版本记录，未验证完整证明；两篇相关后续按一个应用集合记录，日期为 12 月 10 日首次存档。",
  "before": "Alpöge–Claude 的四维球面拼接构造",
  "after": "两类 exotic 辛流形的应用证明声明",
  "featured": false,
  "sources": [
    {
      "title": "Kronheimer：A symplectic homotopy S²×S² and surgeries on its fixed torus",
      "url": "https://hexagonmath.org/2612.00992v1",
      "type": "首版 · 2026-12-10 · 含 provenance"
    },
    {
      "title": "Szabó：An exotic symplectic CP²#CP̄²",
      "url": "https://hexagonmath.org/2612.01009v1",
      "type": "首版及版本历史 · 2026-12-10"
    },
    {
      "title": "Szabó 第二版：摘要与工具清单",
      "url": "https://hexagonmath.org/2612.01009v2",
      "type": "页面与历史日期不一致 · 本轮核对摘要"
    }
  ]
},
{
  "id": "physics-2026-vibemaquis-quantum-chemistry",
  "domain": "physics",
  "date": "2026-12-06",
  "title": "VibeMaquis：AI 代理编写多 GPU 量子化学 DMRG 软件，专家引导并报告基准加速",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Kalman Szenes / Markus Reiher（ETH Zürich）",
  "model": "GPT 系列 / Claude Opus 5.5；Pi、Codex 与 Claude Code",
  "summary": "作者公开由 AI 代理编写的自旋适配、多 GPU 密度矩阵重整化群程序 VibeMaquis，称在专家指导下历时数月从零开发。在标准量子化学体系、单节点四块 GH200 GPU 上，相比所测其他开源多 GPU DMRG 程序获得数倍速度，另与 1024 CPU 核的实现作对比。",
  "impact": "本条记录科学软件实现与计算能力进展，不是新的量子力学定律。GPU 与 CPU 对比同时改变硬件，不能把全部加速归因于 AI 编码；多 GPU 程序间的比较也限论文所测配置、精度和体系。作者承担研究设计与专业引导，不能写成全程无人参与。本站未复跑；日期保留 12 月 6 日首投，属于本轮补漏。",
  "before": "复杂 DMRG 软件通常需专家长期开发与优化",
  "after": "专家引导的 AI 软件实现 / 所测多 GPU 基准加速",
  "featured": false,
  "sources": [
    {
      "title": "When the Code Writes Itself: AI Agents Are Reshaping the Development of Complex Software in Quantum Chemistry",
      "url": "https://arxiv.org/abs/2612.15591",
      "type": "作者预印本 · 2026-12-06 首投 · 本轮补漏"
    },
    {
      "title": "正文：硬件、基准、开发过程与 AI 披露",
      "url": "https://arxiv.org/html/2612.15591v1",
      "type": "原始研究材料 · 本站未独立复跑"
    }
  ]
},
{
  "id": "math-2026-alpoge-abc-vojta-announcement",
  "domain": "math",
  "date": "2026-12-08",
  "title": "Alpöge／合作者／Claude 的 41 项命题完成全部所列独立机检",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "Levent Alpöge / 暂未具名的合作者",
  "model": "Claude（具体版本未披露）",
  "summary": "北京时间 12 月 8 日公告的首批材料只列出 41 个命题。MIT 的 Andrew Sutherland 于 12 月 12 日收到 15 个 Lean 工程，14 日报告全部 41 项都有对应证明，均通过命题比对与 Lean 内核检查，其中 15 项按具名子命题核对。",
  "impact": "MIT 12 月 16 日 16:08 UTC 完成报告：41 项原始命题对应的 448 项检查与 50 次完整闭包重放均通过，没有检查器停机或超限，目标只依赖三项标准公理。另有 60 项附加定理的 480 项检查通过，须与原始 41 项分开计数。可读版有 12 处编辑以便各检查器完成。形式陈述是否充分对应原数学问题仍须审阅，本站未复跑。",
  "before": "12 月 8 日公告及命题包",
  "after": "原 41 项：448 项检查及 50 次完整重放通过",
  "featured": true,
  "sources": [
    {
      "title": "MIT 全部检查完成、可读源码与日志",
      "url": "https://math.mit.edu/~drew/alpoge-anon-claude/",
      "type": "Andrew Sutherland · 2026-12-16 16:08 UTC 更新"
    },
    {
      "title": "Alpöge 原始公告：结果清单与 Claude 分工",
      "url": "https://x.com/__alpoge__/status/2130080183470411888",
      "type": "作者公告 · 北京时间 2026-12-08"
    },
    {
      "title": "作者公开包：statements_only.tar.gz",
      "url": "https://alpo.ge/statements_only.tar.gz",
      "type": "原始命题包 · 仅含占位证明"
    },
    {
      "title": "OpenAI 后续发布与对 Alpöge 公告的引用",
      "url": "https://github.com/openai/math/blob/main/history.md#december-12-2026",
      "type": "另一份公开手稿及 Lean"
    }
  ]
},
{
  "id": "math-2026-deepmind-formal-papers-paperlib",
  "domain": "math",
  "date": "2026-12-04",
  "title": "Google 论文形式化目录：12 月 25 日开放快照列 24,834 篇",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / Formal Papers / PaperLib",
  "model": "AI 自动形式化系统；所查样例标注 Gemini 4",
  "summary": "Formal Papers 将既有数学与计算机科学文献转为 Lean 4 工程并共享 PaperLib。开放目录曾在 12 月 8 日列 25,024 篇、10 日列 24,807 篇；本轮读取 12 月 25 日 08:27:15 UTC 快照列 24,834 篇。不同快照与传播中的“约 2.8 万篇”须分开。",
  "impact": "相对前次已记录规模增加 27 篇，目录变化原因未逐篇核实，不按新解决问题数计算。12 月 23 日 Anthropic 将该库列入语义审计对象；机器标记的疑似定义／文献对应问题尚未经人工确认，不能写成证明已推翻。仍须核对 megatheorem 额外公理和命题翻译；本站未批量重建。",
  "before": "研究论文逐篇形式化 / 背景理论重复建设",
  "after": "数万篇实验性形式化 + 共享 PaperLib",
  "featured": true,
  "sources": [
    {
      "title": "官方仓库：项目范围、megatheorem 与准确性说明",
      "url": "https://github.com/google-deepmind/formal-papers",
      "type": "一手资料 · 实验性 AI 形式化"
    },
    {
      "title": "官方目录快照：paper_count = 24834",
      "url": "https://google-deepmind.github.io/formal-papers/data/manifest.json",
      "type": "本轮直接读取 · built_at 2026-12-25T08:27:15Z"
    },
    {
      "title": "样例元数据：模型、标准公理及 agent-reviewed",
      "url": "https://github.com/google-deepmind/formal-papers-2024/blob/main/arxiv/2407.14091/formalization.yaml",
      "type": "单篇样例 · 不代表全库均无额外公理"
    },
    {
      "title": "Anthropic 的形式化语义审计及未确认限制",
      "url": "https://www.anthropic.com/research/tools-for-a-golden-library",
      "type": "2026-12-23 · 疑似问题非人工确认"
    }
  ]
},
{
  "id": "math-2026-claude-invariant-subspace-counterexample",
  "domain": "math",
  "date": "2026-12-02",
  "title": "Claude 五页反例否定复 Hilbert 空间不变子空间问题，Tao 发布读稿视频",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Anthropic / Claude；Terence Tao 公开读稿",
  "model": "内部 Claude 研究模型（Claude Tag；版本未披露）",
  "summary": "Anthropic 公开 ℓ²(ℕ,ℂ) 上有界线性算子的反例及 Lean 工程：其闭不变子空间只有零空间与全空间。作者披露证明由内部 Claude 于 11 月 14 日产出，研究人员核读并改进表述；12 月 2 日公开，Tao 于 12 月 6 日发布阅读这篇短证明的视频。",
  "impact": "反例针对可分无限维复 Hilbert 空间的经典问题，不是有限维矩阵，也不是只重复早已存在的 Banach 空间反例。公开论文和 Lean 均归于 Claude；Tao 的角色是阅读解释，不应写成 Tao 与 Claude 共同发现。仓库提供主命题、偏差清单及检查方法，报告标准公理和额外内核检查；本站未本地重建，保留机构发布标签。五页论文与形式化代码的规模分开理解。",
  "before": "复 Hilbert 空间上的经典不变子空间问题",
  "after": "ℓ² 上无非平凡闭不变子空间的有界算子",
  "featured": true,
  "sources": [
    {
      "title": "Anthropic：论文、发现归属、Lean 与偏差清单",
      "url": "https://github.com/anthropics/formal-math/tree/main/isp-hilbert-spaces",
      "type": "原始发布 · 2026-12-02"
    },
    {
      "title": "Claude：A counterexample to the invariant subspace problem on ℓ²",
      "url": "https://github.com/anthropics/formal-math/blob/main/isp-hilbert-spaces/paper.pdf",
      "type": "原始论文 · 含 AI usage statement"
    },
    {
      "title": "Terence Tao：Reading the negative answer to the invariant subspace problem",
      "url": "https://www.youtube.com/watch?v=uMrZxpr8gWE",
      "type": "本人频道读稿 · 发布于 2026-12-06"
    }
  ]
},
{
  "id": "math-2026-openai-exotic-four-spheres",
  "domain": "math",
  "date": "2026-12-04",
  "title": "OpenAI 发布 exotic 四维球面手稿，声称否定四维光滑庞加莱猜想",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "未具名的内部 OpenAI 研究模型",
  "summary": "第 381 族六篇手稿提出 Khovanov 同调与非阿贝尔单极子两条路线，构造与标准四维球面同胚但不微分同胚的光滑流形，并讨论光滑纽结、Yamabe 不变量与连通和。官方同时公开否定四维光滑庞加莱猜想的 Lean 材料。",
  "impact": "四维的光滑结构问题与 Perelman 解决的三维庞加莱猜想不同。Lean 范围说明明确：形式化采用不同于配套论文的论证，直接排除微分同胚，没有计算 Yamabe 不变量；不能将六篇全部结论称为已机检。本站未编译、未取得独立专家全面审阅，按待审阅收录。日期为官方 12 月 4 日版本，仓库公开合并在 12 月 5 日；六篇按一个结果家族记档。",
  "before": "四维拓扑球面是否必有标准光滑结构",
  "after": "exotic S⁴ 构造声明 / 六篇手稿 + 所选 Lean",
  "featured": true,
  "sources": [
    {
      "title": "OpenAI 发布历史：2026-12-04 第 381 族",
      "url": "https://github.com/openai/math/blob/main/history.md",
      "type": "官方目录与版本日期"
    },
    {
      "title": "Lean 范围：否定四维光滑庞加莱，未计算 Yamabe 不变量",
      "url": "https://github.com/openai/math/blob/main/lean/docs/381.md",
      "type": "形式化范围说明 · 本站未编译"
    },
    {
      "title": "Exotic four-spheres detected by Khovanov homology",
      "url": "https://github.com/openai/math/tree/main/preprints/Exotic-four-spheres-detected-by-Khovanov-homology-December-4-2026",
      "type": "主手稿与原始源码"
    }
  ]
},
{
  "id": "math-2026-alpoge-claude-exotic-four-sphere",
  "domain": "math",
  "date": "2026-12-07",
  "title": "拓扑学家公开 Alpöge／Claude 的另一条 exotic 四维球面路线",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Levent Alpöge / Ciprian Manolescu 等拓扑学家 / Anthropic",
  "model": "内部 Claude 研究模型",
  "summary": "Manolescu 的仓库公开 Alpöge 在 Anthropic 使用内部 Claude 产出的 Lean 代码，以及 Claude 辅助生成的概览和长篇解释稿，目标同为四维光滑庞加莱猜想的反例。发布者说明其构造与 OpenAI 单极子路线不同，采用的规范群亦不同。",
  "impact": "这是同一开放问题的另一条公开研究路线，不据此统计为两次不同猜想的解决。发布这些材料的拓扑学家明确尚不声称理解配套文档，不能把代为发布当成专家背书。本站核对 README 与仓库公开时间，没有重建 Lean 或审计解释稿，保持待审阅。日期采用仓库 12 月 7 日 UTC 创建和公开时间，区别于传述的内部发现时间。",
  "before": "OpenAI 已公开的两条四维球面构造声明",
  "after": "另一构造的 Lean 与 Claude 解释稿公开",
  "featured": true,
  "sources": [
    {
      "title": "Manolescu：ExoticFourSphere 来源、分工与理解状态",
      "url": "https://github.com/manolesc/ExoticFourSphere",
      "type": "拓扑学家原始发布 · 2026-12-07"
    }
  ]
},
{
  "id": "math-2026-cogentic-cohen-lenstra-five-torsion",
  "domain": "math",
  "date": "2026-12-03",
  "title": "Cogentic／Gemini 4 声称证明虚二次域类群 5-torsion 平均值为 2",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / Cogentic / Carlo Pagano（Concordia）",
  "model": "内部 Gemini 4 / Cogentic / Aletheia 2",
  "summary": "Google DeepMind 公开证明手稿，声称虚二次域类群中 5-torsion 子群的平均大小等于 2，符合 Cohen–Lenstra 启发式的一项预测。作者说明初始突破和后续推进由 Cogentic 完成，Pagano 引导系统，并借助 Aletheia 2 推广概念。",
  "impact": "这是 5-torsion 的一阶平均结果，不等于完整证明 Cohen–Lenstra 所有群、所有矩与分布预测。官方称主定理的 Lean 已产生且只依赖标准公理，但 README 仍写代码稍后公开；本站未取得可重建形式化，保持待审阅。日期采用 superhuman 仓库 12 月 3 日实际公开提交；Google Research 汇总目录将该批列在 12 月 2 日。",
  "before": "Cohen–Lenstra 对虚二次域 5-torsion 的平均预测",
  "after": "平均大小 = 2 的公开证明声明 / Lean 待发布",
  "featured": true,
  "sources": [
    {
      "title": "官方说明：两项主张、人机分工与 Lean 发布状态",
      "url": "https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra",
      "type": "原始研究材料 · 2026-12-03 公开"
    },
    {
      "title": "The average 5-torsion in class groups of imaginary quadratic fields",
      "url": "https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/average_5_torsion.pdf",
      "type": "原始证明手稿 · 待独立审阅"
    }
  ]
},
{
  "id": "math-2026-cogentic-three-torsion-second-moment",
  "domain": "math",
  "date": "2026-12-03",
  "title": "Cogentic 声称二次域类群 3-torsion 的二阶矩有界",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / Cogentic / Carlo Pagano",
  "model": "内部 Gemini 4 / Cogentic / Aletheia 2",
  "summary": "与 5-torsion 手稿同批公开的另一篇论文声称：二次域类群 3-torsion 大小的二阶矩有界，进而推出正比例的实二次域与虚二次域，其类数能被 3 整除。两篇研究使用同一人类引导的 Cogentic 工作流程。",
  "impact": "二阶矩有界与得到精确矩值、完整类群分布不同，也不是 5-torsion 平均定理的重复记录。官方报告已有主定理形式化，但代码尚待公开；本站核对主张与分工，没有独立检查全文证明，按待审阅收录。采用 12 月 3 日仓库公开提交日，并在本轮文档保留汇总目录 12 月 2 日的不同日期口径。",
  "before": "二次域 3-torsion 的高阶统计控制",
  "after": "二阶矩有界 / 正比例类数被 3 整除的声明",
  "featured": false,
  "sources": [
    {
      "title": "官方研究说明：二阶矩与正比例推论",
      "url": "https://github.com/google-deepmind/superhuman/tree/main/cohen_lenstra",
      "type": "原始研究发布 · Lean 待公开"
    },
    {
      "title": "The second moment of the 3-torsion in class groups of quadratic fields is bounded",
      "url": "https://github.com/google-deepmind/superhuman/blob/main/cohen_lenstra/second_moment_3_torsion.pdf",
      "type": "原始证明手稿"
    }
  ]
},
{
  "id": "math-2026-anonymous-resolution-singularities",
  "domain": "math",
  "date": "2026-12-06",
  "title": "Bhatt、Kollár 公开匿名奇点消解 Lean；镜像补入独立命题对照",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "匿名提供者 / Bhargav Bhatt / János Kollár / Chris Birkbeck",
  "model": "解释稿由未具名 LLM 生成；证明的模型归属未披露",
  "summary": "Bhatt 与 Kollár 发布匿名提供的约 450 万行 Lean，主张正特征与混合特征下的奇点消解及半稳定约化，报告已在其电脑上编译。Birkbeck 镜像进一步给出正特征完美域情形到 Formal Conjectures 命题的桥接，报告编译后仅用三项标准公理。",
  "impact": "镜像的命题桥接比单纯编译更进一步，但其范围不能自动扩大为所有配套文档与所有混合特征结论均已独立验证。原发布者不主张作出数学贡献，也不保证 LLM 解释稿准确。公开信息未指明证明是何人或何模型生成，不能归给 Claude 或 Gemini。本站未重建或审计全部定义，仍待审阅；日期采用 IAS 首发，附带 12 月 8 日更新。",
  "before": "高维正特征与混合特征的奇点消解难题",
  "after": "匿名 Lean 发布 / 编译报告 + 所选命题桥接",
  "featured": true,
  "sources": [
    {
      "title": "Bhatt、Kollár：Resolutions 原始发布与更新",
      "url": "https://www.math.ias.edu/~bhatt/resolutions/index.html",
      "type": "2026-12-06 首发 · 12-08 更新"
    },
    {
      "title": "Birkbeck 源码镜像、形式命题桥接与公理检查说明",
      "url": "https://github.com/CBirkbeck/resolutionOfSingularities",
      "type": "公开源码及检查报告 · 本站未重建"
    }
  ]
},
{
  "id": "math-2026-hadwiger-three-dimensional-covering",
  "domain": "math",
  "date": "2026-11-24",
  "title": "Gemini 4 辅助三维 Hadwiger 覆盖证明：一般凸体上界由 14 降至 8",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Dror Aiger / Sariel Har-Peled / Goran Žužić",
  "model": "Gemini 4 Carbon / Google 实验性研究系统",
  "summary": "预印本证明：任意三维凸体可用八个更小的正位似副本覆盖，达到 Hadwiger 覆盖猜想在三维所要求的界。作者披露 Gemini 4 Carbon 系统在少量人类引导下发现证明并生成 Lean，人类核查数学并整理文章；11 月 27 日 v3 提供形式化附件。",
  "impact": "结论限三维，不解决一般维数的 2^d 覆盖猜想；这里是凸几何覆盖问题，与站内图着色 Hadwiger 反例是不同问题。正位似允许缩放与平移，应避免写成任意旋转或全等覆盖。本次核对原论文的定理、AI 披露与附件入口，未重建 Lean。属于此前更新漏项，日期保留 11 月 24 日首投，不伪装为 12 月新发现。",
  "before": "一般三维凸体已知覆盖上界 14",
  "after": "8 个更小的正位似副本 / 论文与 Lean 附件",
  "featured": true,
  "sources": [
    {
      "title": "Hadwiger's Covering Conjecture in Three Dimensions：版本历史与 Lean 附件",
      "url": "https://arxiv.org/abs/2611.32334",
      "type": "11-24 首投 · 11-27 v3"
    },
    {
      "title": "原文定理、旧上界与 AI Disclosure",
      "url": "https://arxiv.org/html/2611.32334v3",
      "type": "作者论文 · 未独立编译形式化"
    }
  ]
},
{
  "id": "algorithms-2026-claude-lattice-research-papers",
  "domain": "algorithms",
  "date": "2026-11-30",
  "title": "Anthropic 公开四篇格算法与格密码手稿及 Lean 形式化",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Anthropic",
  "model": "内部 Claude 研究模型；形式化由 AI 模型完成",
  "summary": "四篇论文研究整数格与模格的渐近量子算法、近似 search-SVP 到 SIS／SIVP／LWE／GapSVP 的归约、低噪声下的 SIVP–LWE 量子关系，以及从近线性近似 GapSVP 假设构造公钥加密。仓库列出 132 个主要声明和 190 个进一步声明的形式化对应。",
  "impact": "量子准多项式结论具有固定模秩、足够大维数、模数及输入分布条件；不是一般格问题的统一快速解法，也不意味着当前 ML-KEM／ML-DSA 参数可被实用攻击。Lean 按所定义量子 word-RAM 的步数计时，与纸面位操作、门数界有对数因子等差别；偏差文档另列未覆盖的启发式及条件命题。本站未重建，按一个论文集合记录，公开日为 11 月 30 日。",
  "before": "格问题最坏情形归约与量子算法的已知边界",
  "after": "四篇新手稿 + 主要声明的 Lean 对照",
  "featured": true,
  "sources": [
    {
      "title": "Anthropic：四篇论文、参数范围、形式化与检查说明",
      "url": "https://github.com/anthropics/formal-math/tree/main/lattices",
      "type": "原始发布 · 2026-11-30"
    },
    {
      "title": "Lean 与论文的计算模型、假设及覆盖差别",
      "url": "https://github.com/anthropics/formal-math/blob/main/lattices/docs/departures.md",
      "type": "作者偏差清单 · 本站未编译"
    }
  ]
},
{
  "id": "physics-2026-generative-monte-carlo-transport",
  "domain": "physics",
  "date": "2026-12-04",
  "title": "生成式 Monte Carlo 用流匹配跳过散射轨迹，加速厚介质粒子输运",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Joseph A. Farmer / Aidan Murray / Johannes Krotz / Ryan G. McClarren（Notre Dame）",
  "model": "条件流匹配生成模型（Generative Monte Carlo）",
  "summary": "PNAS 论文将线性 Boltzmann 粒子输运中的单元穿越变为条件生成任务，直接采样出口位置、方向与路径长。作者在时变非结构异质介质和三维 Kobayashi 屏蔽基准上报告保留统计精度，并在光学厚介质区间获得数量级加速。",
  "impact": "常数成本针对已训练模型的一次单元穿越，随光学厚度增长的成本得到缓解，不是整个任意输运问题都能 O(1) 求解。模型训练、误差和适用介质范围仍需计入；这是数值模拟方法进展，并非新物理定律的实验确认。本站依据论文摘要与正式文献信息收录，未独立复跑；日期采用数据库列的 12 月 4 日文章日期，期刊期次日期为 12 月 8 日。",
  "before": "逐次模拟散射；厚介质下单元穿越计算昂贵",
  "after": "生成式出口采样 / 所测厚介质数量级加速",
  "featured": false,
  "sources": [
    {
      "title": "Generative Monte Carlo sampling for constant-cost particle transport",
      "url": "https://doi.org/10.1073/pnas.2536588123",
      "type": "PNAS 原始论文 · 2026-12"
    },
    {
      "title": "PubMed：作者、摘要与文章／期次日期",
      "url": "https://pubmed.ncbi.nlm.nih.gov/43138002/",
      "type": "原始文献索引 · 本站未复跑"
    }
  ]
},
{
  "id": "biology-2026-postprot-protein-post-training",
  "domain": "biology",
  "date": "2026-12-04",
  "title": "PostProt 将蛋白扩散生成由 500 步降至 20 步，并减少重复序列",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Jake Silberg / Anshul Kundaje / James Zou（Stanford）",
  "model": "PostProt / DPLM；另测试 ESM3 与 DISCO",
  "summary": "预印本以自纠正微调与强化学习后训练 DPLM，在保留预测折叠质量的同时，将生成步数从 500 降到 20，报告 25 倍的步数效率并减少重复退化。相同流程也改善 ESM3 的纯序列生成；替换 DISCO 的 DPLM 检查点可减少特定氨基酸的过量生成。",
  "impact": "25 倍对应论文设置下的生成步数比较，不可直接推成全部硬件、训练或实验流程都快 25 倍。折叠与质量结果依赖计算预测，未提供足以把本项写成湿实验功能验证或临床突破的证据。作者公开代码，本站未复跑。日期为 arXiv 12 月 4 日首投，12 月 7 日列表公告不另算一项。",
  "before": "DPLM 500 步生成与重复序列退化",
  "after": "20 步 / 预测折叠质量保持与重复减少",
  "featured": false,
  "sources": [
    {
      "title": "Making Generative Protein Language Models Faster and Less Repetitive with Post-Training",
      "url": "https://arxiv.org/abs/2612.06694",
      "type": "作者预印本 · 2026-12-04"
    },
    {
      "title": "原文：20／500 步、评估指标与适用范围",
      "url": "https://arxiv.org/html/2612.06694v1",
      "type": "计算评估 · 非湿实验验证"
    },
    {
      "title": "PostProt 作者代码",
      "url": "https://github.com/jsilbergDS/PostProt",
      "type": "公开实现 · 本站未复跑"
    }
  ]
},
{
  "id": "algorithms-2026-critnos-output-linear-primes",
  "domain": "algorithms",
  "date": "2026-11-28",
  "title": "critnos 整理 GPT 辅助的 O(k) 素数枚举方案，复杂度待核验",
  "status": "review",
  "evidenceLevel": "community",
  "actor": "critnos（洛谷社区）",
  "model": "GPT（原文未披露具体版本）",
  "summary": "作者基于 Harvey 的素数枚举路线，提出用 O(n/log n) 时间列出 [1,n] 中所有素数，并通过倍增调度转为 O(k) 时间输出前 k 个素数。文章明确提及参考 GPT 的结果；确定性版本将更快的任意域多项式乘法作为黑盒。",
  "impact": "按文中的位打包和查表操作，应在字长 Θ(log n) 的 word-RAM 中解读复杂度；前 k 个素数的逐位输出本身需要 Ω(k log k) 时间。原文还主张预计算后 O(1) 最坏延迟输出下一素数，这比总时间界更强，需另核对调度。尚未提供可追溯的 GPT 会话、完整独立审阅或实现，本条保留为待审阅，不能直接认定筛素数的理论最优界已获确认。归算法界；社区出处不等于赛事成绩，不在竞赛栏重复计数。",
  "before": "线性筛的 O(n) 字操作 / Harvey 的快速素数枚举路线",
  "after": "O(n/log n) 字操作 / 前 k 个 O(k)（社区声明）",
  "featured": true,
  "sources": [
    {
      "title": "critnos：O(k) 时间复杂度输出前 k 个素数",
      "url": "https://www.luogu.com.cn/article/wx9ugfn1",
      "type": "社区原文 · 2026-11-28"
    },
    {
      "title": "Harvey：Faster enumeration of primes",
      "url": "https://arxiv.org/abs/2606.22851",
      "type": "既有方法 · 区分图灵机与 RAM"
    },
    {
      "title": "Harvey 正文：计算模型、输出格式与下界",
      "url": "https://arxiv.org/html/2606.22851v1",
      "type": "背景依据 · 非对新方案的独立验证"
    }
  ]
},
{
  "id": "math-2026-kitaoka-universal-ternary",
  "domain": "math",
  "date": "2026-11-27",
  "title": "Claude 与 GPT 辅助的 Kitaoka 猜想分类证明公开",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Vítězslav Kala / Scott Duke Kominers / Martí Oller / Pavlo Yatsyna",
  "model": "Claude（版本未披露）/ GPT-6.2 Astra / Mira Dot",
  "summary": "预印本声称：存在普适经典三元二次型的全实数域恰为 Q(√2)、Q(√3) 与 Q(√5)，将 Kitaoka 的有限性问题加强为明确分类。作者披露 Claude 在人类未发表思路基础上协助初始证明及草稿，GPT-6.2 Astra 探索改进，Mira Dot 协助行列式论证。",
  "impact": "主定理针对经典三元二次型；不能直接推广到非经典形式或任意非自由三元格。后者只在论文另列条件下处理。AI 分工来自作者披露，并非无人指导的自主发现。本次核对首版与定理范围，未独立验证证明，未取得完整形式化；按预印本待审阅收录。日期采用 arXiv 11 月 27 日首投，区别于 30 日列表公告。",
  "before": "Kitaoka：仅有限多个全实数域允许此类普适形式",
  "after": "精确分类为三个实二次数域（预印本声明）",
  "featured": true,
  "sources": [
    {
      "title": "原始论文及首投历史：arXiv:2611.37744",
      "url": "https://arxiv.org/abs/2611.37744",
      "type": "作者预印本 · 2026-11-27"
    },
    {
      "title": "主定理 1.2、格的限制与生成式 AI 披露",
      "url": "https://arxiv.org/html/2611.37744v1",
      "type": "论文原文 · 本站未独立验算"
    }
  ]
},
{
  "id": "math-2026-su-p-equals-w-reductive",
  "domain": "math",
  "date": "2026-11-29",
  "title": "Tao Su 发布 AI 辅助的一般约化群 P=W 证明预印本",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Tao Su / 北京雁栖湖应用数学研究院（BIMSA）",
  "model": "AI 工具（作者未披露厂商与版本）",
  "summary": "对连通复约化群及带非空穿孔集的紧 Riemann 曲面，论文在指定局部单值共轭类闭包、半单部分满足内蕴一般性条件时，声称 Hitchin 映射的 perverse 滤过与特征簇的 weight 滤过在指标加倍后对应。一般情形使用有理交叉上同调。",
  "impact": "有理光滑等附加情形才得到普通有理上同调版本；不能省略穿孔与单值条件，也不指计算复杂性中的 P。作者明确人类提供主要思路、指导工作并独立检查和大幅修订，AI 用于可行性检查及技术论证发展；不能写成模型自主证明。未取得独立审阅或完整形式化，保持待审阅。日期采用 arXiv 11 月 29 日首投，12 月 1 日为列表公告。",
  "before": "GL_n 等已知情形 / 更一般约化群与局部条件",
  "after": "指定一般性条件下的 P=W（预印本声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文与首投历史：arXiv:2611.39492",
      "url": "https://arxiv.org/abs/2611.39492",
      "type": "作者预印本 · 2026-11-29"
    },
    {
      "title": "论文主结果及 Acknowledgments & AI disclosure",
      "url": "https://arxiv.org/html/2611.39492v1",
      "type": "适用条件与人类／AI 分工"
    }
  ]
},
{
  "id": "biology-2026-cellgemma-car-t-sensitization",
  "domain": "biology",
  "date": "2026-12-01",
  "title": "CellGemma 预测细胞药物响应，实验使耐受肿瘤细胞对 CAR T 敏感",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / 学术合作实验室",
  "model": "CellGemma（基于 Gemma 4 E4B）",
  "summary": "团队发布细胞扰动响应模型，报告通过近 2 万个基因和 1.5 万种药物的虚拟筛选，寻找提高 GPNMB 抗原表达的候选。实验中，部分候选药使低表达或不表达 GPNMB 的甲状腺癌细胞提高抗原表达；药物预处理后，人类 GPNMB CAR T 细胞在共培养中清除了肿瘤细胞。",
  "impact": "这是作者及合作实验室报告的细胞实验概念验证，尚不能推出动物或人体疗效。生成式模型预测治疗特异的基因表达变化；官方所述 32 项基准与实验结果分开理解。本次可读取官方研究说明，所链技术报告 PDF 未成功取得，未独立复做实验；按实质推进／机构发布收录。",
  "before": "细胞响应预测与虚拟候选筛选",
  "after": "虚拟筛选引导 CAR T 增敏的细胞实验",
  "featured": true,
  "sources": [
    {
      "title": "CellGemma：模型与 CAR T 共培养实验",
      "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/",
      "type": "官方研究发布 · 2026-12-01"
    },
    {
      "title": "Predicting Transcriptional Responses to Diverse Perturbations with CellGemma",
      "url": "https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf",
      "type": "官方链接的技术报告 · 本站未取得全文"
    }
  ]
},
{
  "id": "physics-2026-chandrasekaran-null-cone-gravity",
  "domain": "physics",
  "date": "2026-11-25",
  "title": "Chandrasekaran 与 GPT-6 Astra 协作提出光锥上的量子引力方案",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Venkatesa Chandrasekaran（Stanford）",
  "model": "GPT-6 Astra",
  "summary": "新预印本提出四维 Lorentz 时空中真空广义相对论的背景无关量子化：在相交光锥上求解约束，构造可观测量代数、Hilbert 空间与路径积分。论文报告有限的引力子对振幅、有界因果菱形的有限维状态空间，并导出黑洞面积熵及一圈半经典 Einstein 方程。",
  "impact": "致谢明确说，若干计算和证明由作者与 GPT-6 Astra 数月往返协作得到，总用量约 4 亿 tokens；未逐项披露 AI 贡献。四维部分限于真空引力，恢复已知结果属于论文内部一致性检查。尚无可据以标为已核验的独立复核材料或完整形式化，不宜写成量子引力已获公认解决。不同起始态表示是否等价留待研究。日期采用 arXiv 11 月 25 日（UTC）首投，北京时间为 26 日；截图稿面日期为 23 日。",
  "before": "四维非微扰量子引力与有限区域状态计数",
  "after": "光锥代数量子化方案 / 新预印本待审阅",
  "featured": true,
  "sources": [
    { "title": "原始预印本与提交历史：arXiv:2611.34924", "url": "https://arxiv.org/abs/2611.34924", "type": "作者发布 · 2026-11-25 UTC" },
    { "title": "论文全文：构造、适用范围与 Astra 协作致谢", "url": "https://arxiv.org/html/2611.34924v1", "type": "正文、脚注 20 与致谢" }
  ]
},
{
  "id": "algorithms-2026-cogentic-integer-factorization",
  "domain": "algorithms",
  "date": "2026-11-25",
  "title": "Cogentic 声称无条件整数分解达到 L_N[1/3, 105] 期望时间",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "手稿给出经典多带图灵机上的零错误 Las Vegas 算法，声称对任意二进制整数 N ≥ 2，在最坏输入的期望时间 L_N[1/3, 105] 内输出完整素因数分解，工作空间 L_N[1/3, 40]，不依赖未证数论假设。",
  "impact": "L_N[α,c] 表示 exp((c+o(1))(ln N)^α(ln ln N)^(1−α)) 量级；按输入位长仍是次指数，不能写成多项式分解或实际破解 RSA。README 称由 Cogentic 在初始提示后无人干预地产出，并称已完成 Lean，但证明文件待后续发布；本站未取得可重建的形式化，按作者声明收录。",
  "before": "严格保证与数域筛启发式复杂度存在差距",
  "after": "无条件 L_N[1/3, 105] / 声明待审阅",
  "featured": true,
  "sources": [
    { "title": "作者说明、复杂度与 Lean 待发布状态", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "Unconditional Integer Factorization 原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/integer_factorization/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "algorithms-2026-cogentic-deterministic-factoring",
  "domain": "algorithms",
  "date": "2026-11-25",
  "title": "Cogentic 提出确定性次指数分解与二次非剩余构造",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "手稿声称，对任意合数 N ≥ 4，可无条件、确定性地在 O(exp(3(ln N)^(3/4))) 位操作内找到非平凡因子；另给出在 exp(O(√ln p · ln ln p)) 时间内寻找奇素数 p 模二次非剩余的算法。",
  "impact": "这是与随机 L_N[1/3] 手稿不同的确定性保证，不能混用两篇的时间界；主定理直接输出一个非平凡因子，完整分解可递归处理。它仍非输入位长的多项式算法，也未展示实用密码攻击。作者称初始提示后由 Cogentic 产出，完整 Lean 尚待发布，本站未独立复核证明。",
  "before": "不依赖 GRH 的确定性一般整数分解",
  "after": "O(exp(3(ln N)^(3/4))) 因子搜索声明",
  "featured": false,
  "sources": [
    { "title": "作者说明：因子搜索、阶分裂与非剩余的不同界", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/deterministic_factoring_l34/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "确定性分解与二次非剩余原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/deterministic_factoring_l34/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "algorithms-2026-cogentic-discrete-logarithm",
  "domain": "algorithms",
  "date": "2026-11-25",
  "title": "Cogentic 声称固定特征有限域离散对数达到次准多项式时间",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "手稿给出有限域 F_(p^n) 乘法群中的无条件零错误 Las Vegas 算法。对每个固定素数 p、n 趋于无穷，最坏期望位复杂度为 exp(((2+o(1))/ln ln ln n)(ln n)^2)，即 (pn)^(o(log n))；也能给出目标不在生成子群中的证书。",
  "impact": "固定或足够小的特征是关键范围，不能推广为任意大素数域或椭圆曲线离散对数的同等改进；次准多项式也不等于多项式时间。README 披露初始提示后的自主生成流程，并称 Lean 已完成但待发布，本站未独立编译或验证。",
  "before": "小特征有限域离散对数的准多项式尺度",
  "after": "固定 p 的 (pn)^(o(log n)) 声明",
  "featured": false,
  "sources": [
    { "title": "作者说明：固定特征及 p 随 n 变化的条件", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/discrete_logarithm/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "固定特征离散对数原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/discrete_logarithm/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "algorithms-2026-cogentic-one-fifth-nash",
  "domain": "algorithms",
  "date": "2026-11-25",
  "title": "Cogentic 提出多项式时间的 1/5 近似 Nash 均衡算法",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "手稿提出确定性 MaximinKiteNE 算法：对收益在 [0,1] 内的有理双矩阵博弈，按总二进制编码长度 L 的多项式时间输出有理混合策略，使任一玩家单方面改变策略的最大收益增量不超过 1/5。",
  "impact": "“Exact”指准确达到 1/5 的加性误差界，不是精确 Nash 均衡；也不是误差任意趋零的 PTAS。作者对比既有 1/3+δ 和近期约 0.30954+δ 的界。初始提示后由 Cogentic 产出及 Lean 已完成均属作者报告，形式化文件待公开，本站未独立审查算法证明。",
  "before": "作者所列近期约 0.30954+δ 加性误差",
  "after": "准确达到 0.2 的加性误差 / 待审阅",
  "featured": true,
  "sources": [
    { "title": "作者说明：收益归一化、位复杂度与误差界", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/bimatrix_nash_equilibrium/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "1/5 近似 Nash 均衡原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/bimatrix_nash_equilibrium/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "algorithms-2026-cogentic-logrank-barrier",
  "domain": "algorithms",
  "date": "2026-11-25",
  "title": "Cogentic 声称突破 log-rank 猜想的平方根指数障碍",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "对实数秩为 r 的布尔矩阵，手稿声称确定性双人通信复杂度 Dcc(M) ≤ C′r^(1/2−ε)，其中 ε=5×10^−6、C′=750×2^38，改进 Lovett 的 O(√r log r) 界；并给出相应单色矩形密度保证。",
  "impact": "这是将 r 的幂指数降到严格小于 1/2 的进展声明，仍远于 log-rank 猜想要求的 poly(log r)，不能写成猜想已解决。常数很大，不代表实际通信协议普遍可用。作者称由 Cogentic 自主产出，Lean 待后续公开；本站未独立核验。",
  "before": "O(√r log r) 通信复杂度上界",
  "after": "O(r^(1/2−0.000005)) 声明",
  "featured": true,
  "sources": [
    { "title": "作者说明：指数、常数与形式化发布状态", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/logrank_conjecture/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "Breaking the Square-Root Barrier 原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/logrank_conjecture/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "math-2026-cogentic-linear-edge-reconstruction",
  "domain": "math",
  "date": "2026-11-25",
  "title": "Cogentic 声称将一般简单图的边重构保证推进至线性边数",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Google Research / Google DeepMind",
  "model": "Cogentic / Gemini 4",
  "summary": "手稿声称，任意 n ≥ 4 个顶点、m ≥ 1000n 条边的有限简单无向图，都由其所有删去一条边所得无标号子图的多重集唯一确定（至同构）；推论覆盖最小度至少 2000 的简单图。",
  "impact": "相对于作者列出的 m > n log₂n 通用密度条件，新的保证在足够大的 n 下将阈值降到线性。它只覆盖指定密度，不能称为完全解决 Harary 边重构猜想，也不等于顶点重构猜想。README 称初始提示后由 Cogentic 产出，完整 Lean 待公开，本站未独立验证。",
  "before": "通用密度条件 m > n log₂n",
  "after": "m ≥ 1000n 的边重构声明",
  "featured": false,
  "sources": [
    { "title": "作者说明：线性密度与最小度范围", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/edge_reconstruction/README.md", "type": "原始研究说明 · 2026-11-25" },
    { "title": "线性密度边重构原始手稿", "url": "https://github.com/google-research/google-research/blob/master/cogentic_research_papers/edge_reconstruction/paper.pdf", "type": "公开证明手稿" }
  ]
},
{
  "id": "math-2026-riemann-shorter-proof-verified",
  "domain": "math",
  "date": "2026-11-25",
  "title": "RH／Dirichlet GRH 证明缩至约 7.6 万行，MIT 完成两版机检",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "lsernau / Anthropic / Andrew Sutherland（MIT）",
  "model": "Claude（仓库未披露具体版本）",
  "summary": "基于 Alpöge／Claude 原证明，团队发布约 30 万行的可读版和约 7.6 万行的紧凑版，保留相同的 RH 与 Dirichlet L 函数五个命题。Sutherland 的 11 月 26 日核验页报告两版通过编译、命题比较、公理检查与多个内核验证。",
  "impact": "这是原证明的缩简与验证进展，不是另一项独立 RH 证明，也未扩大为所有 L 函数的 GRH。核验针对仓库 commit 72fead10；紧凑版在两台机器完成 paranoid 全链检查，可读版全链在较大机器通过，较小机器因 lean4lean 内存需求中止该次检查。仓库仍称无人通读、没有配套论文；本站引用外部核验，未本地重建。 另有 Baiying Liu 的书面证明：11 月 27 日首版讨论 RH，12 月 1 日 v2 扩展至 Dirichlet GRH，依照 Sernau 缩简结构、仅引用已有数学文献。该解释预印本尚待独立审阅；既有 Lean 的机检状态不自动验证新书面论证，不重复计为独立猜想解决。",
  "before": "原始约 1700 万行 Lean 证明",
  "after": "约 7.6 万行紧凑版 / 两版通过外部机检",
  "featured": true,
  "sources": [
    {
      "title": "作者仓库：两种版本、来源与阅读状态",
      "url": "https://github.com/lsernau/grh-lean",
      "type": "原始缩简证明 · 2026-11-25"
    },
    {
      "title": "MIT：两版完整核验记录及机器差异",
      "url": "https://math.mit.edu/~drew/shortgrh/",
      "type": "外部机检 · 更新于 2026-11-26"
    },
    {
      "title": "Baiying Liu：RH／Dirichlet GRH 书面证明及修订历史",
      "url": "https://arxiv.org/abs/2611.38136",
      "type": "解释预印本 · 11-27 首投，12-01 v2"
    }
  ]
},
{
  "id": "biology-2026-openai-gpt6-protein-binders",
  "domain": "biology",
  "date": "2026-11-24",
  "title": "GPT-6.2 设计蛋白骨架，Onava 实验在五个靶点检出结合",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "OpenAI Life Science Team / Onava",
  "model": "预发布 GPT-6.2 / GPT-6 系列内部研究模型",
  "summary": "OpenAI 报告通用模型用推理与代码生成蛋白结构和序列。Onava 对基于 GPT-6.2 骨架的 322 个 minibinder 进行实验，35 个显示目标结合（10.9%），覆盖全部五个靶点。实验流程使用 SolubleMPNN 提供序列，并用专用模型筛选候选。",
  "impact": "进展是通用模型生成的骨架进入湿实验并得到结合信号，不是完全摆脱专用模型的端到端设计。序列重设计实验与新骨架实验分开统计；内部模型的计算评测也不能当作 GPT-6.2 的实验命中率。结合不等于功能、疗效或安全性已验证，全文结构预测仍明显落后于专用模型。日期采用官方 11 月 24 日发布；本站未复做实验。",
  "before": "通用语言模型的计算设计能力",
  "after": "35/322 实验结合 / 五个靶点均有命中",
  "featured": true,
  "sources": [
    { "title": "官方研究说明：实验分工、命中率与局限", "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities/", "type": "机构及合作实验室报告 · 2026-11-24" },
    { "title": "GPT-6 as a Universal Foundation Model for Protein Biology", "url": "https://cdn.openai.com/pdf/gpt-6-a-universal-foundation-model-for-protein-biology.pdf", "type": "原始研究预印本" }
  ]
},
{
  "id": "algorithms-2026-gemini-verified-quantum-programs",
  "domain": "algorithms",
  "date": "2026-11-06",
  "title": "Gemini 4 与 Lean 优化量子程序，降低聚变及分子模拟资源需求",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / Google Quantum AI",
  "model": "Gemini 4 智能体团队",
  "summary": "团队在 Lean 量子程序库中搜索并验证算法的正确性与成本，报告聚变模拟资源成本降低约 11.8 倍、光化学约 8 倍、P450 药物代谢模拟约 2.5 倍；另改进特定并行搜索与量子算术实现，并公开规格、证明和程序库。",
  "impact": "这些是对指定基线的量子电路资源估算，尚非量子硬件上的聚变或药物实验；特定 Grover 实现的改进也不改变一般无结构搜索的渐近下界。归算法研究，避免与物理应用重复计数。日期采用 arXiv 11 月 6 日首投，16 日修订、23 日官方介绍；本站核对公开材料与源码入口，未独立重建 Lean。",
  "before": "指定量子科学模拟电路的既有资源估算",
  "after": "约 11.8× / 8× / 2.5× 资源改善",
  "featured": false,
  "sources": [
    { "title": "原始论文与版本：Discovering formally verified quantum programs with AI", "url": "https://arxiv.org/abs/2611.09822", "type": "首投 2026-11-06 · v3 11-16" },
    { "title": "官方说明：成本口径与科学应用", "url": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/", "type": "研究介绍 · 2026-11-23" },
    { "title": "Formal Quantum Computation：Lean 库、规格与证明", "url": "https://github.com/google-deepmind/formal-quantum-computation", "type": "公开研究代码" }
  ]
},
{
  "id": "algorithms-2026-openai-matrix-exact-exponent",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 发布任意域矩阵乘法指数 ω = 9/4 的证明与 Lean",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "继十月的 9/4 上界后，本篇给出匹配下界，确定每个域上的方阵乘法算术指数 ω = 9/4。论文还给出各 n ≥ 2 的有限规模界：至少需要 ⌈n^(9/4)/2⌉ 个非标量乘法或除法门。",
  "impact": "官方 Lean 范围覆盖无除法、要求形式多项式恒等式的模型中的精确指数，并列出允许除法时指数不变、对偶指数 α = 1/2 及矩形指数公式；逐个 n 的上述门数下界尚未形式化。ω 是渐近指数的下确界，上界为每个 ε > 0 的 O(n^(9/4+ε))，不能写成已经取得 Θ(n^(9/4)) 算法或实际运行时间。本站核对源码入口与范围，未独立编译 Lean。",
  "before": "十月：复数域 ω ≤ 9/4",
  "after": "任意域 ω = 9/4 / 匹配下界",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：The matrix multiplication exponent is nine fourths",
      "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    },
    {
      "title": "Lean 证明源码入口",
      "url": "https://github.com/openai/math/blob/main/lean/OAI/LinearAlgebra/SpectralBooks/ExactExponent.lean",
      "type": "公开形式化源码"
    }
  ]
},
{
  "id": "algorithms-2026-openai-strongly-polynomial-lp",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 发布强多项式线性规划算法，回答 Smale 第九问题",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "论文给出确定性强多项式线性规划算法：任意实系数输入的运算步数仅多项式依赖变量数与约束数；有理输入时，中间数的位长多项式依赖输入总位长。以此回答 Smale 第九问题，并报告凸二次规划与均值收益博弈应用。",
  "impact": "Lean 覆盖至少一个变量和约束的有理线性规划，在固定有理 RAM 程序上给出可行性、最优化、步数及位长界，并输出可行点、不可行证书、等值原始／对偶最优解或改进射线。形式化范围未扩展为任意实系数及全部伴随应用。强多项式指算术步数不依赖系数位长，实际位运算仍须读取和处理输入。与多项式 Hirsch 猜想反例不矛盾，算法不必逐边走遍多面体。本站未独立编译 Lean。",
  "before": "一般线性规划已有依赖输入位长的多项式算法",
  "after": "强多项式 LP / 有理数据核心附 Lean",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：Strongly polynomial linear programming",
      "url": "https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Strongly-polynomial-linear-programming-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 380：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/380.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "math-2026-openai-polynomial-hirsch-counterexample",
  "domain": "math",
  "date": "2026-11-24",
  "title": "OpenAI 给出简单多面体超多项式直径，反驳多项式 Hirsch 猜想",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "对每个充分大的面数 n，论文构造恰有 n 个面的有界简单有理多面体，其维数为 n^o(1)，边图直径最终超过 n 的任意固定次幂。结果反驳多项式 Hirsch 猜想；甚至允许每步跨越指定次多项式维数的面，仍可有超多项式距离。",
  "impact": "这里的 n 是余维一面的数量，直径按多面体边图的最短路计算。Lean 范围覆盖反例、低维面跨越距离及带指定目标值差的顶点分离；它不说明所有线性规划算法都要超多项式时间。经典线性 Hirsch 界与本篇反驳的多项式版本须区分。本站核对作者说明与 Lean 范围，未独立编译。",
  "before": "是否存在统一的多项式面数直径上界",
  "after": "有界简单有理多面体的超多项式直径",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：Superpolynomial graph diameter of simple polytopes",
      "url": "https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Superpolynomial-graph-diameter-of-simple-polytopes-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 380：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/380.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "math-2026-openai-fixed-petal-sunflower",
  "domain": "math",
  "date": "2026-11-24",
  "title": "OpenAI 发布固定花瓣数向日葵猜想的指数界证明",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "对每个固定 r ≥ 3，论文证明超过 B_r^k 个互异、大小至多 k 的集合必含 r 瓣向日葵，即选出 r 个集合，其两两交集完全相同。底数只依赖 r，满足 log B_r = O((log r)^4 (log log(2r))^(5/2))，解决 Erdős–Rado 固定花瓣数猜想。",
  "impact": "Lean 给出对每个 r 存在常数 C_r，使超过 C_r^k 个互异 k 元集必含向日葵；不包含论文对底数随 r 变化的显式定量控制。不能把固定 r 的指数界写成与花瓣数无关的统一底数。论文使用同批张量几何框架。本站核对公开命题与范围，未独立编译 Lean。",
  "before": "固定 r 时是否有仅以 k 为指数的常底数界",
  "after": "固定 r 的 C_r^k 阈值 / 核心附 Lean",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：An exponential bound for sunflowers",
      "url": "https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "algorithms-2026-openai-valiant-strict-hierarchy",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 将 VP ≠ VNP 加强为 Valiant 算术层级的完整严格分离",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "在每个域上，论文证明 VF ⊊ VBP ⊊ VP ⊊ VNP：算术公式、代数分支程序、算术电路及 VNP 逐级严格分离。见证分别来自路径、完全二叉树和方格上的状态和；n×n 方格的电路下界为 n^(Ω((log n)^(1/12)))。",
  "impact": "这篇涵盖 11 月 23 日 VP ≠ VNP 的核心分离结论，不应重复统计为又解决一次同一猜想。各类的变量数和总次数均多项式受限。Lean 覆盖三个 exact 类的严格包含，并排除方格族的多项式规模 degree-component border 电路；论文的显式方格定量界尚未形式化。这里讨论形式多项式计算，P vs NP 的布尔判定问题仍须另证。本站未独立编译 Lean。",
  "before": "VP 与 VNP 的分离 / 各算术模型的能力比较",
  "after": "每个域上 VF ⊊ VBP ⊊ VP ⊊ VNP",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：Paths trees and grids separate Valiants hierarchy",
      "url": "https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Paths-trees-and-grids-separate-Valiants-hierarchy-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "algorithms-2026-openai-hamiltonian-permanent-lower-bounds",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 加强 Hamiltonian cycle 与 permanent 的一般算术电路下界",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "对充分大阶数 N，有向 Hamiltonian cycle 多项式在每个域上的电路门数至少为 exp(c(log N)^2/(log log N)^2)。permanent 在特征不为 2 的域上具有同一下界；c > 0 为绝对常数，阈值仅依赖域的特征。论文允许仅逼近次数 N 分量的系数。",
  "impact": "定量界加强了 11 月 23 日的 exp(Ω((log N)^(5/4)))，且针对一般算术电路。Lean 覆盖 exact 电路最终超过每个固定多项式的结论；更强的显式定量 border 下界尚未形式化。特征 2 下 permanent 等于 determinant，不能扩写为所有域的 permanent 下界。也不能把算术电路下界直接换成布尔 Hamiltonian 判定的时间下界。本站未独立编译 Lean。",
  "before": "11 月 23 日：exp(Ω((log N)^(5/4)))",
  "after": "更强定量下界 / exact 超多项式结论附 Lean",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：Circuit lower bounds for Hamiltonian cycle and the permanent",
      "url": "https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "algorithms-2026-openai-fourier-log-exponent",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 确定有限 Fourier 变换的对数指数为 1/2",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "N 阶有限阿贝尔群的精确 Fourier 变换在二元线性门模型中具有 N(log N)^(1/2+o(1)) 的复杂度：下界 Ω(N√log N)，且每个 ε > 0 均有 Oε(N(log N)^(1/2+ε)) 上界。正、逆变换和混合批处理均适用；底域须含所需单位根且 N 可逆。",
  "impact": "Lean 覆盖单个及批量变换的上下界，包括每个 N ≥ 2 的复数 DFT，较十月所列子序列形式化范围更强。论文另给形式多项式乘法相同指数；其上界已列形式化，下界及批量乘法下界未形式化。精确域运算与不受限权重的门模型不直接等于浮点 FFT、NTT 或位复杂度；指数下确界为 1/2 也不等于已取得 O(N√log N) 的端点上界。本站未独立编译 Lean。",
  "before": "十月：精确 DFT 的微小对数幂节省",
  "after": "对数指数 1/2 / 全长度与批量上下界",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：The logarithmic exponent of finite Fourier transforms",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "algorithms-2026-openai-integer-log-exponent",
  "domain": "algorithms",
  "date": "2026-11-24",
  "title": "OpenAI 给出 n(log n)^(1/2+o(1)) 整数乘法及 Weak ETH 条件下界",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "一台固定的确定性多带图灵机能在 n(1+log n)^(1/2+o(1)) 最坏时间、O(n) 访问空间内，写出两个 n 位整数的完整乘积。在按变量数定义的 Weak ETH 下，任何精确确定性乘法器的最坏时间为 Ω(n√log n)，从而最优对数指数的下确界为 1/2。",
  "impact": "算法上界无条件；匹配下界依赖 Weak ETH，即排除固定 η > 0 时 2^(O(v^(1−η)))·L^O(1) 的确定性 3-SAT 算法。它弱于标准 ETH，与此前 2^(v/(log v)^(1/2+o(1))) 的次指数算法不矛盾。Lean 覆盖统一乘法上界和条件下界；论文的精确整数除法、平方根推广未形式化，O(n√log n) 端点是否可达亦未解决。本站未独立编译 Lean。",
  "before": "十月：低于 n log n 的极小幂次节省",
  "after": "近平方根对数开销 / 最优性依赖 Weak ETH",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：The logarithmic exponent of integer multiplication on tapes",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "math-2026-openai-euclidean-tensor-geometry",
  "domain": "math",
  "date": "2026-11-24",
  "title": "OpenAI 建立张量渐近谱的欧氏几何框架",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "论文对任意域、指标位于实 Hilbert 空间的张量建立几何价格：两处共享一个比特的成本等于欧氏距离，多处共享的价格等于其凸包经归一化的平均宽度；三点时为三角形半周长。框架把张量网络的通信几何转化为复杂度与组合界。",
  "impact": "这是第 379 族七篇手稿的共同工具，支撑同批矩阵乘法、算术层级与向日葵结果，不应与应用合计为多个互不相关的猜想解决。Lean 说明涵盖有限维欧氏空间的价格构造，以及 CAT(0) 空间凸欧氏图中在对角价格联合凸条件下的平均宽度识别；无限维实 Hilbert 推广未形式化。本站未独立编译 Lean。",
  "before": "渐近张量复杂度的几何价格与网络比较",
  "after": "共享比特价格由凸包平均宽度刻画",
  "featured": false,
  "sources": [
    {
      "title": "原始论文：Euclidean geometry in the asymptotic spectrum of tensors",
      "url": "https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-24"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    }
  ]
},
{
  "id": "algorithms-2026-openai-vp-vnp-separation",
  "domain": "algorithms",
  "date": "2026-11-23",
  "title": "OpenAI 发布每个域上 VP ≠ VNP 的证明与 Lean",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部模型（官方未披露具体版本）",
  "summary": "OpenAI 于 11 月 23 日公开 VP ≠ VNP 的证明，官方记录结果于 11 月 6 日获得。论文构造显式 VNP 多项式族，在每个域上给出 exp(Ω((log n)^(5/4))) 的 border 算术电路下界，并转移到有向 Hamiltonian cycle；permanent 推论限于特征不为 2 的域。",
  "impact": "核心是非一致、形式多项式的代数复杂度分离，不能据此写成 P ≠ NP 已被证明。公开 Lean 入口陈述 exact VP 与 VNP 在每个域不同；11 月 24 日算术层级与完整多项式下界两篇涵盖并加强了这项工作，原手稿保留。Scott Aaronson 11 月 24 日介绍了 OpenAI 与 Anthropic 的两份证明及所附 Lean，但本站未独立编译或审计整个证明依赖。",
  "before": "Valiant 的 VP vs VNP 长期开放问题",
  "after": "每个域 VP ≠ VNP / exact 分离附 Lean",
  "featured": true,
  "sources": [
    {
      "title": "原始论文：VP and VNP are different",
      "url": "https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/paper.pdf",
      "type": "证明手稿 · 2026-11-23"
    },
    {
      "title": "作者说明与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/VP-and-VNP-are-different-November-23-2026/README.md",
      "type": "结论及后续关系"
    },
    {
      "title": "Lean 379：实际形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/379.md",
      "type": "作者报告 · 本站未编译"
    },
    {
      "title": "Lean 证明源码入口",
      "url": "https://github.com/openai/math/blob/main/lean/OAI/Computability/VPVNP/ClassSeparation.lean",
      "type": "公开形式化源码"
    },
    {
      "title": "官方发布历史：11 月 23 日与 24 日",
      "url": "https://github.com/openai/math/blob/main/history.md",
      "type": "发布日期与成果关联"
    },
    {
      "title": "Scott Aaronson 对两份 VP ≠ VNP 证明的介绍",
      "url": "https://scottaaronson.blog/?p=10362",
      "type": "专家说明 · 2026-11-24"
    }
  ]
},
{
  "id": "math-2026-alpoge-claude-riemann",
  "domain": "math",
  "date": "2026-11-20",
  "title": "Alpöge 与 Claude 公布黎曼猜想证明，Lean／Mathlib 社区确认机检",
  "status": "formalized",
  "evidenceLevel": "verified",
  "actor": "Levent Alpöge / Lean 与 Mathlib 社区",
  "model": "Claude 内部研究模型（未公开具体版本）",
  "summary": "Alpöge 于 11 月 20 日公布与 Claude 合作得到的黎曼猜想及 Dirichlet L 函数广义黎曼猜想证明。11 月 21 日，Lean／Mathlib 社区联合声明确认黎曼猜想的命题与形式化证明正确；已检查 Mathlib 原有定义、编译、命题一致性及多个内核对导出证明的验证。",
  "impact": "这已超出本站此前的黎曼零点比例下界与准黎曼无零半平面记录。MIT 的核验范围须与所有自守 L 函数的 GRH 区分。11 月 25 日公开缩简版，26 日 MIT 报告完成外部机检；12 月 4 日 Clay 声明称这次已形式验证的证明公告具有重大历史意义，同时强调仍需建立严格的人类理解及遵循奖项评估程序，未宣布授奖。本站引用外部检查，未重建；12 月 8 日 abc 等新公告没有附证明，不能沿用本项的核验结论。",
  "before": "部分零点比例 / 较窄无零区域",
  "after": "RH 形式化获社区确认 / Dirichlet GRH",
  "featured": true,
  "sources": [
    {
      "title": "作者四页公告与原始证明下载入口",
      "url": "https://alpo.ge/remark.pdf",
      "type": "作者公告 · 2026-11-20"
    },
    {
      "title": "Lean／Mathlib 联合声明：四项检查及确认",
      "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
      "type": "独立社区核验 · 2026-11-21"
    },
    {
      "title": "Andrew Sutherland（MIT）：五项命题的核验日志",
      "url": "https://math.mit.edu/~drew/grh/",
      "type": "独立检查记录 · 各工具状态分列"
    },
    {
      "title": "克雷数学研究所：黎曼猜想页面",
      "url": "https://www.claymath.org/millennium/riemann-hypothesis/",
      "type": "官方问题与奖项状态"
    },
    {
      "title": "后续：较短证明两版的 MIT 核验",
      "url": "https://math.mit.edu/~drew/shortgrh/",
      "type": "外部机检 · 2026-11-26"
    },
    {
      "title": "Clay：12 月 4 日千禧年问题更新，强调人类理解与评估程序",
      "url": "https://www.claymath.org/news/millennium-prize-problems-update/",
      "type": "官方后续声明 · 不等于已授奖"
    }
  ]
},
{
  "id": "physics-2026-unforced-navier-stokes",
  "domain": "physics",
  "date": "2026-11-20",
  "title": "Alpöge／Buckmaster 发布无外力 Navier–Stokes 爆破证明声明，关键证书待公开",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Levent Alpöge / Tristan Buckmaster",
  "model": "LLM 辅助研究与 Lean 形式化（型号未统一公开）",
  "summary": "作者发布三维无外力 Navier–Stokes 方程有限时爆破手稿及 Lean 工程，讨论全空间与周期情形。这直接研究由初始运动自行形成奇点的黏性流体，区别于此前档案中的光滑外力驱动结果。",
  "impact": "公开 README 明确：Lean 证明从自相似剖面或满足条件的证书推出结论；关键证书数据尚未收录，其 Arb／FLINT 区间运算验证也不在仓库或形式化中。故当前公开材料尚未闭合完整核验链，不能写成无条件结果已获完整机检。论文与形式化的表述、证明路径及覆盖范围亦有差异。日期采用 11 月 20 日公开公告；本站未重建证明或执行数值验证。",
  "before": "已收录的有外力爆破",
  "after": "无外力爆破声明 / 数值证书待公开",
  "featured": true,
  "sources": [
    {
      "title": "作者仓库：论文、形式化及未公开材料说明",
      "url": "https://github.com/tristanbuckmaster/navier-stokes",
      "type": "原始研究仓库"
    },
    {
      "title": "Lean README：条件命题、证书与论文的对应范围",
      "url": "https://github.com/tristanbuckmaster/navier-stokes/blob/main/lean/README.md",
      "type": "形式化范围 · 本站未编译"
    },
    {
      "title": "Terence Tao：三项新结果及理解程度",
      "url": "https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/",
      "type": "专家说明 · 2026-11-20"
    }
  ]
},
{
  "id": "physics-2026-unforced-euler-torus",
  "domain": "physics",
  "date": "2026-11-20",
  "title": "Alpöge、Buckmaster、Coiculescu 公布无外力三维 Euler 奇点构造",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Levent Alpöge / Tristan Buckmaster / Matei P. Coiculescu",
  "model": "AI 辅助证明、写作与 Lean 形式化",
  "summary": "三位作者公布三维无外力不可压 Euler 方程有限时奇点形成的论文与 Lean 形式化。公开工程提供论文结果与 Lean 定理的对应账本，以支持逐项追溯。它研究无黏性流体，并非同日 Navier–Stokes 声明的数值证书。",
  "impact": "Tao 将此项描述为已有可供人类阅读的证明，仍需后续审阅。作者仓库称主定理仅依赖 Lean 的三个标准公理，并列明辅助终端光滑性说明及 Beale–Kato–Majda 引用的对应例外。本站记录的是本次新证明路线，不据此宣称这是首个无外力 Euler 证明，也不将作者自述写成本地已完成机检。日期采用 11 月 20 日公告。",
  "before": "有外力 Euler 及其他先前证明路线",
  "after": "无外力 Euler 新构造 / 论文与 Lean 对照",
  "featured": true,
  "sources": [
    {
      "title": "作者仓库：论文、主定理与形式化对应账本",
      "url": "https://github.com/mcoiculescu/EulerBlowupPublic",
      "type": "论文与 Lean · 本站未编译"
    },
    {
      "title": "Terence Tao：无外力 Euler 与 Navier–Stokes 的区别",
      "url": "https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/",
      "type": "专家说明 · 2026-11-20"
    }
  ]
},
{
  "id": "biology-2026-alphagenome2",
  "domain": "biology",
  "date": "2026-11-11",
  "title": "AlphaGenome 2 将 DNA 变异效应预测推进到细胞类型与状态",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / AlphaGenome 团队",
  "model": "AlphaGenome 2",
  "summary": "Google DeepMind 发布 AlphaGenome 2：在百万碱基序列之外输入特定细胞条件，利用超过一亿个单细胞图谱学习调控效应。官方报告在 TenK10K 的 28 类免疫细胞评估中，变异识别指标由 16% 提升到 30%，方向性基因效应指标由 23% 提升到 43%。",
  "impact": "这些数字对应指定数据集、比较基线与评估设置，不能泛化为所有遗传病的诊断准确率。IBD／ETS2 案例是对已有实验发现的计算复现；新预测仍需实验验证。新增 DNA 甲基化等输出与新细胞状态泛化能力属于研究工具进展，未证明治疗效果。日期采用 11 月 11 日官方发布，附同期预印本；本站核对官方材料，未复训模型。",
  "before": "组织平均层面的序列效应预测",
  "after": "细胞条件化预测 / 指定评估指标改善",
  "featured": true,
  "sources": [
    {
      "title": "AlphaGenome 2：模型、评估数据与研究范围",
      "url": "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/",
      "type": "官方研究发布 · 2026-11-11"
    },
    {
      "title": "官方链接的同期 bioRxiv 预印本",
      "url": "https://www.biorxiv.org/content/10.64898/2026.11.11.765857",
      "type": "预印本 · 本站未取得全文"
    }
  ]
},
{
  "id": "algorithms-2026-alphaproof-code-signal",
  "domain": "algorithms",
  "date": "2026-11-10",
  "title": "AlphaProof Code 将 Signal 核心密码代码的安全验证推进到机器码层",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / Signal 研究合作",
  "model": "AlphaProof Code / Gemini Carbon 代理",
  "summary": "DeepMind 报告以人类审查安全规范、AI 代理生成 Lean 证明的方式，验证 Signal 协议核心实现的关键安全性质，深入到编译后的机器码。团队公开验证产物，并通过重新植入两个已修复漏洞，检验系统能否证明有缺陷版本不安全。",
  "impact": "这是实现与规格之间的形式化验证进展。结论取决于所选代码、机器模型、密码学假设及安全规格；不能扩写成 Signal 整个应用、设备与运行环境绝无漏洞。官方报告约四周及六百多万行 Lean，属于团队方法与产出规模，不能视为与人工严格对照的效率实验。本站核对官方说明和产物入口，未重建全部证明。",
  "before": "协议设计层或局部实现的验证",
  "after": "选定核心实现的机器码安全性质",
  "featured": true,
  "sources": [
    {
      "title": "AlphaProof Code：方法、Signal 范围与漏洞对照",
      "url": "https://deepmind.google/blog/introducing-alphaproof-code/",
      "type": "官方发布 · 2026-11-10"
    },
    {
      "title": "验证项目：技术论文与形式化产物入口",
      "url": "https://google-deepmind.github.io/code-verification/",
      "type": "官方项目与核验范围"
    }
  ]
},
{
  "id": "physics-2026-claude-hawking-page",
  "domain": "physics",
  "date": "2026-11-07",
  "title": "Claude 计算弱耦合 Hawking–Page 对应相变，报告一阶转变",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Anthropic / 参与核查的物理学家",
  "model": "Claude 内部研究模型",
  "summary": "论文在 S³ 上的 N=4 超 Yang–Mills 理论中计算 Polyakov 环有效作用的三圈四次项，得到负系数 b≈−1.48×10⁻³λ²，从而报告弱耦合退禁闭转变仍为一阶。这补上了连接弱耦合理论与 Hawking–Page 黑洞相变的一项长期计算。",
  "impact": "研究限定于特定大 N 理论与弱耦合展开，不能外推到真实宇宙中的黑洞形成。来源称物理学家检查已知特例，另一次 Claude 计算用不同方法得到相同结果；这不等于独立实验验证。日期采用 Hexagon 11 月 7 日首发，Anthropic 11 月 17 日集中介绍；本站未独立重算三圈展开。",
  "before": "弱耦合相变阶数所需系数未算出",
  "after": "三圈四次项为负 / 一阶转变（报告）",
  "featured": true,
  "sources": [
    {
      "title": "The Hawking-Page transition at weak coupling",
      "url": "https://hexagonmath.org/2611.00175v1",
      "type": "原始预印本 · 2026-11-07"
    },
    {
      "title": "Anthropic：两项黑洞理论结果及研究流程",
      "url": "https://www.anthropic.com/research/claude-black-hole-physics",
      "type": "官方介绍 · 2026-11-17"
    }
  ]
},
{
  "id": "physics-2026-claude-modular-bootstrap",
  "domain": "physics",
  "date": "2026-11-07",
  "title": "Claude 给出无自旋模 bootstrap 在大中心荷下的最优斜率",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "Anthropic / 核查论文的物理学家",
  "model": "Claude 内部研究模型 / Claude Opus 5.5",
  "summary": "预印本在特定二维幺正紧致共形场论中，给出无自旋模 bootstrap 的最优渐近斜率 Λ=12π²/(π²+4 asinh²1)≈9.1266，并证明指定线性泛函类的限制。官方说明报告相关结果已于 9 月在 Lean 中形式化，论文由 Claude 在物理学家指导与核查下完成。",
  "impact": "条件包含 c>1、除 Virasoro 代数外无额外守恒流，并仅使用零角势处的模 S 不变性。该数值限制这一简化 bootstrap 方法，不能写成所有量子引力理论的最终质量界；次阶修正系数仍有猜想。日期采用 11 月 7 日预印本首发，11 月 17 日为机构介绍日。本站核对来源，未编译相关 Lean。",
  "before": "最优斜率仅知介于 8.503 与 12",
  "after": "指定 bootstrap 的最优斜率 ≈9.1266",
  "featured": true,
  "sources": [
    {
      "title": "The spinless modular bootstrap at large central charge",
      "url": "https://hexagonmath.org/2611.00174v1",
      "type": "原始预印本 · 2026-11-07"
    },
    {
      "title": "Anthropic：研究分工与形式化说明",
      "url": "https://www.anthropic.com/research/claude-black-hole-physics",
      "type": "官方介绍 · 2026-11-17"
    }
  ]
},
{
  "id": "biology-2026-claude-vault-structure",
  "domain": "biology",
  "date": "2026-11-04",
  "title": "Claude 辅助解析噬菌体来源 vault 颗粒的三维结构",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Anthropic 生物研究团队 / Leonard Rome 顾问",
  "model": "Claude Science / Claude Code",
  "summary": "团队报告以冷冻电镜解析噬菌体来源 L05 vault 蛋白壳：96 个蛋白亚基组装成颗粒，区别于哺乳动物的 78 亚基结构。Claude 在人类指导下参与序列搜索、构建设计、纯化流程优化与显微数据处理，研究还通过改变重复片段扩大颗粒。",
  "impact": "来源蛋白此前已有序列层面的发现；本次进展在于组装和实验结构。噬菌体感染细菌，其蛋白壳在原核细胞背景研究，不能误写成首次发现细菌或人体 vault。生物学功能仍未知，递送用途仍是可能方向。机构报告纯化约 90 分钟、34 小时得到初模，人工所需周数为估计。日期采用 11 月 4 日公告；本站未重做实验。",
  "before": "原核／噬菌体同源序列线索",
  "after": "L05 蛋白壳组装与冷冻电镜结构",
  "featured": false,
  "sources": [
    {
      "title": "Investigating vault particles with Claude",
      "url": "https://www.anthropic.com/research/investigating-vault-particles-with-claude",
      "type": "官方实验研究发布 · 2026-11-04"
    }
  ]
},
{
  "id": "biology-2026-claude-drug-development",
  "domain": "biology",
  "date": "2026-10-27",
  "title": "Claude 药物研发合作公布 CAR-T 元件与抗体优化的早期实验结果",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Anthropic / Generate Biomedicines / BigHat / Divergence 等",
  "model": "Claude / Claude Code（合作项目型号未统一公开）",
  "summary": "Anthropic 公布六家合作机构的阶段进展。Generate 团队用 Claude 设计约缩短 70% 的 CAR-T 遗传元件，报告细胞实验受体表达等指标改善；BigHat 约十周测试 1010 个抗体片段变体，在结合、热稳定性与聚集速度方面取得项目内改善。",
  "impact": "这些是不同项目、不同指标的实验及工作流成果，不能把改善倍数拼成同一种药的疗效。机构明确整体仍处早期、多数为临床前；尚不足以证明对患者有效或已有药物获批。卡片采用 10 月 27 日合作公告日，不把此前数月的实验都当成当天完成。来源含各合作方技术报告入口；本站未复现实验。",
  "before": "分子候选与研发流程瓶颈",
  "after": "细胞实验 / 抗体候选性质优化",
  "featured": false,
  "sources": [
    {
      "title": "Early progress on accelerating drug development with Claude",
      "url": "https://www.anthropic.com/research/early-progress-drug-development",
      "type": "官方汇总与合作方技术报告 · 2026-10-27"
    }
  ]
},
{
  "id": "algorithms-2026-anthropic-subexponential-sat",
  "domain": "algorithms",
  "date": "2026-10-27",
  "title": "Anthropic 公布 Claude 的次指数 #3-SAT 算法与 ETH 反证形式化",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Anthropic / Claude",
  "model": "Claude 内部研究模型（未公开具体版本）",
  "summary": "继本站已收录的 OpenAI ETH 声明，Anthropic 发布另一条确定性计数算法路线：固定 k 时，#k-SAT 的时间界为 2^{O(n log log n / √log n)}。官方工程提供 Mathlib 图灵机上的主结果、ETH 为假的命题及 Lean 证明，并列出 Comparator 和独立内核的检查流程。",
  "impact": "固定 k 的次指数界不等于多项式时间，不能宣称 P=NP，也不意味着当前 SAT 实例可以实用提速。纸面与形式化的机器编码及陈述差异见附录 E／PaperIndex；本站未重建 Lean。稿件日期为 10 月 26 日，公开仓库发布按北京时间为 10 月 27 日，与站内 OpenAI 条目保持一致。本条区分研究路线，不把同一 ETH 命题统计为两个不同开放问题。",
  "before": "3-SAT 的指数时间假设",
  "after": "Claude 的另一条次指数计数路线",
  "featured": true,
  "sources": [
    {
      "title": "官方 eth 目录：论文、形式化与复查流程",
      "url": "https://github.com/anthropics/formal-math/tree/main/eth",
      "type": "官方研究产物"
    },
    {
      "title": "A 2^{o(n)} Time Algorithm for 3-SAT",
      "url": "https://hexagonmath.org/pdf/2610.00577",
      "type": "原始论文 · 稿件日期 2026-10-26"
    },
    {
      "title": "MainResults：Mathlib 图灵机上的具体命题",
      "url": "https://github.com/anthropics/formal-math/blob/main/eth/MainResults.lean",
      "type": "形式化命题 · 本站未编译"
    }
  ]
},
{
  "id": "physics-2026-craig-chiral-lattice",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "Craig 与 GPT-6 Astra 提出标准模型的候选手征格点定义",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Nathaniel Craig / GPT-6 Astra / 外部格点理论专家",
  "model": "GPT-6 Astra",
  "summary": "Craig 的预印本提出四维欧氏格点上、包含标准模型的一类非阿贝尔手征规范理论的规范不变 overlap 费米子测度。11 月 15 日作者详述与 Astra 的协作：人类提出逐级细化格点的策略，模型推进构造、收敛论证及详细证明，外部专家参与提问和检查。",
  "impact": "这是有限格距、可容许规范场下的欧氏候选定义；反射正性、实用模拟和连续极限的原有限制保留。12 月 21 日 Craig 与 GPT-Ada 另公开空间格点、连续时间的 Hamiltonian 构造，作为不同后续条目收录，不回写成原论文已解决实时模拟。与 QCD 存在性、Yang–Mills 质量间隙也不同。本站未独立编译或审定完整证明。",
  "before": "手征理论的格点费米子测度难题",
  "after": "有限格距的候选定义 / 后续审阅",
  "featured": true,
  "sources": [
    {
      "title": "A gauge-invariant measure for lattice chiral fermions",
      "url": "https://arxiv.org/abs/2610.09093",
      "type": "原始预印本 · 2026-10-06"
    },
    {
      "title": "Craig：A step toward defining the Standard Model on a lattice",
      "url": "https://openai.com/index/step-toward-defining-the-standard-model/",
      "type": "作者研究说明 · 2026-11-15"
    },
    {
      "title": "后续：连续时间 Hamiltonian 与 GPT-Ada",
      "url": "https://openai.com/index/gpt-ada-physics/",
      "type": "2026-12-21 · 不同研究产物"
    }
  ]
},
{
  "id": "math-2026-kls-dimension-free",
  "domain": "math",
  "date": "2026-10-04",
  "title": "KLS 猜想出现无维度界证明，人类指导 AI 搜索并形成多条证明路线",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Zhao Song / Xinzhi Zhang / Pierre Bizeul / Boaz Klartag / Joseph Lehec 等",
  "model": "人类指导的 AI 代理 / ChatGPT（未统一公开型号）",
  "summary": "Song／Zhang 的 10 月 4 日修订稿把各向同性对数凹测度的 KLS 常数改进为普适 O(1) 界；Bizeul／Klartag／Lehec 同日给出建立在其新判据上的证明。微软后续说明区分约百条 AI 辅助搜索轨迹与人类完成的递归策略、误差控制及数学判断。",
  "impact": "首版 10 月 1 日的迭代对数界仍依赖维度，完整无维度结论采用 10 月 4 日日期；机构介绍为 10 月 21 日。另有第三方 KLS500 Lean 项目，不能与尚待公开的作者精简版形式化混为一谈。本站核对论文、分工和形式化入口，未独立审稿或编译，不把多个证明路线统计成多个猜想。",
  "before": "KLS 常数的维度依赖",
  "after": "普适 O(1) 界 / 多条证明路线",
  "featured": true,
  "sources": [
    {
      "title": "Song／Zhang：An O(1) Bound for the KLS Constant（v2）",
      "url": "https://arxiv.org/abs/2610.01447v2",
      "type": "无维度界修订稿 · 2026-10-04"
    },
    {
      "title": "Bizeul／Klartag／Lehec：KLS 猜想的证明",
      "url": "https://arxiv.org/abs/2610.05474",
      "type": "另一证明路线 · 2026-10-04"
    },
    {
      "title": "微软研究院：人类与 AI 分工及后续形式化",
      "url": "https://www.microsoft.com/en-us/research/blog/solving-a-31-year-old-grand-challenge-in-mathematics-the-kls-conjecture/",
      "type": "作者所属机构说明 · 2026-10-21"
    },
    {
      "title": "KLS500：第三方 Lean 形式化",
      "url": "https://github.com/HongruZhao/KLS500",
      "type": "公开形式化 · 本站未编译"
    }
  ]
},
{
  "id": "physics-2026-landreman-grad-equilibria",
  "domain": "physics",
  "date": "2026-09-22",
  "title": "Landreman 与 GPT-6 Astra Pro 给出 Grad 猜想的显式磁平衡反例",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Matt Landreman / 马里兰大学",
  "model": "GPT-6 Astra Pro",
  "summary": "论文构造非轴对称、光滑且有精确嵌套环面磁面的三维 MHD 平衡，所有场由初等函数显式给出。一族旋转变换恒为 ι=2，另一族具有磁剪切。作者说明解由 GPT-6 Astra Pro 辅助发现，全部方程由本人手工确认。",
  "impact": "这些精确解为磁平衡存在性与数值程序提供基准；并不证明实际等离子体稳定性、工程可实现性或聚变发电成功。论文保留特定离散对称性，并承认其他场周期、非整数常旋转变换及精确准对称等问题仍待研究。日期采用 9 月 22 日首发，9 月 28 日修订；不覆盖前一天另一组作者的反例路线，本站未重做代数核查。",
  "before": "非对称环面磁平衡的精确构造困难",
  "after": "两族显式解析反例 / 数值核查基准",
  "featured": true,
  "sources": [
    {
      "title": "Analytic toroidal 3D MHD equilibria and steady Euler flows with invariant surfaces",
      "url": "https://arxiv.org/abs/2609.26742",
      "type": "原始预印本 · 2026-09-22"
    },
    {
      "title": "论文全文：解的条件、AI 分工与未解扩展",
      "url": "https://arxiv.org/html/2609.26742v2",
      "type": "作者原文 · 2026-09-28 修订"
    }
  ]
},
  {
    "id": "math-2026-openai-local-smoothing-all-dimensions",
    "domain": "math",
    "date": "2026-10-27",
    "title": "OpenAI 发布全维局部光滑、Kakeya 与限制估计证明声明",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 内部模型（具体型号未公开）",
    "summary": "论文声称证明任意空间维数 n≥2 的欧氏波方程局部光滑猜想，并推出全维 Kakeya 极大函数与满 Hausdorff 维数结论，以及猜想范围内部的 Fourier 限制估计。它把此前档案中的三维／四维 Kakeya 声明推进到全维。",
    "impact": "官方 Lean 079 说明列出半波算子的 s=max(0,(n−1)/2−n/p)+ε 正则性估计（ε>0；p=2 可取 s=0）、球面延拓、Bochner–Riesz、Kakeya 与 Stein 平方函数结论。不能把严格范围内估计写成全部端点已解决。稿件日期为 10 月 25 日，发布提交按北京时间为 10 月 27 日，官网标注 10 月 26 日。本站核对论文和形式化范围，未独立复核证明或编译 Lean。",
    "before": "局部光滑与 Kakeya 的维数限制",
    "after": "全维结果及严格范围估计（声明）",
    "featured": true,
    "sources": [
      {
        "title": "Local smoothing for the Euclidean wave equation",
        "url": "https://github.com/openai/math/blob/main/preprints/Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026/paper.pdf",
        "type": "证明手稿"
      },
      {
        "title": "Lean 079：局部光滑及推论的形式化范围",
        "url": "https://github.com/openai/math/blob/main/lean/docs/079.md",
        "type": "形式化说明 · 本站未编译"
      },
      {
        "title": "OpenAI 官方发布与学术核验安排",
        "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities/",
        "type": "官方发布"
      }
    ]
  },
  {
  "id": "physics-2026-openai-qcd-existence",
  "domain": "physics",
  "date": "2026-10-26",
  "title": "QCD／Yang–Mills 公告后，纯规范理论公开 Lean 与外部评估",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI / David Gross 牵头的外部研究组",
  "model": "OpenAI 内部模型（具体型号未公开）",
  "summary": "10 月 26 日 OpenAI 公告四维 QCD、标准模型完备化及纯 Yang–Mills 存在性结果。后续纯 Yang–Mills 研究组公开十月提交的 Lean 源码、复跑说明与 11 月 10 日评估，认为可从四维 Wilson 格点规范理论的缩放极限构造满足 Wightman 公理的相对论量子场论。",
  "impact": "截至 12 月 3 日，旧条目“证明材料待公开”的描述已不适用于纯 Yang–Mills 提交。研究组列出所选标量关联函数的 OS 公理桥接等检查范围；这不等于全部场的独立规格核验，也不证明无限体积极限唯一、质量间隙或禁闭，不能外推成 QCD 与标准模型全结果已公开核验。研究组评估与本站独立重建不同，保持待审阅／机构或作者发布；原日期与 ID 保留。",
  "before": "四维相互作用量子场论的严格构造",
  "after": "纯 Yang–Mills 公开源码与有限范围外部评估 / 无质量间隙结论",
  "featured": true,
  "sources": [
    {
      "title": "OpenAI：QCD 与标准模型完备化的存在性公告",
      "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities/",
      "type": "原始公告 · 2026-10-26"
    },
    {
      "title": "Clay：Yang–Mills 存在性与质量间隙问题",
      "url": "https://www.claymath.org/millennium/yang-mills-the-maths-gap/",
      "type": "原问题范围"
    },
    {
      "title": "纯 Yang–Mills 研究组：评估、原始提交与复跑入口",
      "url": "https://github.com/yang-mills-group/YM",
      "type": "外部评估 · 2026-11-10；目录更新 11-25"
    },
    {
      "title": "研究组明确列出的形式检查范围与排除项",
      "url": "https://github.com/yang-mills-group/YM/blob/main/submissions/openai-20261028/docs/checks.md",
      "type": "原始范围说明 · 本站未重建"
    }
  ]
},
  {
    "id": "biology-2026-claude-scorpion-binders",
    "domain": "biology",
    "date": "2026-10-20",
    "title": "Claude 设计的靶向蝎毒素蛋白结合体获得实验支持",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Anthropic / Adaptyv Bio / Twist Bioscience 等",
    "model": "Claude Science 内部研究模型",
    "summary": "技术报告公布 AI 辅助设计的 211 个蛋白候选的实验评估：17 个达到作者的结合体标准，覆盖四种蝎神经毒素。模型在初始提示和四轮人类追问下完成主要设计工作，人类与实验室完成筛选和测试。",
    "impact": "这是从计算设计走向实际结合实验的进展。17 个达标候选中有 2 个仅在一家实验室检测，不能统称全部获两家独立复现；多毒素设计没有达到同时结合多个靶标的标准。报告尚未验证功能性毒素中和或体内疗效，不能称为已研制出抗毒药物。技术报告及实验数据已公开，本站未重做实验。",
    "before": "AI 生成的蛋白候选",
    "after": "211 个实验评估 / 17 个结合达标",
    "featured": false,
    "sources": [
      {
        "title": "De novo design of protein binders against scorpion toxins with Claude",
        "url": "https://www-cdn.anthropic.com/31ac578806cffd8b3d92d8affe6edc4c04d502e1.pdf",
        "type": "技术报告 · 2026-10-20"
      },
      {
        "title": "Anthropic：研究流程与实验限制",
        "url": "https://www.anthropic.com/research/claude-scorpion-toxin-binder-design",
        "type": "官方研究发布"
      },
      {
        "title": "211 个候选的公开实验数据",
        "url": "https://huggingface.co/datasets/Anthropic/scorpion-toxin-binder-design",
        "type": "作者数据"
      }
    ]
  },
  {
    "id": "math-2026-brennan-human-refinement",
    "domain": "math",
    "date": "2026-10-16",
    "title": "数学家简化并加强 AI 的 Brennan 猜想证明",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Ilia Binder / Oleg Ivrii / Istvan Prause / Stanislav Smirnov",
    "model": "OpenAI 内部模型原始结果；人类核验与加强",
    "summary": "四位数学家在核对 OpenAI 的 Brennan 与 Kraetzer 手稿时，去掉大量冗余论证，给出更短且更强的普适积分平均谱结果。论文建立 B_b(t)≤t²/4（−2≤t≤2），并报告在内部除 t=0 外的严格不等式。",
    "impact": "这条记录的是 10 月 16 日公开的人类后续论文，体现 AI 产物经专家理解后形成更强数学结果。作者明确部分成员用 AI 辅助理解，但本文写作未用 AI；不能写成模型独立完成该简化证明。文中完整展开非严格界，严格界给出权重扰动说明。本站核对首投论文与作者分工，未独立审稿；不把已公开的 10 月 6 日原始成果重复计为新发现。",
    "before": "AI 长篇证明与 t=−1 的反例",
    "after": "更短证明 / 更广的严格谱界",
    "featured": true,
    "sources": [
      {
        "title": "Brennan's Conjecture and the Universal Integral Means Spectrum",
        "url": "https://arxiv.org/abs/2610.23853",
        "type": "人类后续预印本 · 2026-10-16"
      },
      {
        "title": "论文全文：结果与 AI / 人类分工",
        "url": "https://arxiv.org/pdf/2610.23853",
        "type": "原始论文"
      }
    ]
  },
  {
    "id": "biology-2026-distributed-reasoning-atlas",
    "domain": "biology",
    "date": "2026-10-16",
    "title": "GPT-Rosalind 多代理分析脑细胞数据，形成生物学推理图谱",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "OpenAI / PerturbAI / Scripps Research",
    "model": "GPT-Rosalind 分布式研究代理",
    "summary": "预印本将数千个代理分配给小鼠全脑 CRISPR Perturb-seq 数据中的不同扰动任务，结合文献形成推理图谱。作者报告系统复现原分析结论、预测留出扰动效应，并提出值得后续实验检验的新联系。",
    "impact": "论文采用留出评估和盲评专家比较，支持的是解释与研究线索的质量。官方后续文章报告分析耗时 32 分钟，人工耗时为团队估算，并非与人类对照实验得出的固定提速倍数。神经退行性疾病相关机制仍需实验验证，不能写成已发现疗法。日期采用 bioRxiv 首发 10 月 16 日，官网介绍为 10 月 21 日；框架与分析资料已公开。",
    "before": "大规模扰动实验的解释瓶颈",
    "after": "并行推理图谱 / 留出预测与实验线索",
    "featured": false,
    "sources": [
      {
        "title": "Distributed AI agents enable comprehensive discovery of biological insights at scale",
        "url": "https://www.biorxiv.org/content/10.64898/2026.10.15.759436v1",
        "type": "预印本 · 2026-10-16"
      },
      {
        "title": "OpenAI：生物学分布式推理研究",
        "url": "https://openai.com/index/scaling-ai-research-for-complex-biological-data/",
        "type": "官方发布 · 2026-10-21"
      },
      {
        "title": "作者公开框架与分析资料",
        "url": "https://github.com/jinlabneurogenomics/distributed_agent",
        "type": "源码与研究产物"
      }
    ]
  },
  {
    "id": "algorithms-2026-claude-quantum-circuits",
    "domain": "algorithms",
    "date": "2026-10-15",
    "title": "Claude 在八类量子电路任务中改进门数与量子比特权衡",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Andi Gu / Alek Kemeny / Susanne Yelin / Mikhail Lukin",
    "model": "Claude Mythos 5",
    "summary": "论文用独立评估器引导模型搜索量子电路：八项任务中七项同时降低 Toffoli 门数和量子比特数，第八项通过新的可逆模逆架构改善二者权衡。研究覆盖化学、优化、模拟与数论中的计算原语。",
    "impact": "原文区分七项同时改善与第八项 Pareto 权衡，不能写成八项都全面降低资源。官方举例中一个椭圆曲线方案以约 12% 更多量子比特换取 17 倍更少门；Reed–Solomon 解码约省 12 倍门，允许约万分之一的失败率。资源估算与评估器验证不等于在真实容错量子硬件上实现整体应用提速；Lean 覆盖特定 divsteps 论证，不自动覆盖全部电路。日期采用 10 月 15 日论文首投，官方介绍为 10 月 16 日。",
    "before": "已有可逆电路的门数 / 空间权衡",
    "after": "7 项双指标改善 / 1 项新权衡",
    "featured": true,
    "sources": [
      {
        "title": "Discovering state-of-the-art quantum circuits with large language models",
        "url": "https://arxiv.org/abs/2610.22367",
        "type": "预印本 · 2026-10-15"
      },
      {
        "title": "Anthropic：量子电路设计与验证范围",
        "url": "https://www.anthropic.com/research/designing-efficient-quantum-circuits",
        "type": "官方研究发布"
      }
    ]
  },
  {
    "id": "algorithms-2026-external-memory-integer-sorting",
    "domain": "algorithms",
    "date": "2026-10-14",
    "title": "AI 辅助外存整数排序突破部分参数区间的比较排序 I/O 界",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "Baochun Li / Zongpeng Li / Sirui Liu",
    "model": "OpenAI ChatGPT / Codex（论文未统一指定型号）",
    "summary": "论文构造无向网络多重单播猜想的有限反例，并利用其线性结构给出更快的确定性外存整数排序。在部分参数区间，整数运算可突破经典比较排序的 I/O 上界，回应 1988 年提出的问题。",
    "impact": "10 月 17 日 v2 对 N 个 Θ(log N) 位整数、2B≤M≤N 给出 O((N/B)[1+log N/((log(M/B))^(1−ε)(log M)^ε)]) 次块传输，ε=1.5×10^−5。M 为内存字数、B 为块字数；不是所有参数范围都改进，也不是一般 CPU 时间下界被推翻。作者披露 AI 实质参与构造、证明和 Lean；形式化声明针对论文指定的外存模型，内存内运算不计 I/O。本站未独立编译。事件日期采用 10 月 14 日首投，复杂度引用 v2。",
    "before": "外存整数排序长期未超越比较界",
    "after": "部分参数范围更少 I/O / 作者报告 Lean",
    "featured": true,
    "sources": [
      {
        "title": "Undirected Network Coding and Faster External-Memory Integer Sorting",
        "url": "https://arxiv.org/abs/2610.20079",
        "type": "预印本 · 10 月 14 日首投"
      },
      {
        "title": "v2 全文：模型、改进指数与 AI 方法",
        "url": "https://arxiv.org/pdf/2610.20079v2",
        "type": "修订稿 · 2026-10-17"
      },
      {
        "title": "作者的 coded-sorting-lean 形式化仓库",
        "url": "https://github.com/rtyu-1/coded-sorting-lean",
        "type": "形式化源码 · 本站未编译"
      }
    ]
  },
  {
    "id": "algorithms-2026-two-level-poset",
    "domain": "algorithms",
    "date": "2026-10-14",
    "title": "GPT-6 Astra 辅助解决两层偏序博弈的 PSPACE 完全性",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "Kengo Hashimoto",
    "model": "GPT-6 Astra",
    "summary": "作者给出从正 CNF 上 Avoid True 博弈到两层偏序博弈的多项式时间归约，证明即使偏序高度至多为 2，判定胜负仍为 PSPACE-complete，解决延续十余年的复杂度问题。",
    "impact": "论文致谢明确主定理证明是在与 GPT-6 Astra 的会话中得到，随后由作者公开成文；不能据此推断无人参与或存在完整形式化。该结果完善组合博弈的困难性分类，属于算法与复杂度研究，不是算法竞赛成绩。本站核对论文和 AI 归属，未独立验证完整归约。",
    "before": "高度 3 已知困难，高度 2 未决",
    "after": "高度 ≤2 仍 PSPACE-complete（论文）",
    "featured": false,
    "sources": [
      {
        "title": "The Two-Level Poset Game is PSPACE-Complete",
        "url": "https://arxiv.org/abs/2610.19558",
        "type": "预印本 · 2026-10-14"
      },
      {
        "title": "论文全文与 GPT-6 Astra 致谢",
        "url": "https://arxiv.org/pdf/2610.19558",
        "type": "原始论文"
      }
    ]
  },
  {
    "id": "physics-2026-penrose-maximally-parameterized",
    "domain": "physics",
    "date": "2026-10-14",
    "title": "Claude 辅助推进最大参数化初始数据的 Penrose 不等式",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Hubert Bray / Tuan Dolmen / Marcus Khuri / David Schmidt",
    "model": "Claude（具体型号未注明）",
    "summary": "论文在 n≥3 维、主导能量条件下，对具有指定“最大参数化”形式的渐近平坦初始数据证明时空 Penrose 不等式。新的 Schoen–Yau 恒等式将问题转为具有非负标量曲率的比较几何。",
    "impact": "结论还依赖视界处的非退化条件与渐近控制；具有相同局部自由度不等于已经覆盖所有初始数据。作者称 Claude 帮助代数验证并提出有价值的数学建议，但关键早期恒等式由人类获得、论文由人类撰写，AI 帮助并非决定性。一般退化 PDE 的存在理论仍待建立；本条独立于此前 OpenAI 的更广泛 Penrose 声明，不能把后者视为已经由此文验证。",
    "before": "一般时空 Penrose 猜想的构造障碍",
    "after": "明确受限初始数据类的证明",
    "featured": false,
    "sources": [
      {
        "title": "Proof of the Penrose Conjecture for Maximally Parameterized Initial Data Sets",
        "url": "https://arxiv.org/abs/2610.20559",
        "type": "预印本 · 2026-10-14"
      },
      {
        "title": "论文全文：定理条件及附录 C 的 AI 分工",
        "url": "https://arxiv.org/pdf/2610.20559",
        "type": "原始论文"
      }
    ]
  },
  {
    "id": "math-2026-diophantine-certificates",
    "domain": "math",
    "date": "2026-10-12",
    "title": "人机协作解决 209 个小型丢番图方程并公开 Lean 证书",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Bogdan Grechuk / Eugene Go",
    "model": "ChatGPT 6 Astra Pro / Claude Opus 5.5",
    "summary": "论文用互反律与显式恒等式证明整数解不存在，解决所考察 211 个此前抵抗已知方法的二元方程中的 209 个，并报告这些证明已形式化。最初 30 个小型开放方程中，25 个由较初等的方法解决，另 5 个需要更深方法。",
    "impact": "模型先找到关键恒等式，人类提炼方法后再指导模型处理其他方程；Astra 生成部分证明与 Lean 证书，Claude 辅助检查。作者核对了形式陈述，部分案例需要多轮人类指导。范围是论文定义的大小 h≤35 与长度 l≤12 的二元整系数方程目录，仍有两个所列例外，不能外推到任意丢番图方程的可判定性。本站未独立编译这些证书。",
    "before": "小型二元方程目录中的未决案例",
    "after": "209 个无整数解证明 / Lean 证书",
    "featured": false,
    "sources": [
      {
        "title": "Certifying non-existence of integer points on curves",
        "url": "https://arxiv.org/abs/2610.18916",
        "type": "预印本 · 2026-10-12"
      },
      {
        "title": "论文全文：目录范围与人机分工",
        "url": "https://arxiv.org/pdf/2610.18916",
        "type": "原始论文"
      },
      {
        "title": "作者的丢番图证书与 Lean 项目",
        "url": "https://github.com/II-eugene-II/diophantine-certificates",
        "type": "形式化与证书"
      }
    ]
  },
  {
    id: "algorithms-2026-openai-subexponential-sat",
    domain: "algorithms",
    date: "2026-10-27",
    title: "OpenAI 发布 3-SAT 次指数算法，声称反驳 ETH",
    status: "review",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "OpenAI 内部模型（具体型号未公开）",
    summary: "《The Exponential Time Hypothesis Is False》声称：对每个固定 k≥2，在确定性次指数时间、输入规模的多项式空间内精确计算任意 k-CNF 的满足赋值数（#k-SAT）；判断计数是否大于零即可求解 3-SAT，从而反驳指数时间假设 ETH。",
    impact: "10 月 25 日修订稿定理 1.1 给出 (n+m)^{O_k(1)}·2^{O_k(n log log n / √log n)} 位操作上界；固定子句密度 m≤Dn 时，指数进一步降为 O_{k,D}(n/√log n)。官方 Lean 说明覆盖较弱的 (L+1)^{O_k(1)}·2^{O_k(n(log log n)²/√log n)} 时间与多项式空间，L 是规范编码位长。该结果不解决 P vs NP，也不能经一般多项式归约直接推出所有 NP 问题都有次指数算法。OpenAI 宣布由 Impagliazzo、Paturi、Williams 牵头组织核验与解释；本站未独立复核证明或编译 Lean，保留待审阅。日期按北京时间公开仓库发布记录记为 10 月 27 日，官方文章标注 10 月 26 日。",
    before: "ETH：3-SAT 需 2^Ω(n) 时间（假设）",
    after: "poly(n,m)·2^o(n) 时间 / 多项式空间（声明）",
    featured: true,
    sources: [
      { title: "OpenAI 官方发布：与学术界共同理解新成果", url: "https://openai.com/index/building-scientific-understanding-with-academic-communities/", type: "官方发布 · 2026-10-26" },
      { title: "The Exponential Time Hypothesis Is False", url: "https://github.com/openai/math/blob/main/preprints/The-Exponential-Time-Hypothesis-is-False-October-25-2026/paper.pdf", type: "证明手稿 · 2026-10-25 修订" },
      { title: "Lean 形式化范围：精确计数、SAT 与多项式空间", url: "https://github.com/openai/math/blob/main/lean/docs/378.md", type: "形式化说明 · 本站未编译" },
      { title: "SubexponentialSAT.lean 比较器定理陈述", url: "https://github.com/openai/math/blob/main/lean/ComparatorChallenges/SubexponentialSAT.lean", type: "形式化目标陈述" },
    ],
  },
  {
    id: "math-2026-gemini-aletheia",
    domain: "math",
    date: "2026-02-11",
    title: "Gemini 研究代理走出奥赛题，开始处理开放问题",
    status: "progress",
    evidenceLevel: "reported",
    actor: "Google DeepMind",
    model: "Gemini Deep Think / Aletheia",
    summary: "Aletheia 在约 700 个 Erdős 开放问题上进行半自主评估，Google DeepMind 报告其自主解决了 4 个开放问题，并产出一篇无人类干预生成的算术几何研究论文。",
    impact: "公开叙事从“达到 IMO 金牌水平”转向“能否产生可发表的研究结果”，研究型代理开始成为独立类别。",
    before: "竞赛级证明",
    after: "开放问题研究",
    featured: false,
    sources: [
      { title: "Accelerating Mathematical and Scientific Discovery with Gemini Deep Think", url: "https://deepmind.google/blog/accelerating-mathematical-and-scientific-discovery-with-gemini-deep-think/", type: "官方发布" },
    ],
  },
  {
    id: "math-2026-first-proof",
    domain: "math",
    date: "2026-02-14",
    title: "First Proof：模型提交 10 份研究级证明尝试",
    status: "review",
    evidenceLevel: "reported",
    actor: "OpenAI / First Proof",
    model: "OpenAI 内部模型",
    summary: "OpenAI 在 First Proof 的 10 个研究级问题上提交证明尝试；依据当时专家反馈，至少 5 份被判断为有较高概率正确，另有若干仍在审查。",
    impact: "它暴露了研究数学的真正瓶颈：不再只是生成候选答案，而是如何建立可复核、可持续的专家审查流程。",
    before: "短答案基准",
    after: "端到端研究证明",
    featured: false,
    sources: [
      { title: "Our First Proof submissions", url: "https://openai.com/index/first-proof-submissions/", type: "官方发布" },
    ],
  },
  {
    id: "math-2026-unit-distance",
    domain: "math",
    date: "2026-05-20",
    title: "80 年的 Erdős 单位距离猜想被 AI 反驳",
    status: "solved",
    evidenceLevel: "verified",
    actor: "OpenAI / 外部数学家",
    model: "OpenAI 未发布通用推理模型",
    summary: "一个通用推理模型构造出无限族例子，给出多项式级改进，推翻平面单位距离问题中延续近 80 年的“方格构造本质最优”猜想。OpenAI 表示证明已由外部数学家检查。",
    impact: "这是从解决小型开放题到攻克子领域核心问题的标志性跨越，方法还把代数数论意外引入了初等离散几何。",
    before: "1946 年提出",
    after: "构造性反例",
    featured: true,
    sources: [
      { title: "An OpenAI model has disproved a central conjecture in discrete geometry", url: "https://openai.com/index/model-disproves-discrete-geometry-conjecture/", type: "官方发布 + 证明" },
    ],
  },
  {
    id: "math-2026-jacobian-counterexample",
    domain: "math",
    date: "2026-07-20",
    title: "Claude Fable 5 给出 Jacobian 猜想的三维反例",
    status: "solved",
    evidenceLevel: "verified",
    actor: "Levent Alpöge / Anthropic / 独立验证者",
    model: "Claude Fable 5",
    summary: "Claude Fable 5 找到一个显式多项式映射 F: C³ → C³：它的 Jacobian 行列式恒为 -2，却把三个不同点映到同一点，因此不可逆。这反驳了三维 Jacobian 猜想，并可通过添加恒等坐标推广到所有 n ≥ 3；二维情形仍然开放。",
    impact: "这一结果终结了 Keller 于 1939 年提出的猜想在三维及以上的版本，也把 AI 生成反例从实验性线索推进到可由精确算术独立复核的数学成果。",
    before: "1939 年提出，n ≥ 3 未决",
    after: "C³ 显式反例；n = 2 仍开放",
    featured: true,
    sources: [
      { title: "Discovering cryptographic weaknesses with Claude", url: "https://www.anthropic.com/research/discovering-cryptographic-weaknesses", type: "Anthropic 官方回顾" },
      { title: "Counterexamples to the Jacobian conjecture in dimensions greater than two", url: "https://arxiv.org/abs/2608.00222", type: "后续论文" },
      { title: "The Alpöge-Fable counterexample to the Jacobian conjecture", url: "https://zenodo.org/records/21461572", type: "独立精确算术核验" },
    ],
  },
  {
    id: "math-2026-claude-cryptanalysis",
    domain: "algorithms",
    date: "2026-07-28",
    title: "Claude 提出 HAWK 与约化轮 AES 的新攻击",
    status: "progress",
    evidenceLevel: "verified",
    actor: "Anthropic",
    model: "Claude Mythos Preview",
    summary: "Claude 在长程多代理研究中提出了削弱后量子签名方案 HAWK 的攻击，以及针对约化轮 AES 的新方法。Anthropic 研究人员随后投入数百小时验证并整理论文。",
    impact: "AI 的数学发现开始直接进入密码分析：候选结果的生产速度超过了人类验证、分诊与发表流程。",
    before: "既有最佳攻击",
    after: "更强密码分析界",
    featured: false,
    sources: [
      { title: "Discovering cryptographic weaknesses with Claude", url: "https://www.anthropic.com/research/discovering-cryptographic-weaknesses", type: "官方研究" },
    ],
  },
  {
    id: "math-2026-ten-advances",
    domain: "math",
    date: "2026-08-01",
    title: "Astra 一次公布 10 项数学与理论计算机成果",
    status: "progress",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "Astra 内部版本",
    summary: "结果横跨高维球堆积、编码理论、非 sofic 群、Connes 刚性猜想、算术电路复杂度、量子平行重复、格密码与极值组合等方向；部分解决问题，部分给出实质推进。",
    impact: "意义不只在单个难题，而在同一通用系统短期内跨多个专业领域持续产出，并为每项论证生成 Lean 证书。",
    before: "单点突破",
    after: "跨领域批量产出",
    featured: true,
    sources: [
      { title: "Ten advances in mathematics and theoretical computer science", url: "https://openai.com/index/ten-advances-in-mathematics/", type: "官方发布 + 论文" },
    ],
  },
  {
  "id": "math-2026-riemann-bound",
  "domain": "math",
  "date": "2026-08-10",
  "title": "Claude 将黎曼猜想相关无条件下界从 41.6% 推到 67.2%",
  "status": "progress",
  "evidenceLevel": "verified",
  "actor": "Anthropic / 专家数学家",
  "model": "Claude 未发布研究版本",
  "summary": "2026 年 8 月这项工作尚未证明黎曼猜想，而是把位于临界线上的非平凡零点比例下界从 41.6% 提升至 67.2%。两位 Anthropic 数学家检查论文，并提供 Lean 形式化。后续 11 月 20 日的完整证明及 21 日社区核验另列新事件。",
  "impact": "这是一项独立的历史阶段成果，比例改进不代表“猜想已解决 67.2%”。截至 11 月 22 日，档案已补入 Alpöge／Claude 的完整 RH 形式化与社区确认，不能用本条 8 月的未解决状态描述最新进展。",
  "before": "41.6%",
  "after": "67.2%",
  "featured": true,
  "sources": [
    {
      "title": "Learning more about Claude's mathematical capabilities",
      "url": "https://www.anthropic.com/research/riemann-zeta",
      "type": "官方研究 + Lean"
    }
  ]
},
  {
    id: "math-2026-astra-launch",
    domain: "math",
    date: "2026-09-03",
    title: "GPT-6 Astra 将 FrontierMath Tier 4 推至 97.6%",
    status: "benchmark",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "GPT-6 Astra",
    summary: "OpenAI 发布 GPT-6 Astra，并报告其在 FrontierMath Tier 4 v2 上取得 97.6%。官方同时披露 Astra 已用于开放问题研究，而不只是在静态测试集上得分。",
    impact: "研究级数学基准接近饱和，评价重心被迫从“会不会做”转向新颖性、可验证性与真实开放问题。",
    before: "GPT-5.6 Sol：83.0%",
    after: "GPT-6 Astra：97.6%",
    featured: false,
    sources: [
      { title: "GPT-6 Astra: A new generation of intelligence", url: "https://openai.com/index/gpt-6-astra/", type: "官方发布" },
    ],
  },
  {
    id: "math-2026-flt-formalization",
    domain: "math",
    date: "2026-09-04",
    title: "Claude 在 11 天内完成费马大定理的完整形式化",
    status: "formalized",
    evidenceLevel: "verified",
    actor: "Anthropic / Prove2Me",
    model: "约等于 Claude Fable 5.1 的内部模型",
    summary: "多代理系统生成约 1300 万行 Lean，证明 30,300 个定理，并由比较器确认根命题与 Mathlib 中的费马大定理陈述一致。这不是新的数学证明，而是对既有证明的机器可检验形式化。",
    impact: "长期被认为需要多年协作的形式化工程被压缩到两周内，AI 生成证明的验证瓶颈首次出现可规模化路径。",
    before: "预计多年",
    after: "11 天",
    featured: true,
    sources: [
      { title: "Formalizing Fermat's Last Theorem", url: "https://www.anthropic.com/research/formalizing-fermats-last-theorem", type: "官方研究 + Lean" },
    ],
  },
  {
    id: "math-2026-navier-stokes",
    domain: "math",
    date: "2026-09-08",
    title: "OpenAI 宣布给出 Navier–Stokes 千禧年问题候选解",
    status: "review",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "强于 GPT-6 Astra 的内部系统；Astra 参与形式化",
    summary: "OpenAI 发布分析证明与 Lean 形式化，主张构造出由光滑初值在有限时间形成奇点的解。约 10,000 个并发代理参与，Astra 完成后续形式化验证。",
    impact: "如果经独立审阅成立，这是 AI 参与解决千禧年难题的历史节点；在社区完成长期核验前，本档案保留“机构声明 / 待审阅”标记。",
    before: "约 90 年未决",
    after: "候选解 + Lean",
    featured: true,
    sources: [
      { title: "On the Navier–Stokes Millennium Prize Problem", url: "https://openai.com/index/navier-stokes-solution/", type: "官方发布 + 论文 + Lean" },
    ],
  },
  {
    id: "cp-2023-gpt4-codeforces",
    domain: "cp",
    date: "2023-03-14",
    title: "GPT-4 在 Codeforces 仍只处于后 5%",
    status: "benchmark",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "GPT-4",
    summary: "GPT-4 技术报告给出的模拟考试结果显示，其 Codeforces 排名约处于参赛者后 5%。这构成后来能力跃迁最直观的低基线。",
    impact: "三年内从几乎无法参与高水平竞赛，到批量改进人类标准解，变化的速度本身就是里程碑。",
    before: "人类高手主导",
    after: "后 5% 基线",
    featured: false,
    sources: [
      { title: "GPT-4 Technical Report", url: "https://openai.com/research/gpt-4", type: "官方报告" },
    ],
  },
  {
    id: "cp-2024-o1-codeforces",
    domain: "cp",
    date: "2024-09-12",
    title: "o1 跃升至 Codeforces 89 百分位",
    status: "benchmark",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "OpenAI o1",
    summary: "OpenAI 报告 o1 在模拟 Codeforces 竞赛中达到 89 百分位，推理时计算首次把通用模型送入竞赛高手区间。",
    impact: "能力跃迁不再主要依赖记忆代码模板，而来自更长的推理、检验与修正过程。",
    before: "GPT-4：后 5%",
    after: "o1：89 百分位",
    featured: false,
    sources: [
      { title: "Learning to reason with LLMs", url: "https://openai.com/index/learning-to-reason-with-llms/", type: "官方发布" },
    ],
  },
  {
    id: "cp-2025-gemini-icpc",
    domain: "cp",
    date: "2025-09-17",
    title: "Gemini 在 ICPC 世界总决赛达到金牌级",
    status: "benchmark",
    evidenceLevel: "verified",
    actor: "Google DeepMind / ICPC",
    model: "Gemini 2.5 Deep Think",
    summary: "在赛事组织方监督下，Gemini 于同样 5 小时限制中解出 12 题中的 10 题；若与 139 支人类队伍同榜比较，相当于总排名第 2。",
    impact: "模型第一次在现场、同题、同时间限制的顶级大学生编程竞赛中达到金牌水平，并独立解出一道无人队伍通过的题。",
    before: "顶尖人类队伍",
    after: "10 / 12，等效第 2",
    featured: true,
    sources: [
      { title: "Gemini achieves gold-medal level at the ICPC World Finals", url: "https://deepmind.google/blog/gemini-achieves-gold-medal-level-at-the-international-collegiate-programming-contest-world-finals/", type: "官方发布 + 赛事监督" },
    ],
  },
{
  "id": "cp-2026-qoj-list",
  "domain": "cp",
  "date": "2026-09-12",
  "title": "QOJ 的大模型改进题解清单已收录 473 项",
  "status": "community",
  "evidenceLevel": "community",
  "actor": "QOJ / Qingyu / 竞赛社区",
  "model": "GPT-6 Pro、Astra 等（按社区标注）",
  "summary": "站内早期快照记录了 37 项。12 月 16 日重新统计 QOJ 主表，共 473 行题目与题解对照，其中 437 行标注为 Astra。清单跨越 ICPC、IOI、NOI 等赛事，列出原题解和新题解的复杂度与适用条件。",
  "impact": "保留原帖创建日期。表格会继续更新，行数仅反映本次快照。本站选读 Monuments 和 Branch Manager 等题解，未逐条复跑。赛后解法与正式比赛成绩分开记录。",
  "before": "早期快照 37 项",
  "after": "12 月 16 日快照 473 项",
  "featured": true,
  "sources": [
    {"title":"GPT 話你知：Tasks surpassed by LLMs","url":"https://qoj.ac/blog/qingyu/blog/4412","type":"社区清单"},
    {"title":"用户提供的知乎参考长文","url":"https://zhuanlan.zhihu.com/p/2084065887942976363","type":"社区观察"}
  ]
},
  {
    id: "cp-2026-luogu-list",
    domain: "cp",
    date: "2026-09-12",
    title: "洛谷社区整理 13 道国内竞赛“爆标”案例",
    status: "community",
    evidenceLevel: "community",
    actor: "洛谷社区 / chen_zhe",
    model: "GPT 系列",
    summary: "清单覆盖 BJWC、SDOI、CSP-S、NOIP、NOI 与省选，记录模型把多道题的指数或高次复杂度降到更低阶，并附公开做法链接。",
    impact: "AI 的影响从国际赛事基准进入中文竞赛日常：旧题解、数据范围和教学价值都需要重新审视。",
    before: "13 份原标准解",
    after: "13 项更优复杂度",
    featured: false,
    sources: [
      { title: "AI 爆题总结", url: "https://www.luogu.com.cn/discuss/1375198", type: "社区清单" },
    ],
  },
  {
    id: "cp-2026-rikka-lake",
    domain: "cp",
    date: "2026-09-12",
    title: "Rikka with Lake：从 O(n⁴) 降到 O(n)",
    status: "community",
    evidenceLevel: "community",
    actor: "QOJ 社区",
    model: "GPT-6 Pro",
    summary: "针对 XXI Open Cup 小米大奖赛题目，社区记录的模型解法把命题人 O(n⁴) 的标准复杂度降为线性 O(n)。",
    impact: "这不是常数优化，而是四次复杂度到线性的结构性重写，直观展示模型在发现隐藏性质上的能力。",
    before: "O(n⁴)",
    after: "O(n)",
    featured: true,
    sources: [
      { title: "QOJ 汇总与公开题解入口", url: "https://qoj.ac/blog/qingyu/blog/4412", type: "社区题解" },
    ],
  },
  {
    id: "cp-2026-sequence-transform",
    domain: "cp",
    date: "2026-09-12",
    title: "NOI 2025《序列变换》：从平方级到近线性",
    status: "community",
    evidenceLevel: "community",
    actor: "QOJ / 洛谷社区",
    model: "GPT-6 Pro",
    summary: "两份社区清单都记录了这道 NOI 题的复杂度改进：从 O(N²) 降至 O(N + log P)，成为模型重做高规格国家竞赛题的代表案例。",
    impact: "当模型能改写刚结束不久的顶级赛事标准解，题目难度、命题验收与赛后知识沉淀都会受到直接影响。",
    before: "O(N²)",
    after: "O(N + log P)",
    featured: false,
    sources: [
      { title: "QOJ：Tasks surpassed by LLMs", url: "https://qoj.ac/blog/qingyu/blog/4412", type: "社区题解" },
      { title: "洛谷：AI 爆题总结", url: "https://www.luogu.com.cn/discuss/1375198", type: "社区清单" },
    ],
  },
  {
    id: "cp-2026-quad-kingdoms",
    domain: "cp",
    date: "2026-09-12",
    title: "Quad Kingdoms Chess 2：O(nk⁴) 被压到 O(nk)",
    status: "community",
    evidenceLevel: "community",
    actor: "QOJ 社区",
    model: "GPT-6 Pro",
    summary: "模型为第二届 Universal Cup Finals 题目给出 O(nk) 解法，相比命题人 O(nk⁴) 的方案减少三个 k 的因子，并被清单标记为特别优美的改进。",
    impact: "模型不只是暴力搜索更快实现，而是在参数结构上找到了全新的算法表达。",
    before: "O(nk⁴)",
    after: "O(nk)",
    featured: false,
    sources: [
      { title: "QOJ 汇总与公开题解入口", url: "https://qoj.ac/blog/qingyu/blog/4412", type: "社区题解" },
    ],
  },
  {
    id: "math-2026-prime-gaps-186",
    domain: "math",
    date: "2026-09-03",
    title: "GPT-6 Astra 将有界素数间隙纪录推进到 186",
    status: "progress",
    evidenceLevel: "reported",
    actor: "OpenAI",
    model: "GPT-6 Astra",
    summary: "OpenAI 的预印本证明 lim inf(pₙ₊₁ - pₙ) ≤ 186，即存在无穷多对相邻素数的间隔不超过 186。这推进了与孪生素数猜想相关的无条件纪录，但没有证明孪生素数猜想；后者要求把 186 降到 2。",
    impact: "此前的 246 纪录保持约 12 年。新证明把等分布估计、Selberg 筛与数值优化结合起来，并附带 Lean 形式化和 Python/FLINT 数值证书，展示了 AI 参与前沿解析数论的完整工作流。",
    before: "246（保持约 12 年）",
    after: "186（孪生素数目标为 2）",
    featured: true,
    sources: [
      { title: "GPT-6 Astra: A new generation of intelligence", url: "https://openai.com/index/gpt-6-astra/", type: "官方发布" },
      { title: "Improved short gaps between primes", url: "https://cdn.openai.com/pdf/51126fac-1b68-4128-9666-c908bcc16033/short_gaps.pdf", type: "证明预印本" },
      { title: "Prime Gaps at Most 186", url: "https://github.com/openai/PrimeGaps186", type: "Lean + 数值证书" },
    ],
  },
  {
    "id": "math-2026-frontiermath-erdos",
    "domain": "math",
    "date": "2026-09-01",
    "title": "独立测评：Astra 在 68 道 Erdős 开放问题中解出 2 道",
    "status": "benchmark",
    "evidenceLevel": "verified",
    "actor": "Epoch AI",
    "model": "GPT-6 Astra 预发布版",
    "summary": "Epoch 的固定预算测评中，Astra 反驳 #74、证明 #126，获得 2/68（约 3%）。另在更大预算与不同配置的追加尝试中解决 #1、#548、#571；合计五题不是正式测评分数。",
    "impact": "开放问题开始有透明预算与 Lean 终检，研究能力可以独立复核。",
    "before": "其他四个受测模型：0%",
    "after": "固定测评 3%；追加尝试合计五题",
    "featured": false,
    "sources": [
      {
        "title": "Announcing FrontierMath Erdős",
        "url": "https://epoch.ai/latest/announcing-frontiermath-erdos",
        "type": "独立测评 + 公开方法"
      }
    ]
  },
  {
    "id": "math-2026-erdos-sos",
    "domain": "math",
    "date": "2026-09-15",
    "title": "Astra 找到 Erdős–Sós 猜想的简短计数证明",
    "status": "solved",
    "evidenceLevel": "verified",
    "actor": "Epoch AI / David R. Wood / Jay Cummings",
    "model": "GPT-6 Astra",
    "summary": "David R. Wood 发布证明讲解：平均度大于 t−2 的图包含每一棵 t 顶点树。Astra 预发布版在 8 月的追加搜索中发现证明，9 月公开传播，随后 Jay Cummings 给出图解。公开 Lean 仓库通过 Comparator；其对照端点在一个奇偶边界上略弱于经典表述，内部计数引理给出锐界。",
    "impact": "从 1962 年的极值图论名题到可读证明与机器产物，数学家继续把模型生成的论证整理成人类可理解的结构。",
    "before": "1962 年提出的一般情形",
    "after": "计数证明 + Lean + 人类讲解",
    "featured": true,
    "sources": [
      {
        "title": "The Erdős–Sós Theorem",
        "url": "https://arxiv.org/abs/2609.17877",
        "type": "证明预印本"
      },
      {
        "title": "Erdős #548：Lean 证明与端点范围说明",
        "url": "https://github.com/tadamcz/erdos548",
        "type": "Lean + Comparator"
      },
      {
        "title": "Jay Cummings：图解证明",
        "url": "https://arxiv.org/abs/2609.32011",
        "type": "证明预印本"
      }
    ]
  },
  {
    "id": "math-2026-amp-low-degree",
    "domain": "algorithms",
    "date": "2026-09-07",
    "title": "Astra 参与解决增长次数 AMP 等价问题的 Bernoulli 特例",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Zhangsong Li",
    "model": "GPT-6 Astra",
    "summary": "Zhangsong Li 的预印本给出 Gaussian planted-submatrix 模型中增长次数多项式估计的锐下界：固定 λ>0、ρ∈(0,1)，次数 D(n)=o(n^(1/60))。作者称多数论证由 Astra 生成；结论限定在 Bernoulli 秩一模型及该次数范围。",
    "impact": "AI 开始参与统计计算复杂性中的研究证明；人类的战略选择和作者责任仍明确保留。",
    "before": "已有常数次数等价结果",
    "after": "受限增长次数下的精确低次数 MMSE",
    "featured": false,
    "sources": [
      {
        "title": "Almost Sharp Equivalence between Approximate Message Passing and Low-Degree Polynomials",
        "url": "https://arxiv.org/abs/2609.06988",
        "type": "证明预印本"
      }
    ]
  },
  {
    "id": "math-2026-planar-universal-points",
    "domain": "math",
    "date": "2026-09-10",
    "title": "平面图通用点集从二次规模推进到几乎线性",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Taylor Gordon",
    "model": "GPT-6 Astra",
    "summary": "Taylor Gordon 构造 n^(1+o(1)) 大小的点集，使每个 n 顶点平面图都能在其上作无交叉直线绘制，改进此前二次上界。论文明确称 Astra 协助开发构造和证明；所链接的 Lean 产物覆盖早期构造。",
    "impact": "计算几何中的长期规模界被推进，同时留下可检查的排列超模式构造。",
    "before": "二次规模上界",
    "after": "n^(1+o(1))",
    "featured": true,
    "sources": [
      {
        "title": "Almost Linear Universal Point Sets for Planar Graphs",
        "url": "https://arxiv.org/abs/2609.10916",
        "type": "证明预印本"
      }
    ]
  },
  {
    "id": "math-2026-erdos-sos-digraphs",
    "domain": "math",
    "date": "2026-09-10",
    "title": "Astra 给出 Erdős–Sós 的 Eulerian 有向图版本",
    "status": "solved",
    "evidenceLevel": "reported",
    "actor": "Dhruv Mubayi / Jacques Verstraete",
    "model": "GPT-6 Astra",
    "summary": "Dhruv Mubayi 与 Jacques Verstraete 报告：n 顶点 Eulerian 有向图若有多于 (t−1)n 条弧，就包含每一种 t 边定向树，且界对每棵树都锐。图无自环、无重复弧，但允许反向弧。作者明确将证明归于 Astra。",
    "impact": "连有向路径此前也没有这类锐界；新结果把树嵌入推进到受限有向图类。",
    "before": "缺少相应锐界",
    "after": "Eulerian 有向图中的锐树嵌入界",
    "featured": true,
    "sources": [
      {
        "title": "Erdős–Sós for digraphs",
        "url": "https://arxiv.org/abs/2609.10987",
        "type": "证明预印本"
      }
    ]
  },
  {
    "id": "math-2026-liouville-goldbach",
    "domain": "math",
    "date": "2026-09-16",
    "title": "哥德巴赫的 Liouville 类比获得无条件证明",
    "status": "solved",
    "evidenceLevel": "verified",
    "actor": "Captain Sude / 独立审计者",
    "model": "GPT-6 Astra",
    "summary": "公开项目证明每个偶数 N>2 都可写成 a+b，a、b 为正整数且 λ(a)=λ(b)=−1，即两者含有奇数个质因子（计重数）。发布者 Captain Sude 将证明发现归于 Astra；Lean 产物已有独立重编译和公理审计，模型与人类的详细贡献轨迹未完整公开。",
    "impact": "去掉既有结果的 GRH 与“充分大”限制。经典哥德巴赫要求两个加数均为素数，仍然开放。",
    "before": "GRH + 充分大偶数",
    "after": "无条件覆盖所有偶数 N>2",
    "featured": true,
    "sources": [
      {
        "title": "A Goldbach theorem for the Liouville function",
        "url": "https://github.com/CaptainSude/Liouville-Goldbach",
        "type": "论文 + Lean"
      },
      {
        "title": "Independent Audit Bundle",
        "url": "https://github.com/sunnyspot114514/Liouville-Goldbach-audit",
        "type": "独立技术复现"
      },
      {
        "title": "2024 年前置结果",
        "url": "https://arxiv.org/abs/2412.17199",
        "type": "证明预印本"
      }
    ]
  },
  {
    "id": "math-2026-poincare-formalization",
    "domain": "math",
    "date": "2026-09-27",
    "title": "人类与 AI 完成庞加莱猜想的 Lean 形式化",
    "status": "formalized",
    "evidenceLevel": "verified",
    "actor": "Ziyang Qin / Yuan Liao / Ayush Khaitan / Bennett Chow",
    "model": "自动化与 AI 辅助（论文未细分模型贡献）",
    "summary": "Qin、Liao、Khaitan、Chow 发布光滑三维庞加莱定理及 Moise 光滑化的形式化，由此得到拓扑版本。论文固定 v0.1.3 源码，报告端点匹配 Mathlib 陈述且公理闭包仅含标准三公理。自动化辅助用于证明和文字，作者承担数学责任。",
    "impact": "把 Hamilton–Perelman 已有证明及大量前置几何分析转成可机检产物。媒体报道约 470 万行；代码行数是工程规模，结论应依据定理端点、定义与公理审计判断。",
    "before": "已有人类证明，形式化工程庞大",
    "after": "光滑与拓扑版本的 Lean 端点",
    "featured": true,
    "sources": [
      {
        "title": "A Lean Formalization of the Hamilton–Perelman Proof",
        "url": "https://arxiv.org/abs/2609.33842",
        "type": "证明预印本"
      },
      {
        "title": "冻结的 v0.1.3 代码",
        "url": "https://github.com/qinz1yang/differential-geometry/tree/7a48598d35109aa99d1cc678e2724c213cdf4ff3",
        "type": "形式化源码"
      },
      {
        "title": "470 万行报道（用户提供线索）",
        "url": "https://zhuanlan.zhihu.com/p/2087931088555488096",
        "type": "媒体报道"
      }
    ]
  },
  {
    "id": "math-2026-openai-hundred-problems",
    "domain": "math",
    "date": "2026-09-21",
    "title": "OpenAI 声称内部模型已解决 100 多项长期开放问题",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "未公开内部模型（非公开版 GPT-6 Astra）",
    "summary": "OpenAI 公告称，8 月 28 日开始训练的新内部模型在 NS 成果之外已解决横跨数学多数领域的 100 多项长期开放问题，并介绍独立数学与 AI 顾问组。公告未给出完整题单和逐题证明，因此此处记录汇总声明，等待公开材料与独立审阅。",
    "impact": "候选成果规模上升，使审查、数学意义评估和成果公开成为研究流程的核心。内部模型的成果不能直接归到公开 GPT-6 Astra。",
    "before": "单项公开成果",
    "after": "100+ 项机构声明；完整清单未公布",
    "featured": true,
    "sources": [
      {
        "title": "Advisory Group on Mathematics and Artificial Intelligence",
        "url": "https://openai.com/index/advisory-group-on-mathematics-and-ai/",
        "type": "官方公告"
      }
    ]
  },
  {
    "id": "physics-2026-nine-loop-amplitude",
    "domain": "physics",
    "date": "2026-09-25",
    "title": "Claude 完成 N=4 超杨–米尔斯九圈六点散射振幅计算",
    "status": "progress",
    "evidenceLevel": "verified",
    "actor": "Anthropic / Liam Fitzpatrick / Siddharth Mishra-Sharma / Lance Dixon",
    "model": "Claude Fable 5.1 / Claude Science",
    "summary": "Anthropic 公布 Claude Fable 5.1 在 Claude Science 中计算平面 N=4 超杨–米尔斯理论的九圈六粒子 MHV 振幅，采用直接 bootstrap 与 form-factor 路线，Lance Dixon 检查结果。公开数据提供 symbol 与函数；函数层结果仅计算一次，附有额外假设。",
    "impact": "将长期复杂计算推进一个圈阶，展示通用代理组织符号运算与算力完成前沿理论物理工作。该结论限定于平面 N=4 理论和 MHV 六点振幅。",
    "before": "八圈六点振幅",
    "after": "九圈 MHV 六点振幅",
    "featured": true,
    "sources": [
      {
        "title": "Yes, Claude can do Nine Loops",
        "url": "https://www.anthropic.com/research/yes-claude-can-do-nine-loops",
        "type": "官方研究 + 专家回顾"
      },
      {
        "title": "Cosmic9：结果数据及验证范围",
        "url": "https://smsharma.io/cosmic-nine-loops/",
        "type": "计算产物与检查记录"
      }
    ]
  },
  {
    "id": "biology-2026-art-enzyme",
    "domain": "biology",
    "date": "2026-09-23",
    "title": "Claude 发现具有 CRISPR 式重复阵列的 ART 酶系统",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Anthropic 生命科学团队",
    "model": "Claude 多代理（官方未披露具体版本）",
    "summary": "Anthropic 报告约 950 个代理在 21 小时内使用 2.1 亿 token 搜索 DNA 数据，识别噬菌体中与重复序列阵列相关的逆转录酶系统 ART。人类进行实验，初步观察到阵列被表达为不同短 RNA；其主要功能及可编程性尚未确定。",
    "impact": "从序列挖掘和异常发现到实验研究，AI 提出具有新颖性的生物学候选。底层 RT 已见于此前研究，新的发现是系统的关联阵列及辅助蛋白特征。",
    "before": "未表征的基因组关联特征",
    "after": "ART 系统识别 + 初步实验",
    "featured": true,
    "sources": [
      {
        "title": "Claude discovers a novel enzyme system with CRISPR-like repeats",
        "url": "https://www.anthropic.com/news/claude-discovers-novel-enzyme-system",
        "type": "官方研究 + 技术报告入口"
      }
    ]
  },
  {
    "id": "cp-2026-truly-subquadratic-3sum",
    "domain": "algorithms",
    "date": "2026-10-05",
    "title": "Claude 发现真正次二次 3SUM 算法",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Josh Alman / Virginia Vassilevska Williams / Anthropic",
    "model": "Claude 内部研究模型（未披露具体版本）",
    "summary": "多项式大小整数输入获得确定性 O(n^1.9992) 算法；实数版本为 Las Vegas 期望 O(n^1.998)。核心发现归于 Claude，人类作者随后整理、加强和扩展。",
    "impact": "固定常数的指数改进反驳 3SUM 假设；主结果附 Lean 形式化。仍为预印本，渐近突破不代表已有实用竞赛实现。",
    "before": "二次界仅削去次多项式因子",
    "after": "整数 O(n^1.9992)；实数期望 O(n^1.998)",
    "featured": true,
    "sources": [
      {
        "title": "Truly Subquadratic 3SUM and Truly Subcubic APSP",
        "url": "https://arxiv.org/abs/2610.06783",
        "type": "作者预印本"
      },
      {
        "title": "主定理 Lean 形式化与核验范围",
        "url": "https://github.com/anthropics/formal-math/tree/main/3sum-apsp",
        "type": "形式化源码"
      }
    ]
  },
  {
    "id": "cp-2026-minplus-convolution",
    "domain": "algorithms",
    "date": "2026-10-05",
    "title": "min-plus 卷积获得真正次二次复杂度",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Josh Alman / Virginia Vassilevska Williams / Anthropic",
    "model": "Claude 内部研究模型（未披露具体版本）",
    "summary": "同篇论文经已有归约，将一般整数序列的 min-plus 卷积推进到 O(n^(2−δ))，δ>0 为常数，并带来背包等问题的加速。",
    "impact": "卷积假设被反驳，区别于单调或近凸特例；矩阵乘法的指数不能直接套给卷积。公开形式化覆盖主定理，卷积推论的完整形式化范围须单独核对。",
    "before": "接近二次的上界",
    "after": "O(n^(2−δ))，固定 δ>0",
    "featured": true,
    "sources": [
      {
        "title": "Truly Subquadratic 3SUM and Truly Subcubic APSP",
        "url": "https://arxiv.org/abs/2610.06783",
        "type": "作者预印本"
      },
      {
        "title": "主定理 Lean 形式化与核验范围",
        "url": "https://github.com/anthropics/formal-math/tree/main/3sum-apsp",
        "type": "形式化源码"
      }
    ]
  },
  {
    "id": "cp-2026-truly-subcubic-apsp",
    "domain": "algorithms",
    "date": "2026-10-05",
    "title": "APSP 与 min-plus 矩阵乘法突破真正次三次界",
    "status": "progress",
    "evidenceLevel": "reported",
    "actor": "Josh Alman / Virginia Vassilevska Williams / Anthropic",
    "model": "Claude 内部研究模型（未披露具体版本）",
    "summary": "多项式有界整数权重获得确定性 O(n^2.9995) 算法；实数版本为 Las Vegas 期望 O(n^2.998)。",
    "impact": "薄矩阵稀疏输出算法经归约加速多个问题，反驳 APSP 假设；SETH 和 OV 假设不因此被推翻。",
    "before": "三次界仅削去次多项式因子",
    "after": "整数 O(n^2.9995)；实数期望 O(n^2.998)",
    "featured": true,
    "sources": [
      {
        "title": "Truly Subquadratic 3SUM and Truly Subcubic APSP",
        "url": "https://arxiv.org/abs/2610.06783",
        "type": "作者预印本"
      },
      {
        "title": "主定理 Lean 形式化与核验范围",
        "url": "https://github.com/anthropics/formal-math/tree/main/3sum-apsp",
        "type": "形式化源码"
      }
    ]
  },
{
  "id": "cp-2026-openai-ugc",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布 UGC 证明声明与近似困难性结果",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 102 族声称证明唯一博弈猜想：对固定 ε、δ∈(0,1/2)，将 3SAT 多项式时间归约到固定字母表的 Unique Games，区分价值至少 1−ε 与至多 δ 的实例。",
  "impact": "若成立，将重要近似困难性结论从条件性推进为无条件归约。仓库提供 UGC gap 归约的 Lean 范围说明；本次未独立编译或审计证明，按待审阅记录。",
  "before": "唯一博弈猜想（UGC）长期作为近似困难性结论的条件。",
  "after": "声称证明 UGC",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 2026-10-06 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Unique-Games-Theorem-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "成果目录与发布说明",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/102.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "cp-2026-openai-logspace",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 声称证明 L = RL = BPL",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 103 族声称，将多项式时间、对数空间且具有单侧或双侧有界错误的随机判定机，编译为确定性对数空间判定机，并给出显式多项式时间界。",
  "impact": "结果涉及对数空间复杂性类，并非 P = BPP 的证明。当前目录未为该族列出 Lean 链接，本次只核对官方声明，尚未独立验证证明。",
  "before": "随机对数空间计算的一般去随机化是开放问题。",
  "after": "声称 L = RL = BPL",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 2026-10-06 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Exact-Derandomization-of-Logarithmic-Space-L-equals-RL-equals-BPL-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "成果目录与发布说明",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    }
  ]
},
{
  "id": "cp-2026-openai-matrix-nine-fourths",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 声称复数矩阵乘法指数 ω ≤ 2.25",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 107 族声称复数域上的矩阵乘法指数 ω≤9/4，即对每个 ε>0，可用 Oε(n^(9/4+ε)) 次算术运算完成方阵乘法。",
  "impact": "不能直接把 2.25 界推广到任意有限域或位复杂度，也不代表已有竞赛实用实现。Lean 范围说明包含复数域 9/4 界；本次未独立编译或审计。 这是十月的上界记录。11 月 24 日另有任意域 ω = 9/4 的匹配下界与形式化记录；最新结论已单列。",
  "before": "降低一般矩阵乘法的渐近算术指数是长期研究目标。",
  "after": "复数域 ω ≤ 9/4（声明）",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 2026-10-06 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "成果目录与发布说明",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/107.md",
      "type": "形式化说明"
    },
    {
      "title": "11 月 24 日后续结果与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/README.md",
      "type": "后续进展 · 原始日期保留"
    }
  ]
},
{
  "id": "cp-2026-openai-dft",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 声称精确 DFT 突破 n log n 运算界",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 130 族声称对所有长度 n，确定性精确 DFT 可用 O(n(log n)^(1−δ)) 次运算，δ=10^−13。模型允许精确复数运算、不受限系数和给定单位根，并计入标量准备与对数长度索引。",
  "impact": "这是特定算术模型的渐近结果，不能直接等同于浮点 FFT、NTT 或位运算加速。Lean 范围仅覆盖无界长度子序列上的任意小归一化电路成本，不覆盖所有长度的显式幂次节省；未独立验证。 这是十月发布时的结果及核验范围。11 月 24 日新稿将对数指数确定为 1/2，官方 Lean 已列全长度与批量变换上下界，最新进展另列新事件。",
  "before": "经典 FFT 在常见模型中使用 O(n log n) 次运算。",
  "after": "O(n(log n)^(1−10^−13))（声明）",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 2026-10-06 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/An-explicit-power-saving-for-the-exact-discrete-Fourier-transform-September-25-2026/main.pdf",
      "type": "预印本"
    },
    {
      "title": "成果目录与发布说明",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/130.md",
      "type": "形式化说明"
    },
    {
      "title": "11 月 24 日后续结果与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-finite-Fourier-transforms-November-24-2026/README.md",
      "type": "后续进展 · 原始日期保留"
    }
  ]
},
{
  "id": "cp-2026-openai-subset-sum",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 声称最坏情形 Subset Sum 达到 O(2^0.49n)",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 138 族声称在多项式位长输入的 word-RAM 模型中，存在统一经典随机算法，以最坏情形 O(2^0.49n) 时间求解 Subset Sum；每次执行满足时间界，每个输入成功率至少 2/3。",
  "impact": "n 是输入整数个数，允许正整数重复，字长为 O(n+b)，b 为最大输入位长。若成立是指数常数改进；当前目录未为该族列出 Lean 链接，本次未独立验证证明。",
  "before": "经典折半搜索的主指数为 2^(n/2)；多项式因子改进不等于降低指数常数。",
  "after": "随机化 O(2^0.49n)（声明）",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 2026-10-06 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Subset-Sum-in-Time-2-power-0-49n-October-4-2026/subset-sum.pdf",
      "type": "预印本"
    },
    {
      "title": "成果目录与发布说明",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    }
  ]
},
{
  "id": "math-2026-openai-collection",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 公开 722 份手稿、372 个结果家族",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "公开集合按 372 个家族组织 722 份手稿，同一家族可含主结果、伴随论证、推论或替代证明，因此不能等同于 722 个独立难题。",
  "impact": "官方披露约尝试 4,000 个问题，绝大多数成果采用同一流程，平均每项约相当于三小时 ChatGPT Pro 思考计算量。仓库明确各结果核验阶段不同，部分未形式化结果可能有问题；模型归属不推断为已发布型号。",
  "before": "汇总性成果预告",
  "after": "逐项手稿与部分证明产物公开",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 官方发布",
      "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
      "type": "官方发布"
    },
    {
      "title": "仓库说明与生成流程",
      "url": "https://github.com/openai/math",
      "type": "官方仓库"
    }
  ]
},
{
  "id": "math-2026-openai-quasi-riemann",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布准黎曼假设：固定无零半平面证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 003 族。声称 ζ 与所有 Dirichlet L 函数在 Re(s)>7/8 无零（排除 s=1 的极点）。",
  "impact": "涉及素数分布的核心解析工具；未达到黎曼猜想所要求的临界线 1/2。Lean 范围覆盖 7/8 界，论文后续应用不在该范围。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "固定 θ<1 的无零半平面",
  "after": "Re(s)>7/8（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 003 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/003.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-hilbert-tenth-rationals",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布有理数域上的希尔伯特第十问题证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 004 族。声称不存在通用算法，能判定任意整系数多元多项式是否有有理数零点，变量个数属于输入。",
  "impact": "把丢番图方程的算法不可判定性推进到有理数域；不能把已知整数域结论直接当作此结果。当前家族目录未列 Lean 链接。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "有理数解的可判定性问题",
  "after": "声称不可判定",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Hilberts-tenth-problem-over-the-rational-numbers-September-24-2026/main.pdf",
      "type": "预印本"
    },
    {
      "title": "第 004 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "math-2026-openai-bsd-low-corank",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布BSD：低 Selmer 余秩下的完整公式证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 002 族。声称对有理数域上、某个素数 q 的 q 幂 Selmer 群余秩为 0 或 1 的椭圆曲线，证明完整 BSD 首项公式及 Tate–Shafarevich 群有限性。",
  "impact": "这是千禧年问题的重要范围，不能称为一般 BSD 已解决。与第 006 族 Goldfeld 声明结合，目录还声称覆盖每条曲线二次扭曲中的密度一集合。当前家族目录未列 Lean 链接。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "低余秩下完整 BSD 公式",
  "after": "余秩 0/1 的完整公式（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Exact-Birch-Swinnerton-Dyer-Formula-from-Low-Selmer-Corank-October-3-2026/exact-bsd-low-selmer-corank.pdf",
      "type": "预印本"
    },
    {
      "title": "第 002 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "math-2026-openai-hodge-cm-k3",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 的 CM 霍奇猜想声明补充 Lean；K3 相关手稿已撤回",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "第 032 族仍保留复 CM 阿贝尔簇在任意维数、余维的有理霍奇猜想证明声明，并于 10 月 26 日补充 Lean 材料。此前同族的 K3 曲面乘积结论已因依赖论证中的符号错误于 10 月 7 日撤回。",
  "impact": "官方历史记录同时撤回分裂阿贝尔八维簇的 Weil 类、K3 的 Kuga–Satake 对应及 K3 曲面乘积三篇手稿；不能继续将 K3 部分列作有效进展。CM 阿贝尔簇条目未在撤回名单中，Lean 032 的范围为有明确复乘数据的复阿贝尔簇全部有理霍奇类的代数性，不包含论文的 Tate 与标准猜想推论，也不解决一般霍奇猜想。保留 10 月 6 日首发日期，11 月 22 日再次核对；官方另于 10 月 29 日修正 CM 形式化 Comparator 中命名空间分歧；本站未独立验证证明或编译 Lean。",
  "before": "霍奇猜想的重要特殊类别",
  "after": "CM 特例补 Lean / K3 相关声明撤回",
  "featured": false,
  "sources": [
    {
      "title": "CM 阿贝尔簇有理霍奇猜想：现行手稿",
      "url": "https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "官方历史：K3 撤稿、CM 新增形式化及 10 月 29 日比较配置修正",
      "url": "https://github.com/openai/math/blob/main/history.md",
      "type": "撤稿与更新记录"
    },
    {
      "title": "Lean 032：CM 阿贝尔簇的形式化范围",
      "url": "https://github.com/openai/math/blob/main/lean/docs/032.md",
      "type": "形式化说明 · 本站未编译"
    }
  ]
},
{
  "id": "math-2026-openai-pi-exponent",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布π 的无理性指数恰为 2证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 017 族。声称 π 的无理性指数为 2：任意 ε>0，在充分大的分母 q 下，每个有理数 p/q 与 π 的距离至少为 q^(−2−ε)。",
  "impact": "回答 π 能被有理数逼近到何种程度。论文还声称 Flint–Hills 级数收敛；Lean 范围覆盖指数结论，不包含该级数推论。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "π 的有理逼近精度界",
  "after": "无理性指数 2（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-irrationality-exponent-of-pi-is-2-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 017 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/017.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-catalan",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Catalan 常数的无理性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 005 族。声称 Catalan 常数 G=Σ(j≥0)(−1)^j/(2j+1)^2 为无理数。",
  "impact": "表述易懂、结论明确的常数算术代表。Lean 范围说明覆盖无理性主结论；该声明不涉及超越性。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "经典常数的无理性问题",
  "after": "声称 G 为无理数",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Catalans-constant-is-irrational-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 005 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/005.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-chowla-two-point",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布二点 Chowla：普通平均下的消去证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 007 族。声称 Liouville 函数在固定非成比例仿射形式对上的相关和为 O(X/(log X)^c)，c>0 为绝对常数；并给出带明确非伪装性条件的修正二元 Elliott 结论。",
  "impact": "普通平均与对数加权平均是不同结论；这里也不是所有阶数的 Chowla 猜想。Lean 范围说明包含二点相关与带条件的 Elliott 消去。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "乘法函数的二点相关问题",
  "after": "普通平均二点消去（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf",
      "type": "预印本"
    },
    {
      "title": "第 007 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/007.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-kakeya-3d-4d",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Kakeya：三维极大函数与四维维数证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 074 族。声称证明三维 Kakeya 极大函数猜想，以及四维 Kakeya 集的 Hausdorff 维数为 4。",
  "impact": "每个方向都包含单位线段的集合可以有多小，是调和分析与几何的核心问题。三维极大估计与四维维数结论应分开理解，不能推广为所有维数已解决。当前家族目录未列 Lean 链接。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
  "before": "三维极大估计 / 四维维数问题",
  "after": "三维极大 / 四维满维（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Kakeya-maximal-conjecture-in-three-dimensions-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 074 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "physics-2026-openai-diluted-spin-glass",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布稀疏自旋玻璃的 Mézard–Parisi 公式证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 221 族。声称在满足 Panchenko–Talagrand 分解、独立性、可积性和正性条件的稀疏偶数阶 Ising 模型中，极限自由能等于有限深度层级试探泛函的下确界。",
  "impact": "统计物理中将腔方法预测转为严格定理的代表，不能推广至任意自旋玻璃。Lean 范围文档列出上述模型类下的变分等式。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "稀疏无序系统的自由能公式",
  "after": "层级腔方法公式（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Mezard-Parisi-formula-for-diluted-spin-glasses-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 221 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/221.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-anderson",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布Anderson 模型的局域化与离域化证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 261 族。声称对独立均匀格点势的 Anderson 模型，二维任意正无序强度下几乎必然为纯点谱；固定 d≥3 时，足够弱无序在某固定开区间内具有纯绝对连续谱且谱权重非零。",
  "impact": "关联无序介质中的量子输运。Lean 文档仅识别二维算子的几乎必然谱集合，不证明纯点谱类型，也不覆盖高维离域化。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "二维 / 高维无序系统的谱类型",
  "after": "纯点谱 / 弱无序绝对连续谱（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Pure-Point-Spectrum-for-the-Two-Dimensional-Anderson-Model-at-Every-Positive-Disorder-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 261 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/261.md",
      "type": "形式化说明"
    },
    {
      "title": "高维弱无序绝对连续谱论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Absolutely-Continuous-Spectrum-for-Weak-Disorder-Anderson-Models-in-Dimensions-at-Least-Three-September-23-2026/paper.pdf",
      "type": "预印本"
    }
  ]
},
{
  "id": "physics-2026-openai-area-law",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布二维有能隙量子系统的面积律证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 265 族。声称对有限方格子诱导区域上的有限程 Hamiltonian，仅在统一的全系统谱隙及局域相互作用界等条件下，唯一基态满足纠缠熵面积律。",
  "impact": "说明基态纠缠随边界而非体积增长；同族另有方格子基态的多项式键维 PEPS 近似声明。适用对象限于论文模型与假设；本次未找到对应 Lean 范围文档。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "二维有隙系统的纠缠控制",
  "after": "唯一基态面积律（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-two-dimensional-area-law-from-a-global-spectral-gap-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 265 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "physics-2026-openai-haldane-gap",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布自旋 1 Heisenberg 链的 Haldane 能隙证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 268 族。声称纯反铁磁自旋 1 Heisenberg 链在偶数长度周期环上，谱隙随系统增长仍有统一正下界。",
  "impact": "凝聚态量子自旋链的代表问题；奇数开链的伴随结果另带端点场 h=3/5，不能混为无边界条件的一般结论。本次未找到对应 Lean 范围文档。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "纯自旋 1 链的统一能隙问题",
  "after": "周期偶数链统一正谱隙（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-periodic-spin-one-Haldane-gap-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 268 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "physics-2026-openai-laughlin-gap",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布Laughlin 能隙与弱标量无序稳定性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 269 族。声称在球面、填充率 1/3 的费米子完整 V₁ 相互作用模型中存在统一 Laughlin 谱隙，并在足够弱的最低 Landau 能级投影标量单体势下保持有隙。",
  "impact": "关联分数量子霍尔态的稳定性。Lean 范围包含未扰动能隙与 Fock 空间不等式，未包含投影单体势下的稳定性或扰动后基态唯一性；不等同于所有相互作用模型均已解决。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "分数量子霍尔模型的统一能隙",
  "after": "球面 V₁ 能隙与稳定性（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Uniform-Stability-of-the-Spherical-Laughlin-Gap-October-5-2026/uniform-stability-spherical-laughlin-gap.pdf",
      "type": "预印本"
    },
    {
      "title": "第 269 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/269.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-heisenberg-magnetization",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布量子 Heisenberg 铁磁体的自发磁化与 Bloch 定律证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 271 族。声称三维有限程铁磁耦合模型满足带精确系数的 Bloch T^(3/2) 定律；同族还声称 d≥3 最近邻模型在任意正量子自旋下存在低温自发磁化。",
  "impact": "热力学极限先于零场导数和低温极限。Lean 文档覆盖最近邻模型的低温自发磁化及无限体积动力学，不列 Bloch 定律或晶格修正。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "量子铁磁有序的严格论证",
  "after": "自发磁化 / Bloch 定律（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Blochs-Law-for-Finite-Range-Heisenberg-Ferromagnets-in-Three-Dimensions-October-5-2026/bloch-law-heisenberg.pdf",
      "type": "预印本"
    },
    {
      "title": "第 271 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/271.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-entropy-photon-number",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布玻色量子输入的熵光子数不等式证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 273 族。声称两路独立、有限能量、有限模数的玻色输入经过分束器混合后，输出熵光子数不小于输入的透射率加权平均；每路内部允许模间纠缠。",
  "impact": "量子光学与通信理论的代表不等式。Lean 范围覆盖该不等式，不包含论文中的热衰减信道最小输出熵与广播容量推论。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "量子光学中的熵不等式",
  "after": "熵光子数下界（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-entropy-photon-number-inequality-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 273 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/273.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-vlasov-maxwell",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布三维相对论 Vlasov–Maxwell 方程的大数据全局光滑性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 362 族。声称三维单物种相对论 Vlasov–Maxwell 系统对允许的大初值具有全局存在唯一性，解在每个有限时间区间保持光滑。",
  "impact": "描述带电粒子分布与电磁场的耦合。初始粒子密度要求紧支撑，场要求有限能量和各阶导数有界；不能推广为任意物种或任意初值。本次未找到对应 Lean 范围文档。 本次未独立验证数学证明或编译 Lean；这是理论声明，不是实验发现。",
  "before": "等离子体动理学方程的大初值问题",
  "after": "单物种全局光滑解（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Global-classical-solutions-of-the-three-dimensional-relativistic-Vlasov-Maxwell-system-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 362 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "math-2026-openai-falconer",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布所有维数的 Falconer 距离猜想证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 073 族。对 d≥2，声称 Hausdorff 维数大于 d/2 的紧集，其距离集具有正 Lebesgue 测度。",
  "impact": "将分形维数与距离集大小联系起来。Lean 范围文档列出全维数结论。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "分形集合的距离集阈值",
  "after": "维数 > d/2 即正测度（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Falconer-distance-conjecture-in-all-dimensions-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 073 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/073.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-hilbert-sixteenth",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布希尔伯特第十六问题的极限环统一界证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 143 族。声称实平面多项式向量场的孤立周期轨道数，有仅依赖次数的有限上界；五次 Liénard 系统的精确最大值为 2。",
  "impact": "这里只涉及极限环统一有界部分，不称整个希尔伯特第十六问题已解决。Lean 文档仅覆盖五次 Liénard 系统的精确两环结论，不覆盖一般次数的统一界。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "按次数控制极限环数量",
  "after": "统一有限界（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/uniform-bounds-for-planar-polynomial-limit-cycles-September-24-2026/uniform-bounds-for-planar-polynomial-limit-cycles-September-24-2026.pdf",
      "type": "预印本"
    },
    {
      "title": "第 143 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/143.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-plane-coloring",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布欧氏平面不能用五种颜色正确着色证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 158 族。声称任意五色平面着色都存在距离为 1 的同色点对，无需可测性或连续性假设；结合七色上界，色数只能为 6 或 7。",
  "impact": "推进 Hadwiger–Nelson 问题，但没有确定色数究竟是 6 还是 7。Lean 文档列出五色不可能与七色可行两端结论。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "平面单位距离图的色数",
  "after": "声称 6 ≤ χ(R²) ≤ 7",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 158 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/158.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-erdos-reciprocal",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Erdős 倒数和猜想与等差数列界证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 159 族。声称每个倒数和发散的正整数集合，都含任意有限长度的非平凡等差数列；论文还给出无等差数列子集规模的定量上界。",
  "impact": "Lean 文档覆盖倒数和推论，不覆盖论文的定量 Szemerédi 上界。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "稀疏整数集中的等差结构",
  "after": "倒数和发散推出任意长数列（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Quasipolynomial-Bounds-for-Arithmetic-Progressions-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 159 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/159.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-sidorenko",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Sidorenko 猜想的反例证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 161 族。声称一个 35 顶点、66 边的连通二部图 H，在某有限宿主图 G 中满足 t(H,G)<t(K₂,G)^66，反驳 Sidorenko 猜想。",
  "impact": "这里是同态密度，不是诱导子图频率。Lean 文档覆盖该有限图反例，未覆盖同族 forcing 猜想推论。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "二部图同态密度下界猜想",
  "after": "固定二部图反例（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-counterexample-to-Sidorenkos-conjecture-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 161 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/161.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "cp-2026-openai-integer-multiplication",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布整数乘法突破 n log n 位复杂度证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 109 族。声称在固定有限字母表、多带图灵机模型中，对所有长度 n，两个 n 位整数可用确定性最坏时间 O(n(log n)^(1−κ)) 相乘，κ=2^−182。",
  "impact": "与此前精确复数 DFT 的算术模型不同，这是位复杂度声明；指数节省极小，不意味着实用速度改进。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。 这是十月发布时的上界及范围记录。11 月 24 日新稿将统一上界加强至 n(1+log n)^(1/2+o(1))，并附乘法上界与 Weak ETH 条件下界的 Lean 材料，另列新事件。",
  "before": "整数乘法 n log n 最优性猜想",
  "after": "低于 n log n 的位复杂度（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Integer-multiplication-below-n-log-n-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 109 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "11 月 24 日后续结果与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/The-logarithmic-exponent-of-integer-multiplication-on-tapes-November-24-2026/README.md",
      "type": "后续进展 · 原始日期保留"
    }
  ]
},
{
  "id": "cp-2026-openai-general-matching",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布一般图的近线性精确最大匹配证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 120 族。声称对任意简单无向图，以 (n+m)^(1+o(1)) word 时间找到最大基数匹配，成功率至少 2/3，时间界在每条计算路径成立。",
  "impact": "是精确基数目标，算法仍随机；不能扩写成任意加权匹配或确定性近线性算法。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "一般图精确最大基数匹配",
  "after": "随机化近线性时间（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Almost-Linear-Time-Maximum-Cardinality-Matching-in-Sparse-General-Graphs-September-24-2026/main.pdf",
      "type": "预印本"
    },
    {
      "title": "第 120 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "cp-2026-openai-edit-distance",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布编辑距离的近线性近似方案证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 121 族。声称对固定有理 ε∈(0,1)，单位代价编辑距离可在期望 N^(1+o(1)) 时间内取得 (1+ε) 近似，成功率至少 2/3，N 为两串总长。",
  "impact": "字母用多项式有界整数表示；不是近线性精确编辑距离，时间为期望界。Lean 文档列出该近似比、成功率与期望工作量范围。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "高精度编辑距离近似",
  "after": "固定精度随机化近线性（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/An-Almost-Linear-Approximation-Scheme-for-Edit-Distance-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 121 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/121.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "cp-2026-openai-three-machine-scheduling",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布三台相同机器上的单位任务最优调度证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 124 族。声称在三台相同并行机器上，任意无环前置约束的不可抢占单位长度任务，可以确定性多项式时间最小化完工时间并构造最优调度。",
  "impact": "限制为三台机器和单位任务，不能推广至任意机器数、任务时长或带权调度。Lean 文档覆盖最优构造及截止时间可行性。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "三机单位任务前置约束调度",
  "after": "确定性多项式时间（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-polynomial-time-algorithm-for-three-machine-unit-job-scheduling-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 124 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/124.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "cp-2026-openai-shortest-superstring",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布最短公共超串的二倍近似证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 128 族。声称对显式编码的有限字符串族，存在确定性多项式时间算法，构造包含每条输入为连续子串的公共超串，长度至多最优值的两倍。",
  "impact": "超串要求连续子串，不能与最短公共超序列混淆。运行时间按完整输入位长计，近似比按符号长度计；Lean 文档列出该结论。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "最短公共超串近似比",
  "after": "确定性 2-近似（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-Polynomial-Time-2-Approximation-for-Shortest-Common-Superstring-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 128 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/128.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "cp-2026-openai-finite-field-factorization",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布素数有限域多项式的确定性分解证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 142 族。声称对二进制给定素数 p 上的任意非零稠密 n 次多项式，能以关于 (n+1)log p 的多项式位复杂度完成含重数的因式分解。",
  "impact": "声明无需随机性、GRH、整数分解或原根 oracle；讨论的是素数域多项式分解，不是整数因数分解。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "有限域分解的无条件去随机化",
  "after": "确定性多项式位复杂度（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Deterministic-Polynomial-Factorization-over-Prime-Fields-October-4-2026/Deterministic-Polynomial-Factorization-over-Prime-Fields.pdf",
      "type": "预印本"
    },
    {
      "title": "第 142 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "physics-2026-openai-kerr-censorship",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布Kerr 附近的局部强宇宙监督证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 264 族。声称在固定旋转次极端 Kerr 桥的加权光滑邻域内，一稠密 Gδ 类真空初值的最大整体双曲发展，不能向未来作连续非退化且弱联络局部平方可积的延拓。",
  "impact": "限于双端渐近平坦初值、近 Kerr 邻域和指定延拓正则性；不是所有时空上的一般强宇宙监督。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "旋转黑洞附近的时空可延拓性",
  "after": "近 Kerr 的泛型不可延拓（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Generic-Future-Inextendibility-with-Square-Integrable-Connection-Near-a-Fixed-Kerr-Spacetime-September-23-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 264 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "physics-2026-openai-bose-condensation",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布稀薄硬球气体的正温度玻色凝聚证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 267 族。声称三维硬球气体在固定排斥距离和足够低固定密度下，存在与体积无关的正温度，使精确正则 Gibbs 态在热力学极限具有正凝聚比例；同族还有零温量子耗尽结果。",
  "impact": "热力学极限与稀薄极限顺序重要。Lean 文档仅覆盖稀薄硬球气体的基态凝聚，不覆盖正温度凝聚或量子耗尽主张。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "相互作用玻色气体的严格凝聚",
  "after": "正温度凝聚（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Bose-Einstein-condensation-at-positive-temperature-in-the-dilute-hard-sphere-gas-October-5-2026/positive-temperature-hard-spheres.pdf",
      "type": "预印本"
    },
    {
      "title": "第 267 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 形式化范围（未独立复核）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/267.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-bfss-bound-state",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布BFSS 模型的唯一阈值束缚态证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 270 族。声称未形变相对 SU(N) BFSS 模型对每个有限 N≥2 恰有一个可归一化零能态；另有 SU(2) 无穷多个正能束缚态的伴随声明。",
  "impact": "这是指定 BFSS Hamiltonian 的谱理论声明，不是 M 理论的实验验证，也不自动处理大 N 极限。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
  "before": "矩阵量子力学的阈值束缚态猜想",
  "after": "有限 N 唯一零能态（声明）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-unique-threshold-bound-state-of-the-SU-N-BFSS-model-September-24-2026/paper.pdf",
      "type": "预印本"
    },
    {
      "title": "第 270 族及伴随手稿目录",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "math-2026-koethe-counterexample",
  "domain": "math",
  "date": "2026-09-07",
  "title": "GPT-6 Astra 给出 Köthe 猜想反例，作者公布论文与 Lean 产物",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Tom Adamczewski / Bernhard Böhmler / Rene Marczinzik / Epoch AI",
  "model": "GPT-6 Astra（预发布）",
  "summary": "Epoch AI 评估中的模型自主找到幂零环相关反例；三位作者随后发表反驳 Köthe 猜想及 Rowen 问题的论文。日期采用 arXiv 首次提交日，不主张发现或公开优先权。",
  "impact": "仓库机检覆盖 Krempa 矩阵形式的否定；从原始猜想到矩阵形式的标准归约没有在该仓库形式化。作者论文处理原始表述，需分别审阅。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "1930 年提出的环论猜想",
  "after": "反例论文 + 形式化产物",
  "featured": false,
  "sources": [
    {
      "title": "作者论文",
      "url": "https://arxiv.org/abs/2609.07996",
      "type": "预印本"
    },
    {
      "title": "作者仓库与核验边界",
      "url": "https://github.com/tadamcz/koethe",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-smale-mean-value",
  "domain": "math",
  "date": "2026-10-07",
  "title": "GPT-6 Astra 公布 Smale 均值猜想 K = 1 的形式化反例声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Tom Adamczewski / Epoch AI",
  "model": "GPT-6 Astra（预发布）",
  "summary": "作者仓库报告模型在 2026 年 9 月自主找到复多项式反例，使常数 K = 1 的均值不等式对所有临界点均失败。当前未核实首次公开的具体日，卡片日期为本次核对日。",
  "impact": "仓库报告 Comparator 和 CI 通过，仅用标准公理；同时明确尚无人类专家深入数学审阅。反例不否定已知 K = 4 定理，也不否定已核验的低次数情形。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "Smale 均值猜想 K = 1",
  "after": "机检反例声明，专家审阅待完成",
  "featured": false,
  "sources": [
    {
      "title": "作者仓库",
      "url": "https://github.com/tadamcz/mean-value-problem",
      "type": "原始产物"
    },
    {
      "title": "来源与审阅元数据",
      "url": "https://github.com/tadamcz/mean-value-problem/blob/main/formalization.yaml",
      "type": "作者说明"
    }
  ]
},
{
  "id": "math-2026-critical-percolation",
  "domain": "math",
  "date": "2026-10-07",
  "title": "Anthropic 公布全维格点临界键渗流无无限簇的候选证明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Anthropic / Justin Leder",
  "model": "Claude（公开说明未指定版本）",
  "summary": "保留的公开源码声称最近邻 Bernoulli 键渗流在 Z^d、d ≥ 2 满足 θ(p_c) = 0，补足此前未决维度。采用固定提交链接；卡片日期为本次核对日，不把提交时间等同公开时间。",
  "impact": "作者说明报告 Lean / Comparator 检查，并明确尚无独立专家审稿。限于指定格点的键渗流，不能直接扩展到站点渗流、任意图或定量临界指数；形式化陈述与经典问题的对应仍需审查。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "格点临界渗流剩余维度",
  "after": "全维无无限簇（声明）",
  "featured": false,
  "sources": [
    {
      "title": "固定版本原始源码及说明",
      "url": "https://github.com/anthropics/formal-math/tree/795efb86f191735c5481675763537cfb4ff37e55/percolation",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-gromov-volume-growth",
  "domain": "math",
  "date": "2026-08-14",
  "title": "AI 辅助证明 Gromov 正标量曲率体积增长问题",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Gioacchino Antonelli",
  "model": "GPT-5.6 Sol / Ultra",
  "summary": "作者论文在 Ric ≥ 0、Scal ≥ 1 的完备 n 维黎曼流形上证明 Vol B_R(p) ≤ C(n) R^(n−2)，回答 Gromov 的体积增长问题，并推广至正中间曲率。",
  "impact": "论文披露模型提出中心归纳策略，作者指导研究并改造证明；中间曲率推广是作者贡献。同一问题另有 Jian Ge 独立方法，不能称为 AI 独占或首次解决。此条没有公开 Lean 核验依据。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "Gromov 体积增长问题",
  "after": "带明确曲率假设的体积上界",
  "featured": false,
  "sources": [
    {
      "title": "原始论文及 AI 工具披露",
      "url": "https://arxiv.org/html/2608.14507v1",
      "type": "预印本"
    }
  ]
},
{
  "id": "algorithms-2026-strong-pr",
  "domain": "algorithms",
  "date": "2026-09-09",
  "title": "强 Papadimitriou–Ratajczak 猜想发布 Lean 候选证明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Lech Mazur / ProofAtlas",
  "model": "OpenAI Codex / GPT-6 Pro",
  "summary": "公开论文与形式化产物声称每个有限简单三连通平面图都存在保持指定嵌入与外面的凸贪心直线绘图，可用于几何路由理论。",
  "impact": "发布页记录 Lean 构建通过，同时明确未获 ProofAtlas accepted-result 状态，独立陈述对应审阅、专家评议和无关团队复现尚缺。存在性结论不自动给出多项式时间构造算法。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "凸贪心绘图存在性猜想",
  "after": "论文 + Lean 存在性候选证明",
  "featured": false,
  "sources": [
    {
      "title": "作者授权发布、陈述及检查记录",
      "url": "https://www.proofatlas.ai/formalizations/strong-papadimitriou-ratajczak-conjecture/",
      "type": "原始发布"
    }
  ]
},
{
  "id": "physics-2026-smooth-forced-euler",
  "domain": "physics",
  "date": "2026-09-07",
  "title": "AI 辅助构造光滑外力下三维 Euler 有限时爆破",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Levent Alpöge / Tristan Buckmaster",
  "model": "Claude（Lean 代码，作者指导）",
  "summary": "NYU 报告团队于 9 月 7 日公布光滑有限能量初值与时空光滑外力下的三维不可压 Euler 爆破解；伴随工作处理平面无黏 Boussinesq 系统。",
  "impact": "Euler 仓库报告标准公理下完整形式化，Lean 代码及可信陈述文件由 Claude 在 Alpöge 指导下编写，作者阅读陈述核对。保留光滑外力这一条件，不能写成无外力 Euler 或 Navier–Stokes 千禧难题已解决。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "外力正则性限制下的流体爆破",
  "after": "时空光滑外力爆破构造",
  "featured": false,
  "sources": [
    {
      "title": "NYU 官方报道（9 月 14 日）",
      "url": "https://cims.nyu.edu/dynamic/news/1528/",
      "type": "机构发布"
    },
    {
      "title": "Euler 形式化与作者分工",
      "url": "https://github.com/tristanbuckmaster/fluid_lean/tree/main/euler-blowup",
      "type": "原始产物"
    },
    {
      "title": "Boussinesq 伴随形式化",
      "url": "https://github.com/tristanbuckmaster/fluid_lean/tree/main/boussinesq-blowup",
      "type": "原始产物"
    }
  ]
},
{
  "id": "physics-2026-smooth-forced-ipm",
  "domain": "physics",
  "date": "2026-09-15",
  "title": "AI 辅助将 IPM 爆破推进到一致时空光滑外力",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Levent Alpöge / Tristan Buckmaster / Matei P. Coiculescu",
  "model": "LLM（本条原始摘要未指定型号）",
  "summary": "论文在二维环面 IPM 方程中构造光滑奇初始密度及一致时空光滑奇外力，使密度梯度、速度空间梯度在有限时间发散；摘要注明 LLM 辅助及 Lean 形式化。",
  "impact": "密度本身仍在每个 C^η（0 ≤ η < 1）中收敛。此条是指定带外力 IPM 的正则性结果；不将 Euler/Boussinesq 仓库当作本条 IPM 定理的独立形式化证据。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "空间光滑外力下的 IPM 爆破",
  "after": "一致时空光滑外力爆破",
  "featured": false,
  "sources": [
    {
      "title": "作者原始论文",
      "url": "https://arxiv.org/abs/2609.16470",
      "type": "预印本"
    }
  ]
},
{
  "id": "physics-2026-pinn-euler-profile",
  "domain": "physics",
  "date": "2026-09-09",
  "title": "Caltech 用 PINN 寻找无外力 Euler 候选奇异剖面",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Adarsh Ganeshram / Valentin Duruisseaux / Anima Anandkumar",
  "model": "物理信息神经网络（PINN）",
  "summary": "论文用 PINN 找到三维全空间 Euler 的近似自相似奇异剖面，配合样条认证与非线性稳定性分析框架；9 月 24 日修订版摘要仍将其称为奇异性的证据。",
  "impact": "非线性稳定性分析仍归结到一组需要验证的显式估计与常数。这是候选剖面和证明框架的实质推进，不能据此宣称无外力 Euler 有限时爆破已经证明。 本次核对公开材料，未独立验证数学证明或编译 Lean。",
  "before": "神经网络数值候选",
  "after": "近似剖面认证 + 稳定性框架",
  "featured": false,
  "sources": [
    {
      "title": "作者论文（含修订历史）",
      "url": "https://arxiv.org/abs/2609.10867",
      "type": "预印本"
    },
    {
      "title": "伴随稳定性框架",
      "url": "https://arxiv.org/abs/2609.10860",
      "type": "预印本"
    }
  ]
},
{
  "id": "math-2026-erdos-728",
  "domain": "math",
  "date": "2026-01-12",
  "title": "GPT-5.2 与 Aristotle 解决 Erdős #728 的阶乘整除问题",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Kevin Barreto / Nat Sothanaphan / 社区参与者",
  "model": "GPT-5.2 Pro / Harmonic Aristotle",
  "summary": "模型组合生成 Lean 证明，人类整理为论文：在排除退化取值后，阶乘整除条件存在无限多组具有指定对数级间隙的解。日期采用解释论文首投日，社区在此前已公布产物。",
  "impact": "论文称近乎自主解决，但过程包含问题解释反馈、运行组织与人类审阅；不将所有 Erdős 问题的 AI 解答都视为新结果，也不声称排除了所有既有文献。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "Erdős #728 未决表述",
  "after": "Lean 证明 + 人类解释论文",
  "featured": false,
  "sources": [
    {
      "title": "原始解释论文",
      "url": "https://arxiv.org/abs/2601.07421",
      "type": "预印本"
    },
    {
      "title": "操作者的过程回顾",
      "url": "https://www.erdosproblems.com/forum/thread/blog%3A2",
      "type": "作者说明"
    }
  ]
},
{
  "id": "math-2026-gauss-sphere-packing",
  "domain": "math",
  "date": "2026-04-25",
  "title": "Gauss 协助完成八维球堆积定理的 Lean 形式化",
  "status": "formalized",
  "evidenceLevel": "reported",
  "actor": "球堆积形式化团队 / Math, Inc.",
  "model": "Gauss",
  "summary": "团队论文报告八维结果于 2 月完成形式验证，Gauss 承担最后阶段；Math, Inc. 另报告二十四维 Leech 格情形的自动形式化。卡片日期采用团队论文首投日，完成月份与公开论文日期分开。",
  "impact": "这是 Viazovska 及合作者既有定理的形式化，不是 AI 首次解决球堆积。二十四维依据公司及代码发布，不能说团队八维论文独立覆盖全部二十四维工作；项目仍有后续目标。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "2016 年人类定理",
  "after": "AI 辅助形式化",
  "featured": false,
  "sources": [
    {
      "title": "团队论文（修订标题为 Progress）",
      "url": "https://arxiv.org/abs/2604.23468",
      "type": "预印本"
    },
    {
      "title": "公司发布与范围",
      "url": "https://www.math.inc/sphere-packing",
      "type": "机构发布"
    },
    {
      "title": "形式化源码",
      "url": "https://github.com/math-inc/Sphere-Packing-Lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-anderson-quasi-complete",
  "domain": "math",
  "date": "2026-04-04",
  "title": "Rethlas / Archon 给出 Anderson 弱拟完备环问题的反例",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Haocheng Ju、Guoxiong Gao 等 / 北京大学与合作者",
  "model": "Rethlas / Archon",
  "summary": "论文报告非形式推理与 Lean 代理协作，构造弱拟完备但不拟完备的 Noether 局部环，否定 2014 年 Problem 8a。",
  "impact": "保留具体交换代数问题，避免与物理 Anderson 模型混淆。作者报告极少人工干预和自动形式化；可信陈述、定义与原问题的对应仍应单独审阅。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "弱拟完备是否推出拟完备",
  "after": "反例 + Lean 形式化",
  "featured": false,
  "sources": [
    {
      "title": "框架及结果原始论文",
      "url": "https://arxiv.org/abs/2604.03789",
      "type": "预印本"
    },
    {
      "title": "作者形式化仓库",
      "url": "https://github.com/frenzymath/Anderson-Conjecture",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-alphaproof-nexus-research",
  "domain": "math",
  "date": "2026-05-21",
  "title": "AlphaProof Nexus 报告解决 9 个 Erdős 开放问题",
  "status": "progress",
  "evidenceLevel": "reported",
  "actor": "Google DeepMind / George Tsoukalas、Swarat Chaudhuri 等",
  "model": "Gemini 3.1 Pro / AlphaProof Nexus / AlphaProof",
  "summary": "原始论文报告在 353 个形式化 Erdős 开放问题中解决 9 个，并证明 492 个 OEIS 猜想中的 44 个；团队说明逐项审查形式陈述是否忠实对应问题。",
  "impact": "这是研究开放问题评估，不是算法竞赛成绩。分母来自特定时点的形式化题集，不代表任意研究问题的成功率；不能把 44 个序列猜想全部视为同等级重大难题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "研究级形式证明搜索",
  "after": "开放问题机检产物集",
  "featured": false,
  "sources": [
    {
      "title": "原始论文及方法",
      "url": "https://arxiv.org/abs/2605.22763",
      "type": "预印本"
    },
    {
      "title": "公开结果",
      "url": "https://github.com/google-deepmind/alphaproof-nexus-results",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-cycle-double-cover",
  "domain": "math",
  "date": "2026-07-17",
  "title": "OpenAI 的循环双覆盖证明获得专家解释论文",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI / Sang-il Oum",
  "model": "GPT-5.6（据解释论文归属）",
  "summary": "OpenAI 公布每个无桥图都存在循环双覆盖的证明，即每条边恰被所选循环覆盖两次；Sang-il Oum 随后给出修改和解释。日期采用解释论文首投日，不冒充 OpenAI 首次宣布日。",
  "impact": "已有领域专家的具体解释文献，证据比单一模型输出更充分；不据此声称所有更强循环覆盖或图嵌入猜想一并解决，也未核实本条的独立 Lean 产物。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "循环双覆盖猜想",
  "after": "模型证明 + 专家解释",
  "featured": false,
  "sources": [
    {
      "title": "OpenAI 原始证明",
      "url": "https://cdn.openai.com/pdf/04d1d1e4-bc75-476a-97cf-49055cd98d31/cdc_proof.pdf",
      "type": "证明手稿"
    },
    {
      "title": "Sang-il Oum 解释论文",
      "url": "https://arxiv.org/abs/2607.16356",
      "type": "预印本"
    }
  ]
},
{
  "id": "math-2026-sendov-conjecture",
  "domain": "math",
  "date": "2026-08-05",
  "title": "AI 辅助 Sendov 猜想发布全次数证明及 Lean 包",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Lech Mazur / ProofAtlas",
  "model": "GPT-5.6 Pro",
  "summary": "公开包声称复多项式次数至少为 2、所有根在闭单位圆盘时，每个根距某个导数零点不超过 1，覆盖全部次数。",
  "impact": "发布页记录 Lean 通过；后续 9 月状态说明援引 Tao 的解释将数学目标记为 resolved，但原包 accepted-result 仍待完成，且 Lean 不是手稿和补充 Python 的逐行核验。保留不同审阅层次。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "Sendov 猜想全次数情形",
  "after": "论文与 Lean 发布",
  "featured": false,
  "sources": [
    {
      "title": "8 月 5 日原始包及后续状态",
      "url": "https://www.proofatlas.ai/formalizations/sendov-conjecture/",
      "type": "作者授权发布"
    }
  ]
},
{
  "id": "algorithms-2026-zero-order-oracle-bound",
  "domain": "algorithms",
  "date": "2026-07-14",
  "title": "AI 辅助将确定性零阶凸优化查询下界推至近二次",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Phillip Kerger",
  "model": "GPT-5.6 Sol Pro",
  "summary": "只允许查询精确函数值时，对 d 维球上凸 Lipschitz 优化，在精度 Θ(d^(−1/2)) 证明 Ω(d²/log(d+1)) 查询下界，缩小与既有上界的差距。",
  "impact": "这是确定性、精确值预言机模型的查询复杂度，不是所有优化算法运行时间下界。论文明确 Lean 只覆盖较早 d^(−3) 精度版本，最终 d^(−1/2) 加强版未形式化。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "线性下界与近二次上界之差",
  "after": "近二次查询下界",
  "featured": false,
  "sources": [
    {
      "title": "原始论文及 AI / Lean 范围",
      "url": "https://arxiv.org/html/2607.13335v1",
      "type": "预印本"
    },
    {
      "title": "早期版本形式化",
      "url": "https://github.com/PhillipKerger/zero-order-bounds-lean-verification",
      "type": "原始产物"
    }
  ]
},
{
  "id": "algorithms-2026-goemans-cost-counterexample",
  "domain": "algorithms",
  "date": "2026-07-22",
  "title": "GPT-5.6 Pro 找到不可拆分流的 Goemans 成本猜想反例",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Dmitry Rybin / Jason Hickey 等验证者",
  "model": "GPT-5.6 Pro（发现）/ Claude（后续形式化）",
  "summary": "公开核验仓库归属 7 月 22 日的模型会话反例：一个七顶点网络分数流成本为 58，而满足指定附加容量限制的不可拆分流成本至少 60。",
  "impact": "反驳成本增强猜想，不否定 Dinitz–Garg–Goemans 已有无成本定理。当前链接的核验覆盖文献 Conjecture 1.3 表述；平面性不在其 Lean 证明范围，两份使用 Claude 的形式化也不意味着陈述选择完全独立。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "不可拆分流成本增强猜想",
  "after": "小规模精确反例及形式核验",
  "featured": false,
  "sources": [
    {
      "title": "核验者原始源码、归属与范围",
      "url": "https://github.com/jyh/dinitz-verify",
      "type": "形式化产物"
    },
    {
      "title": "发现者公开会话",
      "url": "https://chatgpt.com/share/6a60b2eb-0b64-83ee-9c76-7931ca1de063",
      "type": "原始会话"
    }
  ]
},
{
  "id": "physics-2026-single-minus-gluon",
  "domain": "physics",
  "date": "2026-02-12",
  "title": "GPT-5.2 协助推导单负螺旋度胶子树振幅非零公式",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Alfredo Guevara / Alex Lupsasca / David Skinner / Andrew Strominger / OpenAI",
  "model": "GPT-5.2 Pro / 内部 scaffolded GPT-5.2",
  "summary": "作者给出特定半共线运动学下任意粒子数的单负螺旋度树级胶子振幅公式；官方说明模型提出通式，内部模型推导证明，人类作者做解析一致性检查。",
  "impact": "条件是 Klein 空间或复化动量中的特定构型，不推翻一般运动学下的零振幅结论，更不是实验发现新粒子。官方所谓 formal proof 未提供 Lean 核验依据，本条不标机器形式化。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "特定运动学下振幅问题",
  "after": "闭式公式与解析证明",
  "featured": false,
  "sources": [
    {
      "title": "作者原始论文",
      "url": "https://arxiv.org/abs/2602.12176",
      "type": "预印本"
    },
    {
      "title": "模型分工官方说明（2 月 13 日）",
      "url": "https://openai.com/index/new-result-theoretical-physics/",
      "type": "机构发布"
    }
  ]
},
{
  "id": "physics-2026-maxwell-counterexample",
  "domain": "physics",
  "date": "2026-07-29",
  "title": "AI 提议的五电荷构造反驳 Maxwell 平衡点计数猜想",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "Philip Arathoon / Gavin Ball / Matthew D. Kvalheim",
  "model": "GPT-5.6 Sol",
  "summary": "论文构造五个正点电荷的静电势，具有至少 24 个非退化临界点，超过猜测的 (n−1)² = 16 上界。作者明确模型建议构造思路，人类核实细节并撰写证明。",
  "impact": "这是经典静电学的平衡点计数猜想，不是 Maxwell 方程错误；小扰动用于保证全部临界点非退化。论文使用计算机代数，无据可称 Lean 形式化或全自主发现。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "五电荷猜测至多 16 个平衡点",
  "after": "至少 24 个非退化临界点",
  "featured": false,
  "sources": [
    {
      "title": "作者论文及工具披露",
      "url": "https://arxiv.org/html/2607.27197v1",
      "type": "预印本"
    }
  ]
},
{
  "id": "math-2026-august-high-dimensional-packing",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布高维球堆积密度上界成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "高维密度上界达到 Cohn–Elkies 阈值。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "高维球堆积上界",
  "after": "改进渐近上界",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/SpherePacking.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-metric-code-bounds",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布二元码与球面码的新上界成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "对指定最小距离的二元码给出指数级更强上界，并给出球面码对应结果。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "编码容量上界",
  "after": "改进码规模上界",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/MetricCodes.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-nonsofic-group",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布非 sofic 群构造成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称构造非 sofic 群，否定所有群都可用有限置换近似的猜测。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "是否所有群均 sofic",
  "after": "非 sofic 构造声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/NonSoficGroup.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-connes-rigidity",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布Connes 刚性猜想反例成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称给出指定群由其群 von Neumann 代数唯一确定这一猜想的反例。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "群与其算子代数的刚性",
  "after": "刚性反例声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/ConnesRigidity.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "algorithms-2026-august-permanent-formula-bound",
  "domain": "algorithms",
  "date": "2026-08-01",
  "title": "OpenAI 发布Permanent 算术公式下界成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称 permanent 的算术公式下界达到 n⁴/log n 量级。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "算术公式复杂度下界",
  "after": "改进公式下界",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/Permanent.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "algorithms-2026-august-quantum-parallel-repetition",
  "domain": "algorithms",
  "date": "2026-08-01",
  "title": "OpenAI 发布双人量子博弈指数平行重复成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称对任意有限双人量子博弈建立指数平行重复定理。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "量子博弈平行重复",
  "after": "指数衰减声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/QuantumParallelRepetition.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "algorithms-2026-august-gap-cvp-hardness",
  "domain": "algorithms",
  "date": "2026-08-01",
  "title": "OpenAI 发布最近向量问题多项式因子近似困难性成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称 CVP 的多项式因子近似困难性，并涉及格问题和译码。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "格问题近似困难性",
  "after": "多项式因子困难性声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/GapCVP.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-ehrhart-volume",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布Ehrhart 体积猜想成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称确定每个维数中重心为唯一内部格点的凸体最大体积。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "指定凸体的体积猜想",
  "after": "锐体积上界声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/EhrhartVolumeInequality.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-multicolor-triangle-ramsey",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布多色三角形 Ramsey 数超指数下界成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称给出多色三角形 Ramsey 数超指数下界，解决 Erdős #183。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "多色 Ramsey 增长速度",
  "after": "超指数下界声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/MulticolorTriangleRamsey.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "math-2026-august-extremal-compactness-degeneracy",
  "domain": "math",
  "date": "2026-08-01",
  "title": "OpenAI 发布极值图紧致性与退化性猜想反例成果声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "Astra 内部版本",
  "summary": "声称反驳极值图论两项猜想，对应 Erdős #146、#180。 属于 8 月 1 日十项成果，原有总览之外单列检索。",
  "impact": "官方提供论文及同名 Lean 模块；本条不把模块名称或发布说明等同于独立核验，也不将具体结论推广到更一般问题。 本站核对公开来源，未独立复核完整证明或编译 Lean。",
  "before": "极值图猜想",
  "after": "两项反例声明",
  "featured": false,
  "sources": [
    {
      "title": "8 月 1 日官方发布",
      "url": "https://openai.com/index/ten-advances-in-mathematics/",
      "type": "机构发布"
    },
    {
      "title": "对应形式化模块",
      "url": "https://github.com/openai/ten-proofs/blob/main/CompactnessAndDegeneracy.lean",
      "type": "原始产物"
    }
  ]
},
{
  "id": "algorithms-2026-openai-perfect-two-to-one",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布2-to-1 Games 的完美完全性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 105 族。声称对任意固定有理数 0 < δ < 1，将可满足的 2-to-1 游戏与最优值至多 δ 的游戏区分是 NP-hard；字母表仅依赖 δ，每个右侧标签在每条约束下恰有两个原像。",
  "impact": "官方 Lean 文档覆盖从二元 3SAT 出发的确定性多项式归约、完全可满足的 yes 情形和显式无权约束。它是完美完全性的具体版本，不与现有 UGC 卡片合并为同一结果。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "2-to-1 Games 完美完全性猜想",
  "after": "值 1 对值 ≤ δ 的 NP-hardness",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Perfect-completeness-for-2-to-1-games-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 105 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/105.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-three-colorable-hardness",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布三可染图的任意固定色数着色困难性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 106 族。声称对每个固定整数 c ≥ 3，即使承诺输入图三可染，找出 c 色正确着色仍为 NP-hard。更强的归约区分三可染图与最大独立集小于 δn 的图，0 < δ < 1/3 固定。",
  "impact": "Lean 说明覆盖从 3SAT 到有限简单图的独立集间隙归约，运行时间包含完整邻接矩阵输出。NP-hard 是最坏情形复杂性结论，不表示每个具体三可染图都难。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "三可染承诺下的近似着色",
  "after": "任意固定 c 色 NP-hard",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Hardness-of-finding-large-independent-sets-in-three-colorable-graphs-September-24-2026/Hardness-of-finding-large-independent-sets-in-three-colorable-graphs-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 106 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/106.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-permanent-border-cubic",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布permanent 边界行列式复杂度的三次下界证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 108 族。声称复数域 n×n permanent 的边界行列式复杂度为 Ω(n³)：即便允许仿射线性行列式表示的逐系数极限，矩阵规模仍须至少为三次量级。",
  "impact": "与网站已有算术公式 n⁴/log n 下界是不同计算模型。Lean 说明覆盖 exact 与 border 行列式表示，论文的代数分支程序推论不在所选陈述内；这一多项式下界本身不证明 VP ≠ VNP。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。 这是十月的行列式表示下界。11 月 23 日 VP ≠ VNP、24 日一般算术电路的更强超多项式下界及所选 Lean 结论另列新事件；不能用本条历史阶段描述最新边界。",
  "before": "permanent–determinant 表示下界",
  "after": "复数域 border complexity ≥ Ω(n³)",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-cubic-lower-bound-for-border-determinantal-complexity-of-the-permanent-September-24-2026/A-cubic-lower-bound-for-border-determinantal-complexity-of-the-permanent-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 108 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/108.md",
      "type": "形式化说明"
    },
    {
      "title": "11 月 24 日后续结果与证明入口",
      "url": "https://github.com/openai/math/blob/main/preprints/Circuit-lower-bounds-for-Hamiltonian-cycle-and-the-permanent-November-24-2026/README.md",
      "type": "后续进展 · 原始日期保留"
    }
  ]
},
{
  "id": "algorithms-2026-openai-perfect-matching-fpras",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布一般图完美匹配计数的 FPRAS证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 113 族。声称对任意有限简单无向图给出完美匹配数量的全多项式随机近似方案；无完美匹配时必定返回零，否则以指定置信度获得相对误差估计。",
  "impact": "官方 Lean 范围覆盖固定随机机、每条随机带上的多项式位运行时间及匹配熵界。它是随机近似计数，不是精确多项式计数；同族论文的全局锐面维数界不在所选形式陈述内。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "一般图完美匹配随机近似计数",
  "after": "任意简单无向图 FPRAS",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-Fully-Polynomial-Randomized-Approximation-Scheme-for-Perfect-Matchings-in-General-Graphs-September-23-2026/main.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 113 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/113.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-noncommutative-pit",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布非交换公式黑盒恒等式测试证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 116 族。声称对有界大小的非交换公式构造统一矩阵命中点，并给出有理公式的多项式大小命中列表；目录还列出正特征的统一构造。",
  "impact": "Lean 文档的单点结论限于零特征的无除法公式，未单独断言该结论的位构造时间和矩阵维数界；有理公式列表另覆盖多项式时间与输出长度。不能推广为一般交换电路 PIT，也不据此断言正特征论文已形式化。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "非交换公式的去随机化",
  "after": "矩阵命中点 / 有理命中列表",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/One-Rational-Matrix-Hitting-Point-for-Noncommutative-Formulas-September-24-2026/One-Rational-Matrix-Hitting-Point-for-Noncommutative-Formulas-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 116 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/116.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-uniform-sparsest-cut",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布Uniform Sparsest Cut 的常数近似困难性与 SDP 间隙证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 117 族。声称任意固定常数因子近似 Uniform Sparsest Cut 均为 NP-hard；伴随结果构造 Goemans–Linial SDP 整性间隙 Ω(√log n/(log log n)³)。",
  "impact": "Lean 说明仅覆盖一列实例规模上的 SDP 整性间隙，不覆盖 NP-hardness，也不是对每个规模的统一间隙下界。整性间隙限制特定松弛，不能单独等同一般算法困难性。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "均匀稀疏割近似与松弛缺口",
  "after": "常数近似 NP-hard（论文）/ SDP 间隙",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Constant-factor-hardness-of-uniform-sparsest-cut-September-24-2026/Constant-factor-hardness-of-uniform-sparsest-cut-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 117 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/117.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-bin-packing-mirup",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布装箱 MIRUP 反例与无界配置 LP 加性间隙证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 118 族。声称整数装箱最优值与配置 LP 值之间可有任意大的加性差距，反驳 Modified Integer Round-Up Conjecture；任意固定加性误差的近似也是 NP-hard。",
  "impact": "官方 Lean 范围覆盖每个固定整数 c 的反例及 B 与 B+c 间的困难性。结论讨论加性误差与指定配置 LP，不表示不存在乘法近似方案。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "配置 LP 的统一加性界猜想",
  "after": "无界加性间隙与困难性",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Additive-hardness-and-unbounded-configuration-gaps-in-bin-packing-September-24-2026/Additive-hardness-and-unbounded-configuration-gaps-in-bin-packing-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 118 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/118.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-metric-kmedian-threshold",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布Metric k-median 的 1 + 2/e 近似阈值证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 125 族。声称对有限有理度量、指定候选设施的 metric k-median，任意固定 ε > 0 均有确定性多项式时间 (1 + 2/e + ε) 近似，且输出至多 k 个设施。",
  "impact": "Lean 说明覆盖上述算法及在 P ≠ NP 下近似因子下确界恰为 1 + 2/e。下确界不等于存在精确达到端点的算法；固定 ε 的复杂度不自动意味着对 ε 也全多项式。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "Metric k-median 近似比缺口",
  "after": "阈值下确界 1 + 2/e（条件性）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Approximation-Threshold-for-Metric-k-Median-September-24-2026/main.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 125 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/125.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-sensitivity-superquadratic",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布敏感度与块敏感度的超二次分离证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 132 族。声称构造全定义布尔函数，使块敏感度 bs(f) ≥ s(f)^α，某个固定 α > 2，并且 bs(f) 无界；从而反驳统一二次界的加强猜想。",
  "impact": "Lean 说明覆盖二次比值无界及固定超二次指数构造。反驳的是二次加强版，不否定黄皓已证明的原始敏感度猜想所断言的多项式关系。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "块敏感度是否受敏感度二次界控制",
  "after": "超二次分离（不否定原猜想）",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-superquadratic-separation-between-sensitivity-and-block-sensitivity-September-25-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 132 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/132.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "algorithms-2026-openai-etr-counting-hierarchy",
  "domain": "algorithms",
  "date": "2026-10-06",
  "title": "OpenAI 发布实数存在理论属于计数层级证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 141 族。声称实数存在理论 ETR 属于计数层级；更一般地，带存在–全称量词的实数语句可在该层级某个固定层判定，即使整数多项式由算术电路给出。",
  "impact": "这是复杂性上界，不等同 ETR 属于 P 或 NP，也不声称解决任意量词交替的完整实数理论。本次未取得第 141 族 Lean 范围文档，不标为已形式核验。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
  "before": "实数判定的复杂性定位",
  "after": "ETR / ∃∀ 实数语句的固定计数层上界",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Existential-universal-real-sentences-in-the-counting-hierarchy-October-4-2026/etr-counting-hierarchy.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方成果目录：第 141 族",
      "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
      "type": "官方目录"
    }
  ]
},
{
  "id": "math-2026-openai-goldfeld",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Goldfeld 二次扭曲秩分布证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 006 族。声称对每条有理数域椭圆曲线，其二次扭曲中解析秩 0 和 1 各占密度 1/2，平均解析秩趋于 1/2。",
  "impact": "计数采用有符号无平方因子扭曲参数，按绝对值排序；是密度与平均结果，不表示每个扭曲都只有秩 0 或 1。与已有低 Selmer 余秩 BSD 条目相关但不是同一陈述。本次未取得第 006 族 Lean 范围文档。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文 1",
      "url": "https://github.com/openai/math/blob/main/preprints/Goldfelds-analytic-density-conjecture-and-the-2-converse-for-elliptic-curves-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "原始论文 2",
      "url": "https://github.com/openai/math/blob/main/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    }
  ]
},
{
  "id": "math-2026-openai-artin-primitive-roots",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Artin 原根猜想的逐底数无穷性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 029 族。声称对每个既非 −1 也非平方数的整数 a，都有无穷多个素数以 a 为原根；每个充分大的区间 (x,2x) 中数量至少 c_a x/(log x)²。",
  "impact": "这里证明声明是逐底数无穷性及下界，不能改写成完整 Artin 预期密度渐近；同族“同时原根”的结果另带条件。本次未取得第 029 族 Lean 范围文档。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Primitive-roots-for-every-admissible-integer-base-October-4-2026/primitive-roots-all-integer-bases.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    }
  ]
},
{
  "id": "math-2026-openai-mahler-volume-product",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布对称与非对称 Mahler 体积积猜想证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 087 族。声称在全部维数建立对称和一般凸体的锐体积积下界，并分类等号情形：分别为 Hanner 体和单纯形的相应线性 / 仿射形式。",
  "impact": "官方 Lean 说明分别列出对称结论、一般凸体结论及极体积辛宽度。文档中较早的“不含非对称”一句仅对应前述对称陈述，后面另列一般结论；函数版不在所选陈述内，容量恰为 4 的辛嵌入也未断言。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文 1",
      "url": "https://github.com/openai/math/blob/main/preprints/The-symmetric-Mahler-conjecture-and-its-equality-cases-September-22-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "原始论文 2",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Mahler-Conjecture-for-General-Convex-Bodies-September-22-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/087.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-hadwiger-counterexample",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Hadwiger 与 Colin de Verdière 着色猜想反例证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 157 族。声称构造独立数至多 2 的有限简单图，使分数色数大于最大团 minor 阶数，从而反驳 Hadwiger 猜想；同族另反驳分数 Colin de Verdière 色数界，并给出线性列表着色上界。",
  "impact": "χ_f(G) > h(G) 蕴含普通色数版本也失败，但不改变四色定理。第 157 族 Lean 文档只覆盖 χ_list(G) ≤ C h(G) 的正面结果，没有覆盖这两项反例，不能称反例已经由该文档机检。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文 1",
      "url": "https://github.com/openai/math/blob/main/preprints/A-counterexample-to-Hadwigers-conjecture-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "原始论文 2",
      "url": "https://github.com/openai/math/blob/main/preprints/A-counterexample-to-the-Colin-de-Verdiere-chromatic-conjecture-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/157.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-kaplansky-zero-divisors",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Kaplansky 零因子猜想反例证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 196 族。声称构造有限表示无挠群 G，使 F₂[G] 中存在非零 α、β 而 αβ = 0；该群还有有限二维分类空间。",
  "impact": "Lean 说明覆盖该特征二群代数反例及分类空间性质。特征二反例足以否定全称猜想，但不能写成特征零或所有底域都已有反例。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/A-Torsion-Free-Group-Algebra-with-Zero-Divisors-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/196.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-thompson-nonamenable",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布Thompson 群 F 的非可和性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 248 族。声称标准 Thompson 群 F，即区间上的二进有理分段线性同胚群，不存在正的归一化左不变均值，因而非 amenable（不可和）。",
  "impact": "官方 Lean 说明覆盖该标准群的非可和性，不给出显式边界常数或指定生成集。非可和性不自动等于存在非阿贝尔自由子群，不能据此扩大群结构结论。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Thompsons-group-F-is-nonamenable-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/248.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "math-2026-openai-hilbert-smith",
  "domain": "math",
  "date": "2026-10-06",
  "title": "OpenAI 发布全部有限维的 Hilbert–Smith 猜想证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 304 族。声称局部紧、第二可数 Hausdorff 群若忠实且联合连续地作用于连通有限维拓扑流形，则必为 Lie 群。",
  "impact": "保留流形 Hausdorff、第二可数、无边界及作用忠实等假设；结论是群作用的结构，不是希尔伯特第五问题任意表述的全新解决。本次未取得第 304 族 Lean 范围文档。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-Hilbert-Smith-conjecture-in-every-finite-dimension-September-23-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    }
  ]
},
{
  "id": "physics-2026-openai-spacetime-penrose",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布时空 Penrose 不等式及刚性证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 260 族。声称对空间维数 n ≥ 3 的指定光滑单端渐近平坦初始数据，以最小包围面积给出不变 ADM 质量的锐下界，并处理带电及其他伴随情形。",
  "impact": "保留主导能量、弱未来俘获、正包围面积和衰减假设；等号刚性另有视界条件。Lean 文档仅覆盖三维 CKS 类端替换与 Schwarzschild 等号例子，不覆盖一般 Bondi–Penrose 主不等式，也不能替代全部时空 Penrose 论文。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/Spacetime-Penrose-inequalities-enclosing-area-charge-and-rigidity-October-5-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/260.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-coulomb-ionization",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布电离与广义电离猜想证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 263 族。在非相对论、两种电子自旋的完整 Coulomb 模型中，声称 M 个固定核、总核电荷 Z 的分子至多严格束缚 Z + CM 个电子；并给出中性原子电离能、外电子半径及 Thomas–Fermi 渐近。",
  "impact": "Lean 说明覆盖 m → ∞ 且 Z/m → ∞ 的电离能渐近和先取 Z → ∞ 的半径渐近，不覆盖固定 m 收敛，也不单独断言基态存在。不能把所列机检范围当作 Z + CM 束缚数主张的形式证明。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文 1",
      "url": "https://github.com/openai/math/blob/main/preprints/Uniform-excess-charge-for-Coulomb-molecules-and-the-outer-radius-of-neutral-atoms-September-24-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "原始论文 2",
      "url": "https://github.com/openai/math/blob/main/preprints/Generalized-ionization-energies-for-full-Coulomb-atoms-September-24-2026/paper.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/263.md",
      "type": "形式化说明"
    }
  ]
},
{
  "id": "physics-2026-openai-mub-dimension-six",
  "domain": "physics",
  "date": "2026-10-06",
  "title": "OpenAI 发布六维互无偏基最大数为 3证明声明",
  "status": "review",
  "evidenceLevel": "reported",
  "actor": "OpenAI",
  "model": "OpenAI 未发布内部前沿模型",
  "summary": "目录第 266 族。声称 C⁶ 中存在三组互无偏正交基，却不存在四组，确定 N(6) = 3；排除四组依赖认证计算及指定 binary64 算术、编译器条件。",
  "impact": "关键区别：官方 Lean 说明只给出较弱的至多五组界和若干 Fourier / Hadamard 消去陈述，并明确没有建立论文的三组上界或排除任意四组的计算。因此保留论文与计算声明，不标“3 组上界已机检”。 本站核对完整概览及公开范围，未独立复核证明或编译 Lean。",
  "before": "长期开放问题 / 猜想",
  "after": "论文声明，待审阅",
  "featured": false,
  "sources": [
    {
      "title": "原始论文",
      "url": "https://github.com/openai/math/blob/main/preprints/The-maximum-number-of-mutually-unbiased-bases-in-dimension-six-September-24-2026/The-maximum-number-of-mutually-unbiased-bases-in-dimension-six-September-24-2026.pdf",
      "type": "证明手稿"
    },
    {
      "title": "官方完整说明 PDF",
      "url": "https://github.com/openai/math/blob/main/overview.pdf",
      "type": "官方概览"
    },
    {
      "title": "Lean 范围说明（本站未编译）",
      "url": "https://github.com/openai/math/blob/main/lean/docs/266.md",
      "type": "形式化说明"
    }
  ]
},
];

const SEED_MIGRATIONS = {
  30: ["math-2026-granville-abcd", "algorithms-2026-doppio-machine-code-checker", "math-2026-quantum-topology-golden-library", "math-2026-axiom-partition-parity", "biology-2026-isman-robotic-ultrasound", "physics-2026-claude-cal-axion-design", "physics-2026-ada-hamiltonian-chiral-lattice", "physics-2026-frontier-desitter-m-theory", "physics-2026-gptc-ptpb3bi-superconductor"],
  29: ["cp-2026-umnik-linear-subset-sum"],
  28: ["math-2026-openai-weak-bsd", "algorithms-2026-refit-mapf", "physics-2026-cosmological-wavefunction"],
  27: ["biology-2026-claude-conjectures", "math-2026-brocard-ramanujan-lean", "math-2026-aftd-open-formal-research", "math-2026-rocq4all-checker", "algorithms-2026-ecdlp-lhalf-claims", "algorithms-2026-binary-field-dlog-polynomial", "math-2026-granville-carmichael-prose", "physics-2026-discoverphysics-worlds"],
  26: [
    "math-2026-openai-beal",
    "math-2026-openai-powerful-progressions",
    "physics-2026-hayden-passive-memory",
    "physics-2026-openphysics-bench",
    "physics-2026-gemini-simulation-engines",
    "biology-2026-gemini-casp17",
    "biology-2026-gemini-enzyme-rubisco",
    "cp-2026-astra-monuments",
    "cp-2026-astra-branch-manager",
  ],
  25: ["algorithms-2026-mikan-negative-weight-shortest-paths"],
  24: ["cp-2026-chatgpt-linear-decomposition-tree"],
  23: [
    "math-2026-openai-abc-conjecture",
    "math-2026-openai-schanuel-conjecture",
    "math-2026-openai-extended-riemann-dedekind",
    "math-2026-openai-arithmetic-tensor-geometry",
    "math-2026-openai-mumford-tate-abelian-varieties",
    "math-2026-openai-odd-zeta-independence",
    "math-2026-openai-leopoldt-gross-kuzmin",
    "math-2026-openai-padic-schanuel",
    "math-2026-openai-effective-vojta-bombieri-lang",
    "math-2026-openai-effective-zilber-pink",
    "physics-2026-claude-tess-tno-2",
  ],
  22: ["biology-2026-alphafold-kinome", "biology-2026-cryoanalysisbench", "physics-2026-ai-acemd-engine", "math-2026-noether-alternating-invariants", "math-2026-oda-threefold-factorization", "math-2026-gowers-u4-polynomial", "math-2026-symmetric-q-stability", "math-2026-pisot-paperlib-integration", "math-2026-turing-equivalence-nonuniversal", "math-2026-ai-exotic-symplectic-manifolds", "physics-2026-vibemaquis-quantum-chemistry"],
  21: ["math-2026-alpoge-abc-vojta-announcement", "math-2026-deepmind-formal-papers-paperlib", "math-2026-claude-invariant-subspace-counterexample", "math-2026-openai-exotic-four-spheres", "math-2026-alpoge-claude-exotic-four-sphere", "math-2026-cogentic-cohen-lenstra-five-torsion", "math-2026-cogentic-three-torsion-second-moment", "math-2026-anonymous-resolution-singularities", "math-2026-hadwiger-three-dimensional-covering", "algorithms-2026-claude-lattice-research-papers", "physics-2026-generative-monte-carlo-transport", "biology-2026-postprot-protein-post-training"],
  20: ["algorithms-2026-critnos-output-linear-primes", "math-2026-kitaoka-universal-ternary", "math-2026-su-p-equals-w-reductive", "biology-2026-cellgemma-car-t-sensitization"],
  19: ["physics-2026-chandrasekaran-null-cone-gravity", "algorithms-2026-cogentic-integer-factorization", "algorithms-2026-cogentic-deterministic-factoring", "algorithms-2026-cogentic-discrete-logarithm", "algorithms-2026-cogentic-one-fifth-nash", "algorithms-2026-cogentic-logrank-barrier", "math-2026-cogentic-linear-edge-reconstruction", "math-2026-riemann-shorter-proof-verified", "biology-2026-openai-gpt6-protein-binders", "algorithms-2026-gemini-verified-quantum-programs"],
  18: ["algorithms-2026-openai-matrix-exact-exponent", "algorithms-2026-openai-strongly-polynomial-lp", "math-2026-openai-polynomial-hirsch-counterexample", "math-2026-openai-fixed-petal-sunflower", "algorithms-2026-openai-valiant-strict-hierarchy", "algorithms-2026-openai-hamiltonian-permanent-lower-bounds", "algorithms-2026-openai-fourier-log-exponent", "algorithms-2026-openai-integer-log-exponent", "math-2026-openai-euclidean-tensor-geometry", "algorithms-2026-openai-vp-vnp-separation"],
  17: ["math-2026-alpoge-claude-riemann", "physics-2026-unforced-navier-stokes", "physics-2026-unforced-euler-torus", "biology-2026-alphagenome2", "algorithms-2026-alphaproof-code-signal", "physics-2026-claude-hawking-page", "physics-2026-claude-modular-bootstrap", "biology-2026-claude-vault-structure", "biology-2026-claude-drug-development", "algorithms-2026-anthropic-subexponential-sat", "physics-2026-craig-chiral-lattice", "math-2026-kls-dimension-free", "physics-2026-landreman-grad-equilibria"],
  16: ["math-2026-openai-local-smoothing-all-dimensions", "physics-2026-openai-qcd-existence", "biology-2026-claude-scorpion-binders", "math-2026-brennan-human-refinement", "biology-2026-distributed-reasoning-atlas", "algorithms-2026-claude-quantum-circuits", "algorithms-2026-external-memory-integer-sorting", "algorithms-2026-two-level-poset", "physics-2026-penrose-maximally-parameterized", "math-2026-diophantine-certificates"],
  15: ["algorithms-2026-openai-subexponential-sat"],
  14: ["math-2026-openai-goldfeld", "math-2026-openai-artin-primitive-roots", "math-2026-openai-mahler-volume-product", "math-2026-openai-hadwiger-counterexample", "math-2026-openai-kaplansky-zero-divisors", "math-2026-openai-thompson-nonamenable", "math-2026-openai-hilbert-smith", "physics-2026-openai-spacetime-penrose", "physics-2026-openai-coulomb-ionization", "physics-2026-openai-mub-dimension-six"],
  13: ["algorithms-2026-openai-perfect-two-to-one", "algorithms-2026-openai-three-colorable-hardness", "algorithms-2026-openai-permanent-border-cubic", "algorithms-2026-openai-perfect-matching-fpras", "algorithms-2026-openai-noncommutative-pit", "algorithms-2026-openai-uniform-sparsest-cut", "algorithms-2026-openai-bin-packing-mirup", "algorithms-2026-openai-metric-kmedian-threshold", "algorithms-2026-openai-sensitivity-superquadratic", "algorithms-2026-openai-etr-counting-hierarchy"],
  12: ["math-2026-erdos-728", "math-2026-gauss-sphere-packing", "math-2026-anderson-quasi-complete", "math-2026-alphaproof-nexus-research", "math-2026-cycle-double-cover", "math-2026-sendov-conjecture", "algorithms-2026-zero-order-oracle-bound", "algorithms-2026-goemans-cost-counterexample", "physics-2026-single-minus-gluon", "physics-2026-maxwell-counterexample", "math-2026-august-high-dimensional-packing", "math-2026-august-metric-code-bounds", "math-2026-august-nonsofic-group", "math-2026-august-connes-rigidity", "algorithms-2026-august-permanent-formula-bound", "algorithms-2026-august-quantum-parallel-repetition", "algorithms-2026-august-gap-cvp-hardness", "math-2026-august-ehrhart-volume", "math-2026-august-multicolor-triangle-ramsey", "math-2026-august-extremal-compactness-degeneracy"],
  11: ["math-2026-koethe-counterexample", "math-2026-smale-mean-value", "math-2026-critical-percolation", "math-2026-gromov-volume-growth", "algorithms-2026-strong-pr", "physics-2026-smooth-forced-euler", "physics-2026-smooth-forced-ipm", "physics-2026-pinn-euler-profile"],
  9: ["math-2026-openai-falconer", "math-2026-openai-hilbert-sixteenth", "math-2026-openai-plane-coloring", "math-2026-openai-erdos-reciprocal", "math-2026-openai-sidorenko", "cp-2026-openai-integer-multiplication", "cp-2026-openai-general-matching", "cp-2026-openai-edit-distance", "cp-2026-openai-three-machine-scheduling", "cp-2026-openai-shortest-superstring", "cp-2026-openai-finite-field-factorization", "physics-2026-openai-kerr-censorship", "physics-2026-openai-bose-condensation", "physics-2026-openai-bfss-bound-state"],
  8: ["physics-2026-openai-diluted-spin-glass", "physics-2026-openai-anderson", "physics-2026-openai-area-law", "physics-2026-openai-haldane-gap", "physics-2026-openai-laughlin-gap", "physics-2026-openai-heisenberg-magnetization", "physics-2026-openai-entropy-photon-number", "physics-2026-openai-vlasov-maxwell"],
  7: ["math-2026-openai-collection", "math-2026-openai-quasi-riemann", "math-2026-openai-hilbert-tenth-rationals", "math-2026-openai-bsd-low-corank", "math-2026-openai-hodge-cm-k3", "math-2026-openai-pi-exponent", "math-2026-openai-catalan", "math-2026-openai-chowla-two-point", "math-2026-openai-kakeya-3d-4d"],
  6: ["cp-2026-openai-ugc", "cp-2026-openai-logspace", "cp-2026-openai-matrix-nine-fourths", "cp-2026-openai-dft", "cp-2026-openai-subset-sum"],
  5: ["cp-2026-truly-subquadratic-3sum", "cp-2026-minplus-convolution", "cp-2026-truly-subcubic-apsp"],
  2: ["math-2026-jacobian-counterexample"],
  3: ["math-2026-prime-gaps-186"],
  4: ["math-2026-frontiermath-erdos", "math-2026-erdos-sos", "math-2026-amp-low-degree", "math-2026-planar-universal-points", "math-2026-erdos-sos-digraphs", "math-2026-liouville-goldbach", "math-2026-poincare-formalization", "math-2026-openai-hundred-problems", "physics-2026-nine-loop-amplitude", "biology-2026-art-enzyme"],
};

// Apply factual corrections only to untouched seeds; preserve edits and deletions.
const SEED_REVISIONS = {
  30: [
  {
    "id": "math-2026-deepmind-formal-papers-paperlib",
    "domain": "math",
    "date": "2026-12-04",
    "title": "Google 论文形式化目录更新：当前开放快照列 24,807 篇",
    "status": "formalized",
    "evidenceLevel": "reported",
    "actor": "Google DeepMind / Formal Papers / PaperLib",
    "model": "AI 自动形式化系统；所查样例标注 Gemini 4",
    "summary": "Formal Papers 将既有数学与计算机科学文献转为 Lean 4 工程，并共享 PaperLib。传播中的规模约 28,000 篇；本站此前读取的 12 月 8 日目录快照列 25,024 篇，本轮读取的 12 月 10 日 13:24:16 UTC 快照列 24,807 篇已开放条目。目录会变化，需保留快照与开放口径。",
    "impact": "两个已开放目录快照相差 217 篇，本站未核实删减原因，不能据此断言这些论文被撤回或证明错误。该项目是既有文献的实验性形式化，不是新解数万问题；无 sorry 的检查仍需核对命题翻译和 megatheorem 额外公理。样例标注 agent-reviewed，作者未被联系；本站未批量重建。原事件日期与主仓库创建日保留。",
    "before": "研究论文逐篇形式化 / 背景理论重复建设",
    "after": "数万篇实验性形式化 + 共享 PaperLib",
    "featured": true,
    "sources": [
      {
        "title": "官方仓库：项目范围、megatheorem 与准确性说明",
        "url": "https://github.com/google-deepmind/formal-papers",
        "type": "一手资料 · 实验性 AI 形式化"
      },
      {
        "title": "官方目录统计快照：paper_count = 24807",
        "url": "https://google-deepmind.github.io/formal-papers/data/manifest.json",
        "type": "本轮读取 · built_at 2026-12-10T13:24:16Z；上轮 25024"
      },
      {
        "title": "样例元数据：模型、标准公理及 agent-reviewed",
        "url": "https://github.com/google-deepmind/formal-papers-2024/blob/main/arxiv/2407.14091/formalization.yaml",
        "type": "单篇样例 · 不代表全库均无额外公理"
      }
    ]
  },
  {
    "id": "physics-2026-craig-chiral-lattice",
    "domain": "physics",
    "date": "2026-10-06",
    "title": "Craig 与 GPT-6 Astra 提出标准模型的候选手征格点定义",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "Nathaniel Craig / GPT-6 Astra / 外部格点理论专家",
    "model": "GPT-6 Astra",
    "summary": "Craig 的预印本提出四维欧氏格点上、包含标准模型的一类非阿贝尔手征规范理论的规范不变 overlap 费米子测度。11 月 15 日作者详述与 Astra 的协作：人类提出逐级细化格点的策略，模型推进构造、收敛论证及详细证明，外部专家参与提问和检查。",
    "impact": "这是有限格距与可容许规范场条件下的候选定义。作者明确有限格距的反射正性、实用模拟及连续极限仍需研究，不能写成完整连续时空标准模型或 Yang–Mills 质量间隙已解决。与本站 QCD 存在性公告属于不同研究产物。日期采用 10 月 6 日预印本首发，11 月 15 日为后续作者说明；附录有形式化材料说明，本站未独立编译。",
    "before": "手征理论的格点费米子测度难题",
    "after": "有限格距的候选定义 / 后续审阅",
    "featured": true,
    "sources": [
      {
        "title": "A gauge-invariant measure for lattice chiral fermions",
        "url": "https://arxiv.org/abs/2610.09093",
        "type": "原始预印本 · 2026-10-06"
      },
      {
        "title": "Craig：A step toward defining the Standard Model on a lattice",
        "url": "https://openai.com/index/step-toward-defining-the-standard-model/",
        "type": "作者研究说明 · 2026-11-15"
      }
    ]
  }
],
  27: [
  {
    "id": "math-2026-openai-effective-zilber-pink",
    "domain": "math",
    "date": "2026-12-13",
    "title": "OpenAI 发布混合 Shimura 簇的有效 Zilber–Pink 手稿",
    "status": "formalized",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未具名内部模型",
    "summary": "第 383 族。固定射影嵌入后，手稿给出所有最优子簇总次数的可计算上界。对带有在代数数域上定义的射影嵌入的连通典范模型，手稿给出枚举最优子簇、亏量（defect）与特殊闭包的算法。",
    "impact": "截至 12 月 15 日 19:56 UTC，MIT 报告 EffectiveZilberPink 命题的各项检查通过，此前的 Comparator 差异已消除。另有一次从头重放完整依赖闭包的检查仍在运行。",
    "before": "混合 Shimura 簇中异常交会的有效控制",
    "after": "命题检查通过，另有一次完整重放进行中",
    "featured": false,
    "sources": [
      {
        "title": "Effective Zilber–Pink for mixed Shimura varieties",
        "url": "https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf",
        "type": "OpenAI 原始手稿 · 12 月 12 日公开"
      },
      {
        "title": "OpenAI 第 383 族 Lean 范围说明",
        "url": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/383.md",
        "type": "作者形式化说明"
      },
      {
        "title": "MIT 独立检查与 12 月 15 日更新日志",
        "url": "https://math.mit.edu/~drew/zilber-pink/",
        "type": "Andrew Sutherland 独立机检记录"
      }
    ]
  },
  {
    "id": "math-2026-alpoge-abc-vojta-announcement",
    "domain": "math",
    "date": "2026-12-08",
    "title": "Alpöge 与合作者借助 Claude 公布 abc、Vojta 等成果，41 项命题均获 Lean 内核确认",
    "status": "formalized",
    "evidenceLevel": "verified",
    "actor": "Levent Alpöge / 暂未具名的合作者",
    "model": "Claude（具体版本未披露）",
    "summary": "北京时间 12 月 8 日公告的首批材料只列出 41 个命题。MIT 的 Andrew Sutherland 于 12 月 12 日收到 15 个 Lean 工程，14 日报告全部 41 项都有对应证明，均通过命题比对与 Lean 内核检查，其中 15 项按具名子命题核对。",
    "impact": "部分附加检查器在个别命题上达到资源上限。检查确认形式命题与证明的对应关系，数学表述是否充分反映原问题仍须审阅。这组证明与 OpenAI 另行公开的手稿和 Lean 工程独立记录。",
    "before": "12 月 8 日公告及命题包",
    "after": "15 个工程覆盖 41 项原始命题",
    "featured": true,
    "sources": [
      {
        "title": "41 项命题的检查、源码与日志",
        "url": "https://math.mit.edu/~drew/alpoge-anon-claude/",
        "type": "MIT 独立机检 · 12 月 14 日"
      },
      {
        "title": "Alpöge 原始公告：结果清单与 Claude 分工",
        "url": "https://x.com/__alpoge__/status/2130080183470411888",
        "type": "作者公告 · 北京时间 2026-12-08"
      },
      {
        "title": "作者公开包：statements_only.tar.gz",
        "url": "https://alpo.ge/statements_only.tar.gz",
        "type": "原始命题包 · 仅含占位证明"
      },
      {
        "title": "OpenAI 后续发布与对 Alpöge 公告的引用",
        "url": "https://github.com/openai/math/blob/main/history.md#december-12-2026",
        "type": "另一份公开手稿及 Lean"
      }
    ]
  }
],
  26: [
    {
      "id": "algorithms-2026-mikan-negative-weight-shortest-paths",
      "domain": "algorithms",
      "date": "2026-12-15",
      "title": "Mikan：确定性负权单源最短路的新时间上界（摘要声明）",
      "status": "review",
      "evidenceLevel": "reported",
      "actor": "Yu-Hsun Chiang（截图署名）",
      "model": "未披露 AI 参与情况",
      "summary": "用户提供的论文首页截图声明：对 n 个顶点、m 条边、整数边权至少为 −W 的有向图，Mikan 在 O(n + m log^(3/2)n · log(nW) / √(log log n)) 时间内返回源点距离或一个可达负环；同一界内，返回的负环可取为所有可达环中平均权重最小者。",
      "impact": "摘要以薄皮与厚皮两重边界组织递归分解和合并，称相对 Duong 的确定性界节省 √(log n · log log n) 因子，稀疏图再省 log log n。适用范围是整数负权有向图的单源问题，不外推至实数权或全源最短路。当前仅核对用户截图及 Duong 的公开摘要，未取得 Mikan 全文、正式发布地址、代码或形式化材料，未独立验证证明；截图未披露 AI 贡献。日期采用首页稿件日期，不代表已核实首次公开日。",
      "before": "Duong：O((m+n log log n) log²n · log(nW))",
      "after": "声明 O(n + m log^(3/2)n · log(nW) / √(log log n))",
      "featured": true,
      "sources": [
        {"title":"Mikan 首页与摘要截图（用户提供）","url":"https://code92007.github.io/ai-math-frontier/assets/sources/mikan-2026-12-15-title-abstract.jpg","type":"截图材料 · 稿件标注 2026-12-15；公开地址待核实"},
        {"title":"本站整理：范围、复杂度与证据边界","url":"https://code92007.github.io/ai-math-frontier/MIKAN_2026-12-16.md","type":"截图收录说明"},
        {"title":"Duong：Size-Sensitive Padded Decompositions for Faster Deterministic Negative-Weight Shortest Paths","url":"https://arxiv.org/abs/2609.05590","type":"对比基线 · 非 Mikan 全文"}
      ]
    },
    {
      "id": "math-2026-openai-abc-conjecture",
      "domain": "math",
      "date": "2026-12-13",
      "title": "OpenAI 发布 abc 猜想证明，经典版与显式界通过独立 Lean 检查",
      "status": "formalized",
      "evidenceLevel": "verified",
      "actor": "OpenAI",
      "model": "OpenAI 未具名内部模型",
      "summary": "第 383 族。对互素正整数 a+b=c，手稿给出每个 ε>0 对应的显式常数 Kε，使 c≤Kε·rad(abc)^(1+ε)。rad(abc) 是互异素因子之积。Lean 范围还列出数体上的推广及有理 ε 时最优常数的计算。",
      "impact": "MIT 的 Andrew Sutherland 报告 ClassicalABC、EffectiveABC、SharpHigherABC 三组通过所列检查。四项和式的例外集在两个 Comparator 检查遇到辅助证明项不一致，其余所列检查通过。这里的证据等级对应所列 Lean 检查，手稿的同行评议仍待跟进。OpenAI 手稿记载 Alpöge 团队较早公布的命题，并明确未主张优先权。",
      "before": "经典 abc 猜想与显式常数问题",
      "after": "公开手稿与 Lean / 经典及有效 abc 独立机检",
      "featured": true,
      "sources": [
        {"title":"The abc conjecture","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/The-abc-conjecture-December-11-2026/paper.pdf","type":"OpenAI 原始手稿 · 12 月 12 日公开"},
        {"title":"OpenAI 第 383 族 Lean 范围说明","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md","type":"作者形式化说明"},
        {"title":"MIT：经典、有效和高阶 abc 的复跑","url":"https://math.mit.edu/~drew/abc/","type":"Andrew Sutherland 独立机检记录"}
      ]
    },
    {
      "id": "math-2026-openai-effective-vojta-bombieri-lang",
      "domain": "math",
      "date": "2026-12-13",
      "title": "OpenAI 发布有效截断 Vojta 不等式及强 Bombieri–Lang 应用",
      "status": "formalized",
      "evidenceLevel": "reported",
      "actor": "OpenAI",
      "model": "OpenAI 未具名内部模型",
      "summary": "第 383 族。手稿针对数体上光滑、恰当、带正规交叉边界的簇，给出有界次数点的截断高度不等式，并列出特征零有限生成域上强 Bombieri–Lang 的有限性应用。公开材料描述如何计算例外闭集与加性常数。",
      "impact": "MIT 报告三个 Vojta 命题组均在 lake comparator 遇到辅助类型类证明项不一致，其他所列检查通过。有限性陈述未给出只由亏格与数体决定的曲线点数上界。",
      "before": "截断高度的不等式及其有效性问题",
      "after": "公开证明与 Lean / 外部检查有未通过项",
      "featured": false,
      "sources": [
        {"title":"Vojta’s conjecture and strong Bombieri–Lang","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf","type":"OpenAI 原始手稿 · 12 月 12 日公开"},
        {"title":"OpenAI 第 383 族 Lean 范围说明","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md","type":"作者形式化说明"},
        {"title":"MIT：Vojta 复跑及 Comparator 差异","url":"https://math.mit.edu/~drew/vojta/","type":"Andrew Sutherland 独立机检记录"}
      ]
    },
    {
      "id": "math-2026-openai-effective-zilber-pink",
      "domain": "math",
      "date": "2026-12-13",
      "title": "OpenAI 发布混合 Shimura 簇的有效 Zilber–Pink 手稿",
      "status": "formalized",
      "evidenceLevel": "reported",
      "actor": "OpenAI",
      "model": "OpenAI 未具名内部模型",
      "summary": "第 383 族。固定射影嵌入后，手稿给出所有最优子簇总次数的可计算上界。对带有在代数数域上定义的射影嵌入的连通典范模型，手稿给出枚举最优子簇、亏量（defect）与特殊闭包的算法。",
      "impact": "Sutherland 报告构建与若干比较通过，lake comparator 在辅助证明项遇到不匹配，部分导出检查和整闭包重放未完成。结论的适用对象为混合 Shimura 簇。",
      "before": "混合 Shimura 簇中异常交会的有效控制",
      "after": "可计算上界与枚举的手稿和 Lean / 外部检查部分完成",
      "featured": false,
      "sources": [
        {"title":"Effective Zilber–Pink for mixed Shimura varieties","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Effective-Zilber-Pink-for-mixed-Shimura-varieties-December-11-2026/paper.pdf","type":"OpenAI 原始手稿 · 12 月 12 日公开"},
        {"title":"OpenAI 第 383 族 Lean 范围说明","url":"https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/lean/docs/383.md","type":"作者形式化说明"},
        {"title":"MIT：有效 Zilber–Pink 的部分复跑","url":"https://math.mit.edu/~drew/zilber-pink/","type":"Andrew Sutherland 独立机检记录"}
      ]
    },
    {
      "id": "math-2026-alpoge-abc-vojta-announcement",
      "domain": "math",
      "date": "2026-12-08",
      "title": "Alpöge 公告 Claude 辅助的 abc、Vojta 等结果，目前仅公开命题",
      "status": "review",
      "evidenceLevel": "reported",
      "actor": "Levent Alpöge / 暂未具名的合作者",
      "model": "Claude（具体版本未披露）",
      "summary": "Alpöge 公告与合作者大量使用 Claude 获得数体上的统一 abc、有效 Roth、有效 Mordell、Vojta、有效 Zilber–Pink 等结果。作者网站目前提供 statements_only.tar.gz；本站读取到 41 个 Lean 文件、7,424 行，每个最终命题均以 sorry 代替证明。",
      "impact": "北京时间 12 月 8 日（12 月 7 日 23:21 UTC）的公告早于 OpenAI 在北京时间 12 月 13 日的公开批次。本站此前核对的 41 个命题占位仍是此路线的证据。MIT 的 abc 复跑针对 OpenAI 另发的手稿与 Lean 解答。OpenAI 在 abc 手稿中明确未主张优先权。",
      "before": "abc 与一系列有效丢番图问题的公开证明缺口",
      "after": "作者公告 + 41 个命题文件 / 证明待公开",
      "featured": true,
      "sources": [
        {"title":"Alpöge 原始公告：结果清单与 Claude 分工","url":"https://x.com/__alpoge__/status/2130080183470411888","type":"作者公告 · 北京时间 2026-12-08"},
        {"title":"作者公开包：statements_only.tar.gz","url":"https://alpo.ge/statements_only.tar.gz","type":"本站读取：41 文件、41 个 sorry，非完整证明"},
        {"title":"OpenAI 后续发布与对 Alpöge 公告的引用","url":"https://github.com/openai/math/blob/main/history.md#december-12-2026","type":"另一份公开手稿及 Lean"}
      ]
    },
    {
      "id": "cp-2026-qoj-list",
      "domain": "cp",
      "date": "2026-09-12",
      "title": "QOJ 建立“被 LLM 超越的题目”公开清单",
      "status": "community",
      "evidenceLevel": "community",
      "actor": "QOJ / Qingyu / 竞赛社区",
      "model": "主要为 GPT-6 Pro",
      "summary": "QOJ 汇总 37 道模型找到显著快于命题人标准解的题目，覆盖 ICPC、IOI、NOI、CCPC、Open Cup 与 Universal Cup；部分条目还指出原题解错误。",
      "impact": "衡量标准从“模型能否 AC”升级为“模型能否提出比出题人更好的算法”，社区开始建设持续更新的公开证据库。",
      "before": "单次比赛得分",
      "after": "37 项复杂度改进",
      "featured": true,
      "sources": [
        {"title":"GPT 話你知：Tasks surpassed by LLMs","url":"https://qoj.ac/blog/qingyu/blog/4412","type":"社区清单"},
        {"title":"用户提供的知乎参考长文","url":"https://zhuanlan.zhihu.com/p/2084065887942976363","type":"社区观察"}
      ]
    }
  ],
  23: [
    {
      "id": "math-2026-alpoge-abc-vojta-announcement",
      "domain": "math",
      "date": "2026-12-08",
      "title": "Alpöge 公告 Claude 辅助的 abc、Vojta 等结果，目前仅公开命题",
      "status": "review",
      "evidenceLevel": "reported",
      "actor": "Levent Alpöge / 暂未具名的合作者",
      "model": "Claude（具体版本未披露）",
      "summary": "Alpöge 公告与合作者大量使用 Claude 获得数体上的统一 abc、有效 Roth、有效 Mordell、Vojta、有效 Zilber–Pink 等结果。作者网站目前提供 statements_only.tar.gz；本站读取到 41 个 Lean 文件、7,424 行，每个最终命题均以 sorry 代替证明。",
      "impact": "截至 12 月 12 日本站再次下载作者公开包，SHA-256 与上轮相同，仍为 41 个以 sorry 代替证明的命题。尚不能认定 abc 已解决或已经机检，不能将此前 RH 的外部核验沿用到本批。暂按一组公告收录，不将 41 个声明计为 41 项已解决问题。日期采用北京时间 12 月 8 日，原帖为 12 月 7 日 23:21 UTC。",
      "before": "abc 与一系列有效丢番图问题的公开证明缺口",
      "after": "作者公告 + 41 个命题文件 / 证明待公开",
      "featured": true,
      "sources": [
        {
          "title": "Alpöge 原始公告：结果清单与 Claude 分工",
          "url": "https://x.com/__alpoge__/status/2130080183470411888",
          "type": "作者公告 · 北京时间 2026-12-08"
        },
        {
          "title": "作者公开包：statements_only.tar.gz",
          "url": "https://alpo.ge/statements_only.tar.gz",
          "type": "本站读取：41 文件、41 个 sorry，非完整证明"
        }
      ]
    },
  ],
  22: [
  {
    "id": "math-2026-alpoge-abc-vojta-announcement",
    "domain": "math",
    "date": "2026-12-08",
    "title": "Alpöge 公告 Claude 辅助的 abc、Vojta 等结果，目前仅公开命题",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "Levent Alpöge / 暂未具名的合作者",
    "model": "Claude（具体版本未披露）",
    "summary": "Alpöge 公告与合作者大量使用 Claude 获得数体上的统一 abc、有效 Roth、有效 Mordell、Vojta、有效 Zilber–Pink 等结果。作者网站目前提供 statements_only.tar.gz；本站读取到 41 个 Lean 文件、7,424 行，每个最终命题均以 sorry 代替证明。",
    "impact": "这是一组重大结果的作者公告，尚不能认定 abc 已解决或已经机检。公开包给出主张供比较，没有完整证明或新理论的定义；不能将此前 RH 的外部核验沿用到本批。暂按一组公告收录，不将 41 个声明计为 41 项已解决问题。日期采用北京时间 12 月 8 日，原帖为 12 月 7 日 23:21 UTC；核对截至 12 月 9 日。",
    "before": "abc 与一系列有效丢番图问题的公开证明缺口",
    "after": "作者公告 + 41 个命题文件 / 证明待公开",
    "featured": true,
    "sources": [
      {
        "title": "Alpöge 原始公告：结果清单与 Claude 分工",
        "url": "https://x.com/__alpoge__/status/2130080183470411888",
        "type": "作者公告 · 北京时间 2026-12-08"
      },
      {
        "title": "作者公开包：statements_only.tar.gz",
        "url": "https://alpo.ge/statements_only.tar.gz",
        "type": "本站读取：41 文件、41 个 sorry，非完整证明"
      }
    ]
  },
  {
    "id": "math-2026-deepmind-formal-papers-paperlib",
    "domain": "math",
    "date": "2026-12-04",
    "title": "Google 发布“约 2.8 万篇”论文形式化资料库，当前目录列 25,024 篇",
    "status": "formalized",
    "evidenceLevel": "reported",
    "actor": "Google DeepMind / Formal Papers / PaperLib",
    "model": "AI 自动形式化系统；所查样例标注 Gemini 4",
    "summary": "Formal Papers 将既有数学与计算机科学文献转为 Lean 4 工程，并共享 PaperLib 背景库。传播中的规模为约 28,000 篇；本站读取的官方目录 12 月 8 日 12:04:54 UTC 快照实际列出 25,024 篇已开放条目，应与全仓库或其他快照口径分开。",
    "impact": "这是既有论文的规模化形式化资料发布，不能计为新解 2.8 万个开放问题。官方明确：无 sorry 的内核检查仍不能保证命题忠实于原论文；部分结果依赖作为额外公理的 megatheorem。差异说明可能来自隐含约定或 AI 翻译错误，不能据此宣称大量人类论文被推翻。所查样例为 agent-reviewed，作者未被联系；本站未批量重建。日期采用主仓库创建日。",
    "before": "研究论文逐篇形式化 / 背景理论重复建设",
    "after": "数万篇实验性形式化 + 共享 PaperLib",
    "featured": true,
    "sources": [
      {
        "title": "官方仓库：项目范围、megatheorem 与准确性说明",
        "url": "https://github.com/google-deepmind/formal-papers",
        "type": "一手资料 · 实验性 AI 形式化"
      },
      {
        "title": "官方目录统计快照：paper_count = 25024",
        "url": "https://google-deepmind.github.io/formal-papers/data/manifest.json",
        "type": "本站读取 · built_at 2026-12-08T12:04:54Z"
      },
      {
        "title": "样例元数据：模型、标准公理及 agent-reviewed",
        "url": "https://github.com/google-deepmind/formal-papers-2024/blob/main/arxiv/2407.14091/formalization.yaml",
        "type": "单篇样例 · 不代表全库均无额外公理"
      }
    ]
  }
],
  21: [
  {
    "id": "math-2026-alpoge-claude-riemann",
    "domain": "math",
    "date": "2026-11-20",
    "title": "Alpöge 与 Claude 公布黎曼猜想证明，Lean／Mathlib 社区确认机检",
    "status": "formalized",
    "evidenceLevel": "verified",
    "actor": "Levent Alpöge / Lean 与 Mathlib 社区",
    "model": "Claude 内部研究模型（未公开具体版本）",
    "summary": "Alpöge 于 11 月 20 日公布与 Claude 合作得到的黎曼猜想及 Dirichlet L 函数广义黎曼猜想证明。11 月 21 日，Lean／Mathlib 社区联合声明确认黎曼猜想的命题与形式化证明正确；已检查 Mathlib 原有定义、编译、命题一致性及多个内核对导出证明的验证。",
    "impact": "这已超出本站 8 月的 67.2% 比例下界和 10 月的准黎曼无零半平面记录。MIT 的核验页另列出 Dirichlet L 函数相关命题的检查状态；不能把 Dirichlet 范围扩写为所有自守 L 函数。11 月 25 日团队另发布约 30 万行可读版与 7.6 万行紧凑版，26 日 MIT 报告两版均完成外部机检；这是本证明的缩简，另有后续卡片记录，不代表数学家已通读。截至 11 月 22 日本站核对时，克雷页面仍列 Unsolved，未宣布授奖。本站引用外部机检结论，未在本地重建该大型证明。",
    "before": "部分零点比例 / 较窄无零区域",
    "after": "RH 形式化获社区确认 / Dirichlet GRH",
    "featured": true,
    "sources": [
      {
        "title": "作者四页公告与原始证明下载入口",
        "url": "https://alpo.ge/remark.pdf",
        "type": "作者公告 · 2026-11-20"
      },
      {
        "title": "Lean／Mathlib 联合声明：四项检查及确认",
        "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
        "type": "独立社区核验 · 2026-11-21"
      },
      {
        "title": "Andrew Sutherland（MIT）：五项命题的核验日志",
        "url": "https://math.mit.edu/~drew/grh/",
        "type": "独立检查记录 · 各工具状态分列"
      },
      {
        "title": "克雷数学研究所：黎曼猜想页面",
        "url": "https://www.claymath.org/millennium/riemann-hypothesis/",
        "type": "官方问题与奖项状态"
      },
      {
        "title": "后续：较短证明两版的 MIT 核验",
        "url": "https://math.mit.edu/~drew/shortgrh/",
        "type": "外部机检 · 2026-11-26"
      }
    ]
  }
],
  20: [
  {
    "id": "physics-2026-openai-qcd-existence",
    "domain": "physics",
    "date": "2026-10-26",
    "title": "OpenAI 公告 QCD 与 Yang–Mills 存在性进展，证明材料待公开",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI / David Gross 牵头的外部研究组",
    "model": "OpenAI 内部模型（具体型号未公开）",
    "summary": "OpenAI 宣布获得四维含规范场与费米子的相互作用量子场论存在性结果，涉及 QCD 和标准模型的一种统一完备化；纯 Yang–Mills 存在性作为子问题。外部研究组将负责理解与撰写。",
    "impact": "本条记录重大研究公告，尚不是可公开阅读的完整论文。官方表示物理组暂缓公开 AI 产物，且只报告完成 Yang–Mills 存在性的 Lean 形式化；不能据此宣称 QCD 全部机检或 Yang–Mills 质量间隙千禧年问题已解决。Gross、Douglas、Jaffe、Klebanov、Nekrasov 参与组织研究不等于已经共同确认结论。日期采用官网 10 月 26 日公告日，内部发现与形式化日期另计。",
    "before": "四维相互作用量子场论的严格构造",
    "after": "存在性公告；公开材料与审阅待完成",
    "featured": true,
    "sources": [
      {
        "title": "OpenAI：QCD 与标准模型完备化的存在性公告",
        "url": "https://openai.com/index/building-scientific-understanding-with-academic-communities/",
        "type": "官方公告 · 材料暂未公开"
      },
      {
        "title": "Clay：Yang–Mills 存在性与质量间隙问题",
        "url": "https://www.claymath.org/millennium/yang-mills-the-maths-gap/",
        "type": "原问题范围"
      }
    ]
  },
  {
    "id": "math-2026-riemann-shorter-proof-verified",
    "domain": "math",
    "date": "2026-11-25",
    "title": "RH／Dirichlet GRH 证明缩至约 7.6 万行，MIT 完成两版机检",
    "status": "formalized",
    "evidenceLevel": "verified",
    "actor": "lsernau / Anthropic / Andrew Sutherland（MIT）",
    "model": "Claude（仓库未披露具体版本）",
    "summary": "基于 Alpöge／Claude 原证明，团队发布约 30 万行的可读版和约 7.6 万行的紧凑版，保留相同的 RH 与 Dirichlet L 函数五个命题。Sutherland 的 11 月 26 日核验页报告两版通过编译、命题比较、公理检查与多个内核验证。",
    "impact": "这是原证明的缩简与验证进展，不是另一项独立 RH 证明，也未扩大为所有 L 函数的 GRH。核验针对仓库 commit 72fead10；紧凑版在两台机器完成 paranoid 全链检查，可读版全链在较大机器通过，较小机器因 lean4lean 内存需求中止该次检查。仓库仍称无人通读、没有配套论文；本站引用外部核验，未本地重建。",
    "before": "原始约 1700 万行 Lean 证明",
    "after": "约 7.6 万行紧凑版 / 两版通过外部机检",
    "featured": true,
    "sources": [
      {
        "title": "作者仓库：两种版本、来源与阅读状态",
        "url": "https://github.com/lsernau/grh-lean",
        "type": "原始缩简证明 · 2026-11-25"
      },
      {
        "title": "MIT：两版完整核验记录及机器差异",
        "url": "https://math.mit.edu/~drew/shortgrh/",
        "type": "外部机检 · 更新于 2026-11-26"
      }
    ]
  }
],
  19: [
    {
      "id": "math-2026-alpoge-claude-riemann",
      "domain": "math",
      "date": "2026-11-20",
      "title": "Alpöge 与 Claude 公布黎曼猜想证明，Lean／Mathlib 社区确认机检",
      "status": "formalized",
      "evidenceLevel": "verified",
      "actor": "Levent Alpöge / Lean 与 Mathlib 社区",
      "model": "Claude 内部研究模型（未公开具体版本）",
      "summary": "Alpöge 于 11 月 20 日公布与 Claude 合作得到的黎曼猜想及 Dirichlet L 函数广义黎曼猜想证明。11 月 21 日，Lean／Mathlib 社区联合声明确认黎曼猜想的命题与形式化证明正确；已检查 Mathlib 原有定义、编译、命题一致性及多个内核对导出证明的验证。",
      "impact": "这已超出本站 8 月的 67.2% 比例下界和 10 月的准黎曼无零半平面记录。MIT 的核验页另列出 Dirichlet L 函数相关命题的检查状态；不能把 Dirichlet 范围扩写为所有自守 L 函数。约 1700 万行 Lean 的思想解释与简化仍在进行。截至 11 月 22 日本站核对时，克雷页面仍列 Unsolved，未宣布授奖。本站引用外部机检结论，未在本地重建该大型证明。",
      "before": "部分零点比例 / 较窄无零区域",
      "after": "RH 形式化获社区确认 / Dirichlet GRH",
      "featured": true,
      "sources": [
        {
          "title": "作者四页公告与原始证明下载入口",
          "url": "https://alpo.ge/remark.pdf",
          "type": "作者公告 · 2026-11-20"
        },
        {
          "title": "Lean／Mathlib 联合声明：四项检查及确认",
          "url": "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
          "type": "独立社区核验 · 2026-11-21"
        },
        {
          "title": "Andrew Sutherland（MIT）：五项命题的核验日志",
          "url": "https://math.mit.edu/~drew/grh/",
          "type": "独立检查记录 · 各工具状态分列"
        },
        {
          "title": "克雷数学研究所：黎曼猜想页面",
          "url": "https://www.claymath.org/millennium/riemann-hypothesis/",
          "type": "官方问题与奖项状态"
        }
      ]
    }
  ],
  18: [
  {
    "id": "cp-2026-openai-matrix-nine-fourths",
    "domain": "algorithms",
    "date": "2026-10-06",
    "title": "OpenAI 声称复数矩阵乘法指数 ω ≤ 2.25",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未发布内部前沿模型",
    "summary": "目录第 107 族声称复数域上的矩阵乘法指数 ω≤9/4，即对每个 ε>0，可用 Oε(n^(9/4+ε)) 次算术运算完成方阵乘法。",
    "impact": "不能直接把 2.25 界推广到任意有限域或位复杂度，也不代表已有竞赛实用实现。Lean 范围说明包含复数域 9/4 界；本次未独立编译或审计。",
    "before": "降低一般矩阵乘法的渐近算术指数是长期研究目标。",
    "after": "复数域 ω ≤ 9/4（声明）",
    "featured": false,
    "sources": [
      {
        "title": "OpenAI 2026-10-06 官方发布",
        "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
        "type": "官方发布"
      },
      {
        "title": "原始论文",
        "url": "https://github.com/openai/math/blob/main/preprints/Matrix-Multiplication-Nine-Fourths-October-2-2026/paper.pdf",
        "type": "预印本"
      },
      {
        "title": "成果目录与发布说明",
        "url": "https://github.com/openai/math",
        "type": "官方仓库"
      },
      {
        "title": "Lean 形式化范围（未独立复核）",
        "url": "https://github.com/openai/math/blob/main/lean/docs/107.md",
        "type": "形式化说明"
      }
    ]
  },
  {
    "id": "cp-2026-openai-dft",
    "domain": "algorithms",
    "date": "2026-10-06",
    "title": "OpenAI 声称精确 DFT 突破 n log n 运算界",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未发布内部前沿模型",
    "summary": "目录第 130 族声称对所有长度 n，确定性精确 DFT 可用 O(n(log n)^(1−δ)) 次运算，δ=10^−13。模型允许精确复数运算、不受限系数和给定单位根，并计入标量准备与对数长度索引。",
    "impact": "这是特定算术模型的渐近结果，不能直接等同于浮点 FFT、NTT 或位运算加速。Lean 范围仅覆盖无界长度子序列上的任意小归一化电路成本，不覆盖所有长度的显式幂次节省；未独立验证。",
    "before": "经典 FFT 在常见模型中使用 O(n log n) 次运算。",
    "after": "O(n(log n)^(1−10^−13))（声明）",
    "featured": false,
    "sources": [
      {
        "title": "OpenAI 2026-10-06 官方发布",
        "url": "https://openai.com/index/sharing-ai-progress-in-mathematics/",
        "type": "官方发布"
      },
      {
        "title": "原始论文",
        "url": "https://github.com/openai/math/blob/main/preprints/An-explicit-power-saving-for-the-exact-discrete-Fourier-transform-September-25-2026/main.pdf",
        "type": "预印本"
      },
      {
        "title": "成果目录与发布说明",
        "url": "https://github.com/openai/math",
        "type": "官方仓库"
      },
      {
        "title": "Lean 形式化范围（未独立复核）",
        "url": "https://github.com/openai/math/blob/main/lean/docs/130.md",
        "type": "形式化说明"
      }
    ]
  },
  {
    "id": "cp-2026-openai-integer-multiplication",
    "domain": "algorithms",
    "date": "2026-10-06",
    "title": "OpenAI 发布整数乘法突破 n log n 位复杂度证明声明",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未发布内部前沿模型",
    "summary": "目录第 109 族。声称在固定有限字母表、多带图灵机模型中，对所有长度 n，两个 n 位整数可用确定性最坏时间 O(n(log n)^(1−κ)) 相乘，κ=2^−182。",
    "impact": "与此前精确复数 DFT 的算术模型不同，这是位复杂度声明；指数节省极小，不意味着实用速度改进。本次未取得对应 Lean 范围文档。 本次仅核对公开来源与范围，未独立验证证明或编译 Lean。",
    "before": "整数乘法 n log n 最优性猜想",
    "after": "低于 n log n 的位复杂度（声明）",
    "featured": false,
    "sources": [
      {
        "title": "原始论文",
        "url": "https://github.com/openai/math/blob/main/preprints/Integer-multiplication-below-n-log-n-September-23-2026/paper.pdf",
        "type": "预印本"
      },
      {
        "title": "第 109 族及伴随手稿目录",
        "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
        "type": "官方目录"
      }
    ]
  },
  {
    "id": "algorithms-2026-openai-permanent-border-cubic",
    "domain": "algorithms",
    "date": "2026-10-06",
    "title": "OpenAI 发布permanent 边界行列式复杂度的三次下界证明声明",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未发布内部前沿模型",
    "summary": "目录第 108 族。声称复数域 n×n permanent 的边界行列式复杂度为 Ω(n³)：即便允许仿射线性行列式表示的逐系数极限，矩阵规模仍须至少为三次量级。",
    "impact": "与网站已有算术公式 n⁴/log n 下界是不同计算模型。Lean 说明覆盖 exact 与 border 行列式表示，论文的代数分支程序推论不在所选陈述内；这一多项式下界本身不证明 VP ≠ VNP。 本站仅核对公开来源及形式化范围，未独立复核证明或编译 Lean。",
    "before": "permanent–determinant 表示下界",
    "after": "复数域 border complexity ≥ Ω(n³)",
    "featured": false,
    "sources": [
      {
        "title": "原始论文",
        "url": "https://github.com/openai/math/blob/main/preprints/A-cubic-lower-bound-for-border-determinantal-complexity-of-the-permanent-September-24-2026/A-cubic-lower-bound-for-border-determinantal-complexity-of-the-permanent-September-24-2026.pdf",
        "type": "证明手稿"
      },
      {
        "title": "官方成果目录：第 108 族",
        "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
        "type": "官方目录"
      },
      {
        "title": "Lean 范围说明（本站未编译）",
        "url": "https://github.com/openai/math/blob/main/lean/docs/108.md",
        "type": "形式化说明"
      }
    ]
  }
],
  17: [
  {
    "id": "math-2026-riemann-bound",
    "domain": "math",
    "date": "2026-08-10",
    "title": "Claude 将黎曼猜想相关无条件下界从 41.6% 推到 67.2%",
    "status": "progress",
    "evidenceLevel": "verified",
    "actor": "Anthropic / 专家数学家",
    "model": "Claude 未发布研究版本",
    "summary": "Claude 没有证明黎曼猜想，但在尝试中把位于临界线上的非平凡零点比例下界从 41.6% 提升至 67.2%。两位 Anthropic 数学家检查了论文，并给出 Lean 形式化。",
    "impact": "它展示了“失败的宏大目标”也可能副产出真正的新数学，长程多代理搜索与自动反驳开始形成研究方法。",
    "before": "41.6%",
    "after": "67.2%",
    "featured": true,
    "sources": [
      {
        "title": "Learning more about Claude's mathematical capabilities",
        "url": "https://www.anthropic.com/research/riemann-zeta",
        "type": "官方研究 + Lean"
      }
    ]
  },
  {
    "id": "math-2026-openai-hodge-cm-k3",
    "domain": "math",
    "date": "2026-10-06",
    "title": "OpenAI 的 CM 霍奇猜想声明补充 Lean；K3 相关手稿已撤回",
    "status": "review",
    "evidenceLevel": "reported",
    "actor": "OpenAI",
    "model": "OpenAI 未发布内部前沿模型",
    "summary": "第 032 族仍保留复 CM 阿贝尔簇在任意维数、余维的有理霍奇猜想证明声明，并于 10 月 26 日补充 Lean 材料。此前同族的 K3 曲面乘积结论已因依赖论证中的符号错误于 10 月 7 日撤回。",
    "impact": "官方历史记录同时撤回分裂阿贝尔八维簇的 Weil 类、K3 的 Kuga–Satake 对应及 K3 曲面乘积三篇手稿；不能继续将 K3 部分列作有效进展。CM 阿贝尔簇条目未在撤回名单中，Lean 032 的范围为有明确复乘数据的复阿贝尔簇全部有理霍奇类的代数性，不包含论文的 Tate 与标准猜想推论，也不解决一般霍奇猜想。保留 10 月 6 日首发日期，10 月 27 日核对更正；本站未独立验证证明或编译 Lean。",
    "before": "霍奇猜想的重要特殊类别",
    "after": "CM 特例补 Lean / K3 相关声明撤回",
    "featured": false,
    "sources": [
      {
        "title": "CM 阿贝尔簇有理霍奇猜想：现行手稿",
        "url": "https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026/paper.pdf",
        "type": "预印本"
      },
      {
        "title": "官方历史：10 月 7 日撤稿与 10 月 26 日新增形式化",
        "url": "https://github.com/openai/math/blob/main/history.md",
        "type": "撤稿与更新记录"
      },
      {
        "title": "Lean 032：CM 阿贝尔簇的形式化范围",
        "url": "https://github.com/openai/math/blob/main/lean/docs/032.md",
        "type": "形式化说明 · 本站未编译"
      }
    ]
  }
],
  16: [
    {
      "id": "math-2026-openai-hodge-cm-k3",
      "domain": "math",
      "date": "2026-10-06",
      "title": "OpenAI 发布霍奇猜想：CM 阿贝尔簇与 K3 乘积特例证明声明",
      "status": "review",
      "evidenceLevel": "reported",
      "actor": "OpenAI",
      "model": "OpenAI 未发布内部前沿模型",
      "summary": "目录第 032 族。声称证明所有复 CM 阿贝尔簇在任意维数、余维的有理霍奇猜想；同族另有射影复 K3 曲面任意有限乘积的证明声明。",
      "impact": "一般光滑复射影代数簇上的霍奇猜想不由这些特例解决。官方说明 CM 结果的生成流程属于常规评估流程的例外。当前家族目录未列 Lean 链接。 本次核对发布与范围，未独立验证数学证明或编译 Lean。",
      "before": "霍奇猜想的重要特殊类别",
      "after": "CM / K3 乘积特例（声明）",
      "featured": false,
      "sources": [
        {
          "title": "原始论文",
          "url": "https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-September-30-2026/paper.pdf",
          "type": "预印本"
        },
        {
          "title": "第 032 族及伴随手稿目录",
          "url": "https://github.com/openai/math/blob/main/CONTENTS.md",
          "type": "官方目录"
        }
      ]
    }
  ],
};

// Stable IDs retain compatibility with existing browser records and backups.
const LEGACY_ALGORITHM_DOMAINS = new Map(
  SEED_EVENTS.filter((event) => event.domain === "algorithms")
    .map((event) => [event.id, event.id.startsWith("cp-") ? "cp" : "math"])
);

const SEED_BUNDLE = { events: SEED_EVENTS, migrations: SEED_MIGRATIONS, revisions: SEED_REVISIONS };
// End bundled data

function migrateAlgorithmDomain(event) {
  const previousDomain = LEGACY_ALGORITHM_DOMAINS.get(event.id);
  return previousDomain && event.domain === previousDomain
    ? { ...event, domain: "algorithms" }
    : event;
}

function reviseSeedEvent(event, previous, seeds = SEED_BUNDLE.events) {
  if (!event || event.origin !== "seed" || event.editedAt) return event;
  if (!Object.keys(previous).every((key) =>
    JSON.stringify(event[key]) === JSON.stringify(previous[key]))) return event;
  const replacement = seeds.find((seed) => seed.id === previous.id);
  return replacement ? { ...event, ...replacement } : event;
}

function archiveStats(events) {
  const counts = Object.fromEntries(Object.keys(DOMAIN).map((domain) => [domain, 0]));
  const hosts = new Set();
  for (const event of events) {
    counts[event.domain]++;
    for (const source of event.sources || []) {
      try { hosts.add(new URL(source.url).hostname.replace(/^www\./, "")); } catch { /* Ignore invalid local URLs. */ }
    }
  }
  return { total: events.length, ...counts, sources: hosts.size };
}

const titleOrder = new Intl.Collator("zh-CN");

function byNewest(a, b) {
  return b.date.localeCompare(a.date) || titleOrder.compare(a.title, b.title);
}

const state = {
  events: [],
  domain: "all",
  status: "all",
  search: "",
  descending: true,
  currentId: null,
};

const elements = {
  list: document.querySelector("#timeline-list"),
  loading: document.querySelector("#archive-loading"),
  empty: document.querySelector("#empty-state"),
  visibleCount: document.querySelector("#visible-count"),
  detailDialog: document.querySelector("#detail-dialog"),
  detailContent: document.querySelector("#detail-content"),
  formDialog: document.querySelector("#form-dialog"),
  form: document.querySelector("#event-form"),
  toast: document.querySelector("#toast"),
};

let database;
let toastTimer;

function escapeHTML(value = "") {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;",
  })[character]);
}

function safeURL(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "#";
  } catch {
    return "#";
  }
}

const dateFormat = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
const monthFormat = new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "long" });

function formatDate(value) {
  return dateFormat.format(new Date(`${value}T00:00:00`));
}

function monthKey(value) {
  return value.slice(0, 7);
}

function monthLabel(value) {
  return monthFormat.format(new Date(`${value}-01T00:00:00`));
}

function uniqueId() {
  return globalThis.crypto?.randomUUID?.() || `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  toastTimer = setTimeout(() => elements.toast.classList.remove("visible"), 2200);
}

function openDatabase() {
  return new Promise((resolve, reject) => {
    let expired = false;
    const timeout = setTimeout(() => {
      expired = true;
      reject(new Error("本地存储响应超时"));
    }, 2500);
    let request;
    try {
      request = indexedDB.open("boundary-migration", 1);
    } catch (error) {
      clearTimeout(timeout);
      reject(error);
      return;
    }
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("milestones")) db.createObjectStore("milestones", { keyPath: "id" });
      if (!db.objectStoreNames.contains("meta")) db.createObjectStore("meta", { keyPath: "key" });
    };
    request.onsuccess = () => {
      clearTimeout(timeout);
      if (expired) request.result.close();
      else resolve(request.result);
    };
    request.onerror = () => {
      clearTimeout(timeout);
      reject(request.error);
    };
  });
}

function requestPromise(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function transactionPromise(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error || new Error("事务已取消"));
  });
}

async function storedVersion() {
  const readTransaction = database.transaction("meta", "readonly");
  const marker = await requestPromise(readTransaction.objectStore("meta").get("seed-version"));
  return Number(marker?.value || 0);
}

async function loadSeeds(currentVersion) {
  // The page and its complete archive always come from the same release.
  return SEED_BUNDLE;
}

async function ensureSeedData({ events, migrations, revisions }) {
  const transaction = database.transaction(["milestones", "meta"], "readwrite");
  // Another tab may have finished updating while the download was in progress.
  const marker = await requestPromise(transaction.objectStore("meta").get("seed-version"));
  const currentVersion = Number(marker?.value || 0);
  if (currentVersion >= SEED_VERSION) return;
  const store = transaction.objectStore("milestones");
  if (currentVersion === 0) {
    events.forEach((event) => store.put({ ...event, origin: "seed" }));
  } else {
    const migrationIds = new Set(Object.entries(migrations)
      .filter(([version]) => Number(version) > currentVersion && Number(version) <= SEED_VERSION)
      .flatMap(([, ids]) => ids));
    events.filter((event) => migrationIds.has(event.id)).forEach((event) => {
      const request = store.get(event.id);
      request.onsuccess = () => {
        if (!request.result) store.put({ ...event, origin: "seed" });
      };
    });
  }
  if (currentVersion > 0 && currentVersion < 10) {
    for (const id of LEGACY_ALGORITHM_DOMAINS.keys()) {
      const request = store.get(id);
      request.onsuccess = () => {
        if (!request.result) return;
        const migrated = migrateAlgorithmDomain(request.result);
        if (migrated !== request.result) store.put(migrated);
      };
    }
  }
  if (currentVersion > 0) {
    Object.entries(revisions)
      .filter(([version]) => Number(version) > currentVersion && Number(version) <= SEED_VERSION)
      .flatMap(([, previousSeeds]) => previousSeeds)
      .forEach((previous) => {
        const request = store.get(previous.id);
        request.onsuccess = () => {
          const revised = reviseSeedEvent(request.result, previous, events);
          if (revised !== request.result) store.put(revised);
        };
      });
  }
  transaction.objectStore("meta").put({ key: "seed-version", value: SEED_VERSION });
  await transactionPromise(transaction);
}

async function getEvents() {
  const transaction = database.transaction("milestones", "readonly");
  return requestPromise(transaction.objectStore("milestones").getAll());
}

async function putEvent(event) {
  const transaction = database.transaction("milestones", "readwrite");
  transaction.objectStore("milestones").put(event);
  await transactionPromise(transaction);
}

async function removeEvent(id) {
  const transaction = database.transaction("milestones", "readwrite");
  transaction.objectStore("milestones").delete(id);
  await transactionPromise(transaction);
}

async function replaceEvents(events) {
  const transaction = database.transaction(["milestones", "meta"], "readwrite");
  const store = transaction.objectStore("milestones");
  store.clear();
  events.forEach((event) => store.put(event));
  transaction.objectStore("meta").put({ key: "seed-version", value: SEED_VERSION });
  await transactionPromise(transaction);
}

// Keep the cards mounted while typing. A new record object invalidates its search text.
const searchIndex = new WeakMap();
let timelineGroups = [];

function searchText(event) {
  if (!searchIndex.has(event)) {
    const titles = (event.sources || []).map((source) => source.title);
    searchIndex.set(event, [event.title, event.summary, event.impact, event.actor, event.model, ...titles]
      .join(" ").toLowerCase());
  }
  return searchIndex.get(event);
}

function filterTimeline() {
  const query = state.search.trim().toLowerCase();
  let count = 0;
  for (const { section, cards } of timelineGroups) {
    let shown = 0;
    for (const { event, card } of cards) {
      const match = (state.domain === "all" || event.domain === state.domain)
        && (state.status === "all" || event.status === state.status)
        && (!query || searchText(event).includes(query));
      if (card.hidden === match) card.hidden = !match;
      if (match) shown++;
    }
    section.hidden = shown === 0;
    count += shown;
  }
  elements.visibleCount.textContent = count;
  elements.empty.hidden = count !== 0;
  elements.list.hidden = count === 0;
}

function evidenceClass(level) {
  return ["verified", "community"].includes(level) ? level : "reported";
}

function renderEvent(event) {
  const complexity = event.before || event.after ? `
    <div class="complexity">
      ${event.before ? `<span>${escapeHTML(event.before)}</span>` : ""}
      ${event.before && event.after ? '<b aria-hidden="true">→</b>' : ""}
      ${event.after ? `<span>${escapeHTML(event.after)}</span>` : ""}
    </div>` : "";

  return `
    <article class="event-card ${escapeHTML(event.domain)} ${event.featured ? "featured" : ""}">
      <div class="event-main">
        <div class="event-meta">
          <span class="domain-tag ${escapeHTML(event.domain)}">${DOMAIN[event.domain]}</span>
          <span class="status-tag">${STATUS[event.status] || "未分类"}</span>
          <span>${escapeHTML(event.actor || "未署名")}</span>
        </div>
        <h3 class="event-title">${escapeHTML(event.title)}</h3>
        <p class="event-summary">${escapeHTML(event.summary)}</p>
        ${complexity}
        <div class="evidence-row">
          <span><i class="${evidenceClass(event.evidenceLevel)}"></i>${EVIDENCE[event.evidenceLevel] || "来源待补"}</span>
          <span>${(event.sources || []).length} 个来源</span>
        </div>
      </div>
      <div class="event-side">
        <time class="event-date" datetime="${escapeHTML(event.date)}">${formatDate(event.date)}</time>
        <button class="event-open" type="button" data-event-id="${escapeHTML(event.id)}">查看证据</button>
      </div>
    </article>`;
}

function render() {
  const events = state.events.slice().sort(state.descending ? byNewest :
    (a, b) => a.date.localeCompare(b.date) || titleOrder.compare(a.title, b.title));
  const groups = new Map();
  events.forEach((event) => {
    const key = monthKey(event.date);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(event);
  });

  elements.list.innerHTML = [...groups.entries()].map(([month, monthEvents]) => `
    <section class="month-group" aria-labelledby="month-${month}">
      <h3 class="month-label" id="month-${month}">${monthLabel(month)}</h3>
      <div class="month-events">${monthEvents.map(renderEvent).join("")}</div>
    </section>`).join("");

  timelineGroups = [...groups.values()].map((items, index) => {
    const section = elements.list.children[index];
    const nodes = section.querySelectorAll(".event-card");
    return { section, cards: items.map((event, i) => ({ event, card: nodes[i] })) };
  });
  filterTimeline();
  for (const [key, value] of Object.entries(archiveStats(state.events))) {
    document.querySelector(`#stat-${key}`).textContent = value;
  }
}

function showDetail(id) {
  const event = state.events.find((item) => item.id === id);
  if (!event) return;
  state.currentId = id;
  const sources = (event.sources || []).map((source) => `
    <li><a href="${escapeHTML(safeURL(source.url))}" target="_blank" rel="noreferrer">
      <span>${escapeHTML(source.title)}</span><small>${escapeHTML(source.type || "来源")} ↗</small>
    </a></li>`).join("");

  elements.detailContent.innerHTML = `
    <div class="detail-domain">${DOMAIN[event.domain]} · ${formatDate(event.date)} · ${STATUS[event.status] || "未分类"}</div>
    <h2>${escapeHTML(event.title)}</h2>
    <p class="detail-lead">${escapeHTML(event.summary)}</p>
    <div class="detail-grid">
      <div><span>参与者 / 机构</span><strong>${escapeHTML(event.actor || "未注明")}</strong></div>
      <div><span>模型</span><strong>${escapeHTML(event.model || "未注明")}</strong></div>
      <div><span>旧边界</span><strong>${escapeHTML(event.before || "未量化")}</strong></div>
      <div><span>新结果</span><strong>${escapeHTML(event.after || "未量化")}</strong></div>
    </div>
    <div class="detail-impact"><h3>为什么重要</h3><p>${escapeHTML(event.impact || "尚未补充编辑说明。")}</p></div>
    <div class="source-list"><h3>证据与来源 · ${EVIDENCE[event.evidenceLevel] || "待补充"}</h3><ul>${sources || "<li>暂无来源</li>"}</ul></div>`;
  elements.detailDialog.showModal();
}

function openForm(event = null) {
  elements.form.reset();
  document.querySelector("#form-title").textContent = event ? "编辑里程碑" : "补充里程碑";
  const fields = elements.form.elements;
  if (event) {
    fields.id.value = event.id;
    ["domain", "date", "title", "status", "evidenceLevel", "actor", "model", "summary", "impact", "before", "after"].forEach((key) => {
      fields[key].value = event[key] || "";
    });
    fields.sourceTitle.value = event.sources?.[0]?.title || "";
    fields.sourceUrl.value = event.sources?.[0]?.url || "";
  } else {
    fields.id.value = "";
    fields.date.value = new Date().toISOString().slice(0, 10);
    fields.status.value = "progress";
    fields.evidenceLevel.value = "reported";
  }
  elements.formDialog.showModal();
}

async function saveForm(formData) {
  const existing = state.events.find((event) => event.id === formData.get("id"));
  const event = {
    ...(existing || {}),
    id: existing?.id || uniqueId(),
    domain: formData.get("domain"),
    date: formData.get("date"),
    title: formData.get("title").trim(),
    status: formData.get("status"),
    evidenceLevel: formData.get("evidenceLevel"),
    actor: formData.get("actor").trim(),
    model: formData.get("model").trim(),
    summary: formData.get("summary").trim(),
    impact: formData.get("impact").trim(),
    before: formData.get("before").trim(),
    after: formData.get("after").trim(),
    sources: [{ title: formData.get("sourceTitle").trim(), url: safeURL(formData.get("sourceUrl")), type: existing?.sources?.[0]?.type || "手动补充" }],
    origin: existing?.origin || "local",
    editedAt: new Date().toISOString(),
  };
  await putEvent(event);
  const index = state.events.findIndex((item) => item.id === event.id);
  if (index >= 0) state.events.splice(index, 1, event);
  else state.events.push(event);
  render();
  elements.formDialog.close();
  showToast(existing ? "里程碑已更新" : "里程碑已保存到本地");
}

function exportData() {
  const payload = JSON.stringify({
    schema: "boundary-migration/v1",
    exportedAt: new Date().toISOString(),
    milestones: state.events,
  }, null, 2);
  const url = URL.createObjectURL(new Blob([payload], { type: "application/json" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `boundary-migration-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("备份已导出");
}

async function importData(file) {
  const payload = JSON.parse(await file.text());
  if (!Array.isArray(payload.milestones)) throw new Error("文件中没有 milestones 数组");
  const valid = payload.milestones.every((event) => event.id && event.date && event.title && Object.hasOwn(DOMAIN, event.domain));
  if (!valid) throw new Error("里程碑数据格式不完整");
  if (!confirm(`将用备份中的 ${payload.milestones.length} 条记录覆盖当前本地数据，继续吗？`)) return;
  await replaceEvents(payload.milestones.map(migrateAlgorithmDomain));
  state.events = await getEvents();
  render();
  showToast("本地档案已恢复");
}

function clearFilters() {
  state.domain = "all";
  state.status = "all";
  state.search = "";
  document.querySelectorAll("[data-domain]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.domain === "all")));
  syncStatusFilter();
  document.querySelector("#search-input").value = "";
  filterTimeline();
}

function syncStatusFilter() {
  document.querySelector("#status-value").textContent = STATUS[state.status] || "全部";
  document.querySelectorAll("[data-status]").forEach(option => {
    const selected = option.dataset.status === state.status;
    option.setAttribute("aria-selected", String(selected));
    option.tabIndex = selected ? 0 : -1;
  });
}

function bindStatusFilter() {
  const toggle = document.querySelector("#status-toggle");
  const menu = document.querySelector("#status-options");
  const options = [...menu.querySelectorAll("[data-status]")];
  const close = (focus = false) => {
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    if (focus) toggle.focus({ preventScroll: true });
  };
  const open = () => {
    menu.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    options.find(option => option.dataset.status === state.status).focus({ preventScroll: true });
  };
  toggle.addEventListener("click", () => menu.hidden ? open() : close());
  toggle.addEventListener("keydown", event => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      open();
    }
  });
  menu.addEventListener("click", event => {
    const option = event.target.closest("[data-status]");
    if (!option) return;
    state.status = option.dataset.status;
    syncStatusFilter();
    close(true);
    filterTimeline();
  });
  menu.addEventListener("keydown", event => {
    const current = options.indexOf(document.activeElement);
    const moves = { ArrowDown: (current + 1) % options.length,
      ArrowUp: (current + options.length - 1) % options.length, Home: 0, End: options.length - 1 };
    if (Object.hasOwn(moves, event.key)) {
      event.preventDefault();
      options[moves[event.key]].focus({ preventScroll: true });
    } else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab") close();
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".status-filter")) close();
  });
}

function bindEvents() {
  bindStatusFilter();
  document.querySelectorAll("[data-domain]").forEach((button) => button.addEventListener("click", () => {
    state.domain = button.dataset.domain;
    document.querySelectorAll("[data-domain]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    filterTimeline();
  }));

  document.querySelector("#search-input").addEventListener("input", (event) => {
    state.search = event.target.value;
    filterTimeline();
  });

  document.querySelector("#sort-button").addEventListener("click", (event) => {
    state.descending = !state.descending;
    event.currentTarget.textContent = state.descending ? "最新优先 ↓" : "最早优先 ↑";
    render();
  });

  elements.list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-event-id]");
    if (button) showDetail(button.dataset.eventId);
  });

  document.querySelector("#add-button").addEventListener("click", () => openForm());
  document.querySelector("#export-button").addEventListener("click", exportData);
  document.querySelector("#clear-filters").addEventListener("click", clearFilters);

  document.querySelector("#import-input").addEventListener("change", async (event) => {
    const [file] = event.target.files;
    if (!file) return;
    try { await importData(file); } catch (error) { showToast(`导入失败：${error.message}`); }
    event.target.value = "";
  });

  elements.form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try { await saveForm(new FormData(elements.form)); } catch (error) { showToast(`保存失败：${error.message}`); }
  });

  document.querySelector("#edit-event").addEventListener("click", () => {
    const event = state.events.find((item) => item.id === state.currentId);
    elements.detailDialog.close();
    if (event) openForm(event);
  });

  document.querySelector("#delete-event").addEventListener("click", async () => {
    const event = state.events.find((item) => item.id === state.currentId);
    if (!event || !confirm(`删除“${event.title}”？此操作只影响当前浏览器。`)) return;
    await removeEvent(event.id);
    state.events = state.events.filter((item) => item.id !== event.id);
    elements.detailDialog.close();
    render();
    showToast("里程碑已删除");
  });

  document.querySelectorAll(".close-dialog, .cancel-dialog").forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));
  document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  }));
}

function setArchiveReady(ready) {
  for (const id of ["add-button", "export-button", "import-input", "edit-event", "delete-event"]) {
    document.getElementById(id).disabled = !ready;
  }
}

async function init() {
  bindEvents();
  setArchiveReady(false);
  state.events = SEED_BUNDLE.events;
  elements.loading.hidden = true;
  render();
  let currentVersion = 0;
  let localReady = false;
  try {
    database = await openDatabase();
    currentVersion = await storedVersion();
    if (currentVersion) {
      state.events = await getEvents();
      render();
      localReady = true;
    }
    if (currentVersion < SEED_VERSION) {
      const seeds = await loadSeeds(currentVersion);
      await ensureSeedData(seeds);
    }
    state.events = await getEvents();
    render();
    localReady = true;
  } catch (error) {
    console.error(error);
    elements.loading.hidden = false;
    elements.loading.textContent = localReady
      ? "本地档案暂时无法更新，已保留现有记录。"
      : "本地保存暂不可用，仍可浏览和筛选全部公开档案。";
  }
  setArchiveReady(localReady);
}

if (SEED_BUNDLE.published && typeof navigator !== "undefined" && "serviceWorker" in navigator) {
  navigator.serviceWorker.addEventListener("message", event => {
    if (event.data === "frontier-update") document.querySelector("#update-available").hidden = false;
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./home-worker.js").catch(error => console.warn("首页缓存不可用", error));
  });
}

init();
