(function () {
  const DATA = {
    zh: {
      nav: {
        about: "关于",
        pubs: "论文成果",
        projects: "项目与竞赛",
        honors: "荣誉与技术栈",
        langBtn: "EN / 中文"
      },
      hero: {
        name: "翁唯杰",
        subName: "Weijie Weng",
        affil: "成都工业学院 · 大数据学院 · 数据科学与大数据技术",
        bio: "专注于计算机视觉实时目标检测、红外弱小目标检测（IRSTD）评测审计与预算一致性理论、Apple Silicon (CoreML / ANE) 端侧低延迟推理系统以及大模型文本指纹溯源。坚持“理论可解释 + 字节级可复现（SHA-256 账本校验）+ 端到端工程落地”的科研实践路线。",
        interests: [
          "🎯 实时目标检测与实例级关联 (RT-DETR / RT-PCAM)",
          "🌡️ 红外弱小目标检测与评测理论 (IRSTD)",
          "⚡ 端侧加速与异步多模态复核 (CoreML ANE / Edge VLM)",
          "🔍 大模型文本溯源与指纹识别 (LLM Provenance)"
        ],
        copyEmailToast: "已复制邮箱：kakeisjackh@hotmail.com"
      },
      impacts: [
        { val: "3 篇", lbl: "第一作者学术论文（2 篇 SCI 在审/推进 + 1 篇中文期刊拟录用）" },
        { val: "84 / 84", lbl: "SHA-256 字节级开源评测账本与最小修复补丁" },
        { val: "25.11 ms", lbl: "Apple M5 端到端实时视频检测与关联入队均值延迟" },
        { val: "1 项软著 + 队长获奖", lbl: "国家计算机软件著作权（一作）与校级“奔腾杯”三等奖" }
      ],
      pubSection: {
        title: "代表性论文成果",
        note: "注：审稿阶段论文仅展示核心思想、公开图表与开源复现仓库，不公开未发表稿件全文。",
        filters: [
          { key: "all", label: "全部论文 (3)" },
          { key: "sci", label: "英文 SCI 期刊 (2)" },
          { key: "cn", label: "中文期刊 (1)" }
        ]
      },
      publications: [
        {
          id: "irstd-ipt",
          type: "sci",
          venue: "Infrared Physics & Technology (Elsevier · SCI)",
          roleBadge: "第一作者",
          statusBadge: "投稿审阅中 · 复现代码已开源",
          title: "Non-Monotonicity of Unmatched False-Alarm Area in Infrared Small-Target Detection: Pixel-State Transitions and Budget-Consistent Evaluation",
          subtitle: "红外弱小目标检测中未匹配虚警面积的非单调性：像素状态转移与预算一致性评价",
          authorsHTML: "<strong>Weijie Weng (翁唯杰)</strong>, Hui Ma* (马慧, 通讯作者), Yuefan Li",
          kpis: [
            { v: "Δu = D − R − P", l: "精确像素状态转移恒等式（51.2万 + 845万次转移零误差核验）" },
            { v: "76 / 88 组反弹", l: "跨 3 数据集神经检测与滤波扫描普遍非单调，插值偏差最高 +92.00 pp" },
            { v: "35/35 & 84/84", l: "4 套主流开源评测器可执行证人审计 + SHA-256 完整整数计数账本" }
          ],
          bullets: [
            "揭示结构性虚警反弹机理：严格证明提高二值化阈值时，已匹配连通域分裂产生未匹配碎片会导致面积虚警率 Fa 反向升高（当且仅当降级像素 D > R + P）。",
            "预算一致性评价协议：提出确定性可行包络 E(H) 与归一化局部阶梯面积 A_step(H)，彻底消除跨预算边界 H 的线性插值失真与检测器排名翻转。",
            "消除 FP32 饱和盲区与开源补丁：揭示 logit > 24 ln 2 ≈ 16.64 引发的单精度 Sigmoid 1.0 锁死现象，通过未压缩 logit 网格恢复高置信低虚警工作点，并开源 4 套上游评测器最小修复补丁。"
          ],
          figures: [
            { src: "./assets/ir_graphical_abstract.png", alt: "IRSTD Graphical Abstract" }
          ],
          figCaption: "图 1｜Graphical Abstract（点击图片可放大）：2×2 矩阵汇总像素状态转移反弹机理（Δu = D − R − P）、预算一致性协议 E(H)/A_step(H)、开源评测器缺陷补丁与未压缩 Logit 恢复效果。",
          codeUrl: "https://github.com/wwj0711/irstd-false-alarm-evaluation",
          codeLabel: "GitHub 开源账本与核验脚本",
          bibtex: `@article{weng2026nonmonotonicity,
  title   = {Non-Monotonicity of Unmatched False-Alarm Area in Infrared Small-Target Detection: Pixel-State Transitions and Budget-Consistent Evaluation},
  author  = {Weng, Weijie and Ma, Hui and Li, Yuefan},
  journal = {Infrared Physics \\& Technology},
  year    = {2026},
  note    = {Submitted manuscript; code: https://github.com/wwj0711/irstd-false-alarm-evaluation}
}`
        },
        {
          id: "rt-pcam-jrtip",
          type: "sci",
          venue: "Journal of Real-Time Image Processing (Springer · SCI)",
          roleBadge: "第一作者",
          statusBadge: "终稿推进 · 核心策略与缓存已开源",
          title: "RT-PCAM: Selective Wearer Association for Real-Time Safety Helmet Monitoring",
          subtitle: "RT-PCAM：面向实时安全帽监测的选择性佩戴者关联、违规状态追踪与复核容量分析",
          authorsHTML: "<strong>Weijie Weng (翁唯杰)</strong>, Hui Ma* (马慧, 通讯作者), Boyang Zhang",
          kpis: [
            { v: "−29.03% / −42.11%", l: "SH17 误报降幅与人工复核队列缩减（双预算下即时召回达 82.21%）" },
            { v: "265 / 319 消歧", l: "13 段实景施工视频门控姿态 + 因果轨迹历史解决冲突（抽审 92/96 正确）" },
            { v: "25.11 ms / 帧", l: "Apple M5 端到端视频处理均值延迟（中位数 23.61 ms，满足 30 Hz 实时性）" }
          ],
          bullets: [
            "四态违规流向追踪框架（A/U/C/M）：突破传统框级 mAP 盲区，逐实例追踪每个违规人员流向，严格分离“可恢复的复核暂缓（U）”与“不可恢复的匹配丢失（M）”。",
            "保留弱证据的双向唯一关联与门控姿态：将低置信安全帽候选保留至 0.25 抑制误报（Hard Hats v2 降误报 21.6%–28.7%），仅在共享头部归属冲突时按需触发轻量解剖关键点与单向轨迹确认。",
            "有限人工复核容量交叉分析：精确刻画在受限复核吞吐与充裕复核容量下，置信度筛选何时净增或净减最终挽回的违规总数。"
          ],
          figures: [
            { src: "./assets/jrtip_fig1.png", alt: "RT-PCAM Association and Timing Boundary" },
            { src: "./assets/jrtip_fig4.png", alt: "RT-PCAM Cross-Platform Hardware Latency" }
          ],
          figCaption: "图 2｜左：共享头部冲突场景下的双向唯一归属与同步/异步计时边界；右：Apple M5 ANE / A100 / T4 跨平台检测耗时、微秒级 CPU 关联开销与 13 段视频端到端延迟分布（点击放大）。",
          codeUrl: "https://github.com/wwj0711/RT-PCAM",
          codeLabel: "GitHub 开源策略与缓存复现",
          bibtex: `@article{weng2026rtpcam,
  title   = {RT-PCAM: Selective Wearer Association for Real-Time Safety Helmet Monitoring},
  author  = {Weng, Weijie and Ma, Hui and Zhang, Boyang},
  journal = {Journal of Real-Time Image Processing},
  year    = {2026},
  note    = {Submitted manuscript; code: https://github.com/wwj0711/RT-PCAM}
}`
        },
        {
          id: "ppe-iot-cn",
          type: "cn",
          venue: "《物联网技术》 (Internet of Things Technologies)",
          roleBadge: "第一作者",
          statusBadge: "拟录用",
          title: "基于 RT-DETR 与三态规则判定的 PPE 合规检测与预警系统",
          subtitle: "PPE Compliance Detection and Early-Warning System Based on RT-DETR and Tri-State Rule Decision",
          authorsHTML: "<strong>翁唯杰</strong>，马慧*（通讯作者），张博洋",
          kpis: [
            { v: "0.7796 mAP@0.5", l: "SH17 测试集端到端目标检测精度（Stage2-B 进一步拓展至 0.8120）" },
            { v: "98.55% 一致率", l: "300 例双盲人工复核审计中的明确判定一致率" },
            { v: "−66.1% 误报率", l: "保守三态几何规则将每百人误报由 10.02 降至 3.40" }
          ],
          bullets: [
            "针对施工现场多人遮挡与头部截断出画导致的误报难题，将 RT-DETR 检测器与融合几何包含关系、唯一归属约束的“合规 / 违规 / 待判”三态规则引擎相结合，完成从算法验证到 Web 预警台账的闭环设计。"
          ],
          figures: [],
          figCaption: "",
          codeUrl: "https://github.com/wwj0711/RT-PCAM",
          codeLabel: "关联开源评估组件",
          bibtex: `@article{weng2026ppecn,
  title   = {基于 RT-DETR 与三态规则判定的 PPE 合规检测与预警系统},
  author  = {翁唯杰 and 马慧 and 张博洋},
  journal = {物联网技术},
  year    = {2026},
  note    = {拟录用}
}`
        }
      ],
      projSection: {
        title: "工程系统与竞赛项目"
      },
      projects: [
        {
          id: "ppe-platform",
          badge: "端到端工程落地 · 2026“奔腾杯”获奖作品（队长）",
          title: "基于 RT-DETR、CoreML 端侧加速与多模态异步复核的 PPE 智能预警平台",
          period: "项目负责人 / 队长 ｜ 2025 – 2026",
          summary: "面向施工安监场景研发的全栈实时视觉监测平台：前端主链路在 Apple Neural Engine (CoreML) 上实现 30 Hz 级实时检测与几何三态/四态判定，中后端通过只读异步队列接入截止时间感知调度与多模态视觉语言模型（VLM）二级复核旁路，配套告警证据抽屉、硬件串口联动与自动化回归测试套件。",
          diagramType: "ppe",
          bullets: [
            "端侧硬件加速：将 RT-DETR 编译部署至 Apple CoreML (ANE)，640×640 单帧推理耗时由 CPU 1,587 ms 压降至 37.9 ms（加速逾 40 倍），结合轨迹有效期门控无损卸载 43.9%+ 冗余姿态计算。",
            "安全只读多模态复核旁路：设计结构化有头门控抑制残缺裁剪幻觉，异步生成自然语言风险说明与复核建议，绝不阻塞实时主检测环或篡改原始证据台账。",
            "模块化软件工程：采用 Flask Blueprints 模块化架构、SQLite 持久化证据库、串口声光报警硬件联动及 6 套前后端单元测试与安全回归套件。"
          ],
          stack: ["PyTorch", "RT-DETR / YOLO11-Pose", "CoreML (Apple ANE)", "Edge VLM Arbitration", "Flask Blueprints", "SQLite", "ECharts", "Hardware Serial Linkage"],
          links: [
            { label: "查看 RT-PCAM 核心开源仓", url: "https://github.com/wwj0711/RT-PCAM", primary: true }
          ]
        },
        {
          id: "kaggle-name-that-llm",
          badge: "Kaggle Featured Code Competition",
          title: "Name That LLM — 18 种前沿大语言模型短文本指纹溯源与归因竞赛",
          period: "Kaggle 参赛项目 ｜ 2026 – 2027",
          summary: "针对约 4,000 段无标签短文本段落，在来自 OpenAI、Google、Anthropic、Qwen、ZAI 等机构的 18 个前沿大语言模型（K = 18）之间进行精确作者归因（Model Attribution），服务于生成式 AI 内容溯源与开放基准防污染审计。",
          diagramType: "kaggle",
          bullets: [
            "任务挑战与评估准则：短段落缺乏长文主题线索，且模型输出分布不均衡；官方采用宏平均平衡准确率（Macro Balanced Accuracy，即 18 类逐类召回率均值）严格考察长尾与易混淆同族模型区分能力。",
            "多维指纹建模路线：融合词法/句法微观文体学特征（标点节奏、功能词分布、长度熵）与预训练编码器语义表征，结合多折分层交叉验证与类别先验温度校准优化平衡召回。",
            "多模型评测工程协同：结合自研本地多模型对比评测工作台（支持并行任务分发、共享记忆账本与结构化 JSON 审计），高效迭代特征与集成策略。"
          ],
          stack: ["Python", "Transformers", "Stylometric Fingerprinting", "Stratified CV", "Probability Calibration", "Macro Balanced Accuracy", "Kaggle Notebooks"],
          links: [
            { label: "Kaggle 竞赛主页", url: "https://www.kaggle.com/competitions/name-that-llm", primary: true },
            { label: "我的 Kaggle 主页 (wwj0711)", url: "https://www.kaggle.com/wwj0711", primary: false }
          ]
        }
      ],
      honorsSection: {
        title: "知识产权、获奖与技术栈",
        honorsTitle: "🏅 知识产权与竞赛荣誉",
        skillsTitle: "🛠️ 核心技术栈与科研工具",
        honors: [
          {
            t: "国家计算机软件著作权（第一著作权人 / 独立开发）",
            s: "《智能家居软件 1.0》 ｜ 登记号：2025SR1836614（2025 年获批）"
          },
          {
            t: "2026 年成都工业学院“奔腾杯”软件作品大赛（人工智能实践）三等奖",
            s: "担任“安全之眼队”队长（排名第 1） ｜ 作品编号：2026120011"
          },
          {
            t: "学术英语与审稿级开源复现工程",
            s: "通过全国大学英语六级（CET-6）；熟练掌握 Elsevier / Springer 双栏 LaTeX 英文论文写作、精确有理数核验与 SHA-256 数据溯源归档"
          }
        ],
        skills: [
          {
            cat: "计算机视觉与机器学习",
            desc: "PyTorch、RT-DETR / YOLO 系列检测与姿态估计、红外弱小目标检测（IRSTD）、共形预测与风险控制（LTT / Delayed ACI）、Scikit-learn / XGBoost"
          },
          {
            cat: "端侧推理与全栈系统",
            desc: "Apple CoreML / ANE & MPS FP16 端侧加速、轻量多模态模型本地部署、Python (Flask) 模块化后端、HTML/CSS/JS 数据可视化前端、自动化回归测试"
          },
          {
            cat: "算力流水线与科研绘图",
            desc: "Linux、NVIDIA A100 / T4 云端多种子训练与评测流水线、Git / GitHub、LaTeX、600 DPI 出版级科研矢量插图设计"
          }
        ]
      },
      modal: {
        bibTitle: "BibTeX 引用格式",
        copyBtn: "复制 BibTeX",
        copiedToast: "已复制 BibTeX 到剪贴板",
        closeBtn: "关闭"
      },
      footer: {
        left: "© 2026 翁唯杰 (Weijie Weng) · 成都工业学院大数据学院",
        right: "部署于 GitHub Pages · 双语学术与项目主页"
      }
    },

    en: {
      nav: {
        about: "About",
        pubs: "Publications",
        projects: "Projects",
        honors: "Honors & Skills",
        langBtn: "中文 / EN"
      },
      hero: {
        name: "Weijie Weng",
        subName: "翁唯杰",
        affil: "B.Eng. Candidate, School of Data Science, Chengdu Technological University",
        bio: "My research focuses on real-time visual detection and instance-level association, evaluation theory and budget consistency in infrared small-target detection (IRSTD), low-latency edge inference on Apple Silicon (CoreML / ANE) with multimodal arbitration, and frontier LLM text provenance. I emphasize theoretically grounded methods backed by bit-exact, SHA-256-verified open-source reproducibility.",
        interests: [
          "🎯 Real-Time Detection & Wearer Association (RT-DETR / RT-PCAM)",
          "🌡️ Infrared Small-Target Detection & Evaluation Theory (IRSTD)",
          "⚡ Edge AI & Asynchronous VLM Arbitration (CoreML ANE)",
          "🔍 LLM Attribution & Text Fingerprinting"
        ],
        copyEmailToast: "Copied email: kakeisjackh@hotmail.com"
      },
      impacts: [
        { val: "3 Papers", lbl: "First-author manuscripts (2 SCI journals under review/submission + 1 accepted CN journal)" },
        { val: "84 / 84", lbl: "SHA-256 verified open-source integer ROC ledgers & minimal evaluator patches" },
        { val: "25.11 ms", lbl: "Mean end-to-end real-time video processing latency on Apple M5" },
        { val: "1 IP + Award", lbl: "National Software Copyright (Sole Developer) & Pentium Cup 3rd Prize (Captain)" }
      ],
      pubSection: {
        title: "Selected Publications",
        note: "Note: For manuscripts under review, only conceptual summaries, public figures, and open-source verification repositories are shared (no full preprints).",
        filters: [
          { key: "all", label: "All (3)" },
          { key: "sci", label: "SCI Journals (2)" },
          { key: "cn", label: "Chinese Journal (1)" }
        ]
      },
      publications: [
        {
          id: "irstd-ipt",
          type: "sci",
          venue: "Infrared Physics & Technology (Elsevier · SCI)",
          roleBadge: "First Author",
          statusBadge: "Submitted · Code & Audit Public",
          title: "Non-Monotonicity of Unmatched False-Alarm Area in Infrared Small-Target Detection: Pixel-State Transitions and Budget-Consistent Evaluation",
          subtitle: "红外弱小目标检测中未匹配虚警面积的非单调性：像素状态转移与预算一致性评价",
          authorsHTML: "<strong>Weijie Weng</strong>, Hui Ma* (Corresponding), Yuefan Li",
          kpis: [
            { v: "Δu = D − R − P", l: "Exact Matched-Pixel Demotion Identity (0 error across 512k + 8.45M transitions)" },
            { v: "76 / 88 Rebounds", l: "Widespread false-alarm rebounds across 3 datasets; raw interpolation error up to +92.00 pp" },
            { v: "35/35 & 84/84", l: "Pinned open-source evaluator audits + byte-verified SHA-256 integer count ledgers" }
          ],
          bullets: [
            "Structural Rebound Mechanism: Proves that raising thresholds monotonically shrinks masks yet splits matched components into unmatched fragments, increasing false-alarm area Fa iff demoted pixels D > R + P.",
            "Budget-Consistent Protocol: Introduces the deterministic feasible envelope E(H) and normalized partial step area A_step(H), eliminating linear interpolation bias across budget ceiling H and preventing paired detector rank reversals.",
            "FP32 Saturation Recovery & Minimal Patches: Identifies single-precision Sigmoid saturation above 24 ln 2 ≈ 16.64 locking foreground and clutter at 1.0; recovers low-Fa operating points via unsquashed pre-sigmoid logit grids and releases minimal patches for 4 upstream evaluators."
          ],
          figures: [
            { src: "./assets/ir_graphical_abstract.png", alt: "IRSTD Graphical Abstract" }
          ],
          figCaption: "Fig. 1 | Graphical Abstract (click to zoom): 2×2 overview of the matched-pixel demotion law (Δu = D − R − P), budget-consistent protocol E(H)/A_step(H), upstream evaluator patches, and unsquashed logit recovery.",
          codeUrl: "https://github.com/wwj0711/irstd-false-alarm-evaluation",
          codeLabel: "GitHub Code & Exact Ledgers",
          bibtex: `@article{weng2026nonmonotonicity,
  title   = {Non-Monotonicity of Unmatched False-Alarm Area in Infrared Small-Target Detection: Pixel-State Transitions and Budget-Consistent Evaluation},
  author  = {Weng, Weijie and Ma, Hui and Li, Yuefan},
  journal = {Infrared Physics \\& Technology},
  year    = {2026},
  note    = {Submitted manuscript; code: https://github.com/wwj0711/irstd-false-alarm-evaluation}
}`
        },
        {
          id: "rt-pcam-jrtip",
          type: "sci",
          venue: "Journal of Real-Time Image Processing (Springer · SCI)",
          roleBadge: "First Author",
          statusBadge: "Manuscript Finalized · Code & Caches Public",
          title: "RT-PCAM: Selective Wearer Association for Real-Time Safety Helmet Monitoring",
          subtitle: "面向实时安全帽监测的选择性佩戴者关联、违规流向追踪与有限复核容量分析",
          authorsHTML: "<strong>Weijie Weng</strong>, Hui Ma* (Corresponding), Boyang Zhang",
          kpis: [
            { v: "−29.03% / −42.11%", l: "SH17 false-alert & review-queue reduction (82.21% immediate recall under dual budgets)" },
            { v: "265 / 319 Resolved", l: "Contested video ownership conflicts resolved via gated pose & causal track history" },
            { v: "25.11 ms / frame", l: "Mean end-to-end streaming latency on Apple M5 (median 23.61 ms, within 30 Hz budget)" }
          ],
          bullets: [
            "Four-State Violation Tracing (A/U/C/M): Goes beyond box-level mAP to trace individual workers through association and screening, explicitly separating recoverable review referrals (U) from irrecoverable missing matches (M).",
            "Evidence-Retaining Association & Conflict-Gated Pose: Enforces bidirectional person–head uniqueness while retaining weak helmet cues down to 0.25 (−21.6% to −28.7% false alerts on Hard Hats v2), triggering lightweight anatomical pose scoring and past-only track confirmation strictly on contested heads.",
            "Finite Review-Capacity Crossover Analysis: Characterizes exact human-review throughput regimes where confidence screening increases versus decreases total recovered violations."
          ],
          figures: [
            { src: "./assets/jrtip_fig1.png", alt: "RT-PCAM Association and Timing Boundary" },
            { src: "./assets/jrtip_fig4.png", alt: "RT-PCAM Cross-Platform Hardware Latency" }
          ],
          figCaption: "Fig. 2 | Left: Shared-head ownership ambiguity, bidirectional unique association, and sync/async timing boundary; Right: Cross-platform detector latency (Apple M5 ANE / A100 / T4), microsecond CPU association cost, and end-to-end video latency (click to zoom).",
          codeUrl: "https://github.com/wwj0711/RT-PCAM",
          codeLabel: "GitHub Policies & Prediction Caches",
          bibtex: `@article{weng2026rtpcam,
  title   = {RT-PCAM: Selective Wearer Association for Real-Time Safety Helmet Monitoring},
  author  = {Weng, Weijie and Ma, Hui and Zhang, Boyang},
  journal = {Journal of Real-Time Image Processing},
  year    = {2026},
  note    = {Submitted manuscript; code: https://github.com/wwj0711/RT-PCAM}
}`
        },
        {
          id: "ppe-iot-cn",
          type: "cn",
          venue: "Internet of Things Technologies (《物联网技术》)",
          roleBadge: "First Author",
          statusBadge: "Provisionally Accepted (拟录用)",
          title: "PPE Compliance Detection and Early-Warning System Based on RT-DETR and Tri-State Rule Decision",
          subtitle: "基于 RT-DETR 与三态规则判定的 PPE 合规检测与预警系统",
          authorsHTML: "<strong>Weijie Weng</strong>, Hui Ma*, Boyang Zhang",
          kpis: [
            { v: "0.7796 mAP@0.5", l: "End-to-end detection accuracy on SH17 test split (extended to 0.8120 in Stage2-B)" },
            { v: "98.55% Agreement", l: "Definite-decision consistency across a 300-person blind human audit" },
            { v: "−66.1% False Alerts", l: "Conservative tri-state geometric rules cut false alerts per 100 workers from 10.02 to 3.40" }
          ],
          bullets: [
            "Integrates RT-DETR with a frozen geometric ownership rule engine outputting Compliant / Violation / Pending states to suppress occlusion and out-of-frame head false alarms in construction monitoring."
          ],
          figures: [],
          figCaption: "",
          codeUrl: "https://github.com/wwj0711/RT-PCAM",
          codeLabel: "Related Open-Source Components",
          bibtex: `@article{weng2026ppecn,
  title   = {PPE Compliance Detection and Early-Warning System Based on RT-DETR and Tri-State Rule Decision},
  author  = {Weng, Weijie and Ma, Hui and Zhang, Boyang},
  journal = {Internet of Things Technologies},
  year    = {2026},
  note    = {Provisionally accepted}
}`
        }
      ],
      projSection: {
        title: "Featured Systems & Competitions"
      },
      projects: [
        {
          id: "ppe-platform",
          badge: "Full-Stack Edge-to-Web System · 2026 Pentium Cup Award (Captain)",
          title: "Real-Time PPE Compliance Detection & Asynchronous Multimodal Review Platform",
          period: "Project Lead / Team Captain ｜ 2025 – 2026",
          summary: "An end-to-end industrial safety monitoring system pairing sub-33 ms Apple Neural Engine (CoreML) synchronous inference and geometric ownership rules with a non-blocking, deadline-aware secondary review queue and read-only vision-language model (VLM) arbitration bypass.",
          diagramType: "ppe",
          bullets: [
            "Edge Hardware Acceleration: Compiled RT-DETR to Apple CoreML (ANE), cutting 640×640 inference latency from 1,587 ms on CPU down to 37.9 ms/frame (>40× speedup), while track-validity gating lossless-offloads 43.9%+ of redundant pose calls.",
            "Safe Read-Only Multimodal Bypass: Structural head-present gating prevents cropped-torso VLM hallucinations while generating asynchronous risk explanations without blocking the real-time loop or mutating primary audit records.",
            "Production-Grade Modular Architecture: Built on Flask Blueprints, SQLite audit ledgers, ECharts analytics, serial hardware alarm linkage, and 6 automated unit & UI regression test suites."
          ],
          stack: ["PyTorch", "RT-DETR / YOLO11-Pose", "CoreML (Apple ANE)", "Edge VLM Arbitration", "Flask Blueprints", "SQLite", "ECharts", "Serial Alarm Hardware"],
          links: [
            { label: "RT-PCAM Open-Source Repo", url: "https://github.com/wwj0711/RT-PCAM", primary: true }
          ]
        },
        {
          id: "kaggle-name-that-llm",
          badge: "Kaggle Featured Code Competition",
          title: "Name That LLM — Short-Text Fingerprinting & Attribution Across 18 Frontier LLMs",
          period: "Kaggle Competition Project ｜ 2026 – 2027",
          summary: "Identifying which among 18 leading frontier language models (spanning OpenAI, Google, Anthropic, Qwen, ZAI, etc.) authored ~4,000 short unlabeled passages to advance AI text provenance and open-benchmark contamination auditing.",
          diagramType: "kaggle",
          bullets: [
            "Problem & Metric Formulation: Single short paragraphs offer minimal topical cues across 18 closely related model families; evaluated strictly under Macro Balanced Accuracy (mean per-class recall across K = 18 classes).",
            "Hybrid Attribution Pipeline: Combines micro-stylometric fingerprints (punctuation cadence, lexical entropy, function-word distributions) with fine-tuned transformer representations, out-of-fold probability calibration, and class-prior post-processing.",
            "Multi-Model Evaluation Tooling: Supported by a custom local multi-model benchmarking workbench featuring parallel task dispatch, shared experiment ledgers, and structured JSON audit logs."
          ],
          stack: ["Python", "Transformers", "Stylometric Fingerprinting", "Stratified CV", "Probability Calibration", "Macro Balanced Accuracy", "Kaggle"],
          links: [
            { label: "Competition Page", url: "https://www.kaggle.com/competitions/name-that-llm", primary: true },
            { label: "Kaggle Profile (@wwj0711)", url: "https://www.kaggle.com/wwj0711", primary: false }
          ]
        }
      ],
      honorsSection: {
        title: "Intellectual Property, Honors & Technical Stack",
        honorsTitle: "🏅 Intellectual Property & Awards",
        skillsTitle: "🛠️ Technical Stack & Research Tooling",
        honors: [
          {
            t: "National Computer Software Copyright (First Copyright Holder / Sole Developer)",
            s: "Smart Home Software v1.0 ｜ Registration No. 2025SR1836614 (Granted 2025)"
          },
          {
            t: "Third Prize, 2026 'Pentium Cup' Software Competition (AI Track)",
            s: "Team Captain (Rank 1), Chengdu Technological University ｜ Entry ID: 2026120011"
          },
          {
            t: "Academic English & Reproducible Research Engineering",
            s: "CET-6 Certified; experienced in Elsevier/Springer LaTeX academic writing, exact-rational software verification, and SHA-256 archival provenance"
          }
        ],
        skills: [
          {
            cat: "Computer Vision & Machine Learning",
            desc: "PyTorch, RT-DETR / YOLO Detection & Pose, Infrared Small-Target Detection (IRSTD), Conformal Risk Control (LTT / Delayed ACI), Scikit-learn / XGBoost"
          },
          {
            cat: "Edge Inference & Full-Stack Systems",
            desc: "Apple CoreML / ANE & MPS FP16 Acceleration, Local Compact VLM Deployment, Python (Flask) Modular Web Services, HTML/CSS/JS Visualization, Automated Testing"
          },
          {
            cat: "Compute Pipelines & Scientific Publishing",
            desc: "Linux, Multi-Seed NVIDIA A100 / T4 Training & Sweep Pipelines, Git / GitHub, LaTeX, 600 DPI Publication Vector Graphics"
          }
        ]
      },
      modal: {
        bibTitle: "BibTeX Citation",
        copyBtn: "Copy BibTeX",
        copiedToast: "Copied BibTeX to clipboard",
        closeBtn: "Close"
      },
      footer: {
        left: "© 2026 Weijie Weng (翁唯杰) · School of Data Science, CDTU",
        right: "Hosted on GitHub Pages · Bilingual Academic Portfolio"
      }
    }
  };

  let lang = localStorage.getItem("wwj_portfolio_lang") || "zh";
  let theme = localStorage.getItem("wwj_portfolio_theme") || "light";
  let pubFilter = "all";
  let activeBibtex = "";

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function buildDiagramSVG(type, isZh) {
    if (type === "ppe") {
      return `
      <svg viewBox="0 0 820 156" width="100%" style="min-width:620px;display:block;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
          </marker>
        </defs>
        <rect x="8" y="18" width="186" height="120" rx="12" fill="#0f2942"/>
        <text x="101" y="48" fill="#5eead4" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "Tier 1 · 端侧同步检测环" : "Tier 1 · Sync Edge Loop"}</text>
        <text x="101" y="72" fill="#ffffff" font-size="13" font-weight="700" text-anchor="middle">RT-DETR (CoreML ANE)</text>
        <text x="101" y="95" fill="#cbd5e1" font-size="11" text-anchor="middle">${isZh ? "双向唯一归属 + 弱证据保留" : "Unique Ownership + Weak Cues"}</text>
        <text x="101" y="116" fill="#fde68a" font-size="11" font-weight="700" text-anchor="middle">Mean 25.11 ms (&lt;30 Hz)</text>

        <line x1="196" y1="78" x2="226" y2="78" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr1)"/>

        <rect x="230" y="18" width="190" height="120" rx="12" fill="#e6f4f1" stroke="#0d9488" stroke-width="1.5"/>
        <text x="325" y="48" fill="#006f67" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "按需冲突消歧" : "Conflict-Gated Disambiguation"}</text>
        <text x="325" y="72" fill="#0f2942" font-size="13" font-weight="700" text-anchor="middle">Track-TTL + Pose Gate</text>
        <text x="325" y="95" fill="#334155" font-size="11" text-anchor="middle">${isZh ? "仅共享头部冲突触发关键点" : "Pose triggered only on conflict"}</text>
        <text x="325" y="116" fill="#006f67" font-size="11" font-weight="700" text-anchor="middle">${isZh ? "解决 265/319 实景冲突" : "265/319 Conflicts Resolved"}</text>

        <line x1="422" y1="78" x2="452" y2="78" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr1)"/>

        <rect x="456" y="18" width="174" height="120" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="543" y="48" fill="#b45309" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "Tier 2 · 异步复核队列" : "Tier 2 · Async Queue"}</text>
        <text x="543" y="72" fill="#0f2942" font-size="13" font-weight="700" text-anchor="middle">${isZh ? "有头门控 + 时限调度" : "Head Gate + EDF Queue"}</text>
        <text x="543" y="95" fill="#334155" font-size="11" text-anchor="middle">${isZh ? "只读旁路 · 0 ms 主链阻塞" : "Read-only · 0 ms sync lag"}</text>
        <text x="543" y="116" fill="#b45309" font-size="11" font-weight="700" text-anchor="middle">${isZh ? "Edge VLM 二级辅助复核" : "Edge VLM Tier-2 Audit"}</text>

        <line x1="632" y1="78" x2="662" y2="78" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr1)"/>

        <rect x="666" y="18" width="146" height="120" rx="12" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
        <text x="739" y="48" fill="#163a5f" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "Web 台账与硬件联动" : "Web Console & Ops"}</text>
        <text x="739" y="73" fill="#0f2942" font-size="12.5" font-weight="700" text-anchor="middle">${isZh ? "证据抽屉 · 统计报表" : "Evidence Drawer"}</text>
        <text x="739" y="95" fill="#334155" font-size="11" text-anchor="middle">${isZh ? "串口声光报警触发" : "Serial Hardware Alarm"}</text>
        <text x="739" y="116" fill="#006f67" font-size="11" font-weight="700" text-anchor="middle">SQLite + 6 Test Suites</text>
      </svg>`;
    }
    return `
      <svg viewBox="0 0 820 142" width="100%" style="min-width:620px;display:block;" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#163a5f"/>
          </marker>
        </defs>
        <rect x="10" y="18" width="176" height="106" rx="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="98" y="48" fill="#163a5f" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "输入：无标签短文本" : "Input: Short Passages"}</text>
        <text x="98" y="72" fill="#0f2942" font-size="12.5" font-weight="700" text-anchor="middle">~4,000 Test Passages</text>
        <text x="98" y="95" fill="#475569" font-size="11" text-anchor="middle">${isZh ? "同题多模型微妙用词差异" : "Subtle lexical & rhythm cues"}</text>

        <line x1="188" y1="71" x2="220" y2="71" stroke="#163a5f" stroke-width="2.2" marker-end="url(#arr2)"/>

        <rect x="224" y="18" width="212" height="106" rx="12" fill="#e6f4f1" stroke="#0d9488" stroke-width="1.5"/>
        <text x="330" y="48" fill="#006f67" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "双路文本指纹特征提取" : "Dual Fingerprint Extraction"}</text>
        <text x="330" y="72" fill="#0f2942" font-size="12.5" font-weight="700" text-anchor="middle">${isZh ? "微观文体学 + 深度语义编码" : "Stylometrics + Transformer"}</text>
        <text x="330" y="95" fill="#334155" font-size="11" text-anchor="middle">${isZh ? "标点分布 / 词频熵 / 子词表示" : "Punctuation, entropy & embeddings"}</text>

        <line x1="438" y1="71" x2="470" y2="71" stroke="#163a5f" stroke-width="2.2" marker-end="url(#arr2)"/>

        <rect x="474" y="18" width="166" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="557" y="48" fill="#b45309" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "多折集成与先验校准" : "OOF & Prior Calibration"}</text>
        <text x="557" y="72" fill="#0f2942" font-size="12.5" font-weight="700" text-anchor="middle">K = 18 Classifiers</text>
        <text x="557" y="95" fill="#334155" font-size="11" text-anchor="middle">${isZh ? "温度缩放对齐逐类召回" : "Per-class recall alignment"}</text>

        <line x1="642" y1="71" x2="674" y2="71" stroke="#163a5f" stroke-width="2.2" marker-end="url(#arr2)"/>

        <rect x="678" y="18" width="132" height="106" rx="12" fill="#0f2942"/>
        <text x="744" y="48" fill="#5eead4" font-size="12" font-weight="700" text-anchor="middle">${isZh ? "溯源评估指标" : "Target Metric"}</text>
        <text x="744" y="73" fill="#ffffff" font-size="12.5" font-weight="700" text-anchor="middle">Balanced Acc</text>
        <text x="744" y="95" fill="#cbd5e1" font-size="10.5" text-anchor="middle">18 Frontier LLMs</text>
      </svg>`;
  }

  function render() {
    const d = DATA[lang];
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-CN" : "en";

    // Navbar
    document.getElementById("nav-about").textContent = d.nav.about;
    document.getElementById("nav-pubs").textContent = d.nav.pubs;
    document.getElementById("nav-projects").textContent = d.nav.projects;
    document.getElementById("nav-honors").textContent = d.nav.honors;
    document.getElementById("lang-btn").textContent = "🌐 " + d.nav.langBtn;
    document.getElementById("theme-btn").textContent =
      document.documentElement.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";

    // Hero
    document.getElementById("hero-section").innerHTML = `
      <div class="hero-grid">
        <div>
          <h1 class="scholar-name">${escapeHTML(d.hero.name)}<span class="sub-name">${escapeHTML(d.hero.subName)}</span></h1>
          <div class="scholar-affil">${escapeHTML(d.hero.affil)}</div>
          <p class="scholar-bio">${escapeHTML(d.hero.bio)}</p>
          <div class="interest-tags">
            ${d.hero.interests.map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
          </div>
          <div class="social-bar">
            <button class="social-btn" id="copy-email-btn">✉️ kakeisjackh@hotmail.com</button>
            <a class="social-btn" href="https://github.com/wwj0711" target="_blank" rel="noopener">🐙 GitHub (@wwj0711)</a>
            <a class="social-btn" href="https://orcid.org/0009-0009-5307-0815" target="_blank" rel="noopener">🆔 ORCID (0009-0009-5307-0815)</a>
            <a class="social-btn" href="https://www.kaggle.com/wwj0711" target="_blank" rel="noopener">🏆 Kaggle (@wwj0711)</a>
          </div>
        </div>
        <div class="scholar-emblem" aria-hidden="true">
          <div class="scholar-emblem-initials">WW</div>
          <div class="scholar-emblem-sub">RESEARCH</div>
        </div>
      </div>`;

    document.getElementById("copy-email-btn").addEventListener("click", () => {
      navigator.clipboard?.writeText("kakeisjackh@hotmail.com");
      showToast(d.hero.copyEmailToast);
    });

    // Impact metrics
    document.getElementById("impact-strip").innerHTML = d.impacts.map(item => `
      <div class="impact-card">
        <div class="impact-val">${escapeHTML(item.val)}</div>
        <div class="impact-lbl">${escapeHTML(item.lbl)}</div>
      </div>`).join("");

    // Publications
    document.getElementById("pub-title").textContent = d.pubSection.title;
    document.getElementById("pub-note").textContent = d.pubSection.note;
    document.getElementById("pub-filters").innerHTML = d.pubSection.filters.map(f => `
      <button class="filter-tab ${pubFilter === f.key ? "active" : ""}" data-pf="${f.key}">${escapeHTML(f.label)}</button>
    `).join("");

    document.querySelectorAll("#pub-filters [data-pf]").forEach(btn => {
      btn.addEventListener("click", () => {
        pubFilter = btn.getAttribute("data-pf");
        render();
      });
    });

    const filteredPubs = d.publications.filter(p => pubFilter === "all" || p.type === pubFilter);
    document.getElementById("pub-list").innerHTML = filteredPubs.map(pub => {
      let figHTML = "";
      if (pub.figures.length === 1) {
        figHTML = `
          <div class="pub-figure-strip">
            <img src="${pub.figures[0].src}" alt="${escapeHTML(pub.figures[0].alt)}" data-zoom="${pub.figures[0].src}">
            <div class="pub-fig-caption">${escapeHTML(pub.figCaption)}</div>
          </div>`;
      } else if (pub.figures.length === 2) {
        figHTML = `
          <div class="pub-figure-strip">
            <div class="pub-fig-grid2">
              <img src="${pub.figures[0].src}" alt="${escapeHTML(pub.figures[0].alt)}" data-zoom="${pub.figures[0].src}">
              <img src="${pub.figures[1].src}" alt="${escapeHTML(pub.figures[1].alt)}" data-zoom="${pub.figures[1].src}">
            </div>
            <div class="pub-fig-caption">${escapeHTML(pub.figCaption)}</div>
          </div>`;
      }

      return `
        <article class="pub-card">
          <div class="pub-meta-top">
            <span class="pub-venue">${escapeHTML(pub.venue)}</span>
            <div class="pub-badges">
              <span class="tag">${escapeHTML(pub.roleBadge)}</span>
              <span class="tag tag-navy">${escapeHTML(pub.statusBadge)}</span>
            </div>
          </div>
          <h3 class="pub-title">${escapeHTML(pub.title)}</h3>
          <div class="pub-subtitle">${escapeHTML(pub.subtitle)}</div>
          <div class="pub-authors">${pub.authorsHTML}</div>

          <div class="pub-kpis">
            ${pub.kpis.map(k => `
              <div class="pub-kpi">
                <div class="pub-kpi-v">${escapeHTML(k.v)}</div>
                <div class="pub-kpi-l">${escapeHTML(k.l)}</div>
              </div>`).join("")}
          </div>

          <ul class="pub-bullets">
            ${pub.bullets.map(b => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>

          ${figHTML}

          <div class="pub-actions">
            <a class="action-btn primary" href="${pub.codeUrl}" target="_blank" rel="noopener">💻 ${escapeHTML(pub.codeLabel)}</a>
            <button class="action-btn" data-bib="${pub.id}">❝ BibTeX</button>
          </div>
        </article>`;
    }).join("");

    // Bind BibTeX buttons & Figure Zoom
    document.querySelectorAll("[data-bib]").forEach(btn => {
      btn.addEventListener("click", () => {
        const pub = d.publications.find(p => p.id === btn.getAttribute("data-bib"));
        if (!pub) return;
        activeBibtex = pub.bibtex;
        document.getElementById("bib-modal-title").textContent = d.modal.bibTitle;
        document.getElementById("bib-copy-btn").textContent = d.modal.copyBtn;
        document.getElementById("bib-close-btn").textContent = d.modal.closeBtn;
        document.getElementById("bib-content").textContent = activeBibtex;
        document.getElementById("bib-modal").classList.add("open");
      });
    });

    document.querySelectorAll("[data-zoom]").forEach(img => {
      img.addEventListener("click", () => {
        document.getElementById("lightbox-img").src = img.getAttribute("data-zoom");
        document.getElementById("lightbox-modal").classList.add("open");
      });
    });

    // Projects
    document.getElementById("proj-title").textContent = d.projSection.title;
    document.getElementById("project-grid").innerHTML = d.projects.map(p => `
      <article class="project-card">
        <div class="pub-meta-top">
          <span class="tag tag-amber">${escapeHTML(p.badge)}</span>
          <span style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">${escapeHTML(p.period)}</span>
        </div>
        <h3 class="pub-title">${escapeHTML(p.title)}</h3>
        <p style="margin-top:8px;font-size:0.92rem;color:var(--text-sec);">${escapeHTML(p.summary)}</p>

        <div class="svg-diagram-wrap">
          ${buildDiagramSVG(p.diagramType, isZh)}
        </div>

        <ul class="pub-bullets">
          ${p.bullets.map(b => `<li>${escapeHTML(b)}</li>`).join("")}
        </ul>

        <div class="tech-stack-pills">
          ${p.stack.map(s => `<span class="tech-pill mono">${escapeHTML(s)}</span>`).join("")}
        </div>

        <div class="pub-actions">
          ${p.links.map(l => `
            <a class="action-btn ${l.primary ? "primary" : ""}" href="${l.url}" target="_blank" rel="noopener">
              ${l.primary ? "🚀 " : "🔗 "}${escapeHTML(l.label)}
            </a>`).join("")}
        </div>
      </article>
    `).join("");

    // Honors & Skills
    document.getElementById("honors-sec-title").textContent = d.honorsSection.title;
    document.getElementById("honors-panel").innerHTML = `
      <h3>${escapeHTML(d.honorsSection.honorsTitle)}</h3>
      <ul class="honor-list">
        ${d.honorsSection.honors.map(h => `
          <li class="honor-item">
            <div class="honor-title">${escapeHTML(h.t)}</div>
            <div class="honor-sub">${escapeHTML(h.s)}</div>
          </li>`).join("")}
      </ul>`;

    document.getElementById("skills-panel").innerHTML = `
      <h3>${escapeHTML(d.honorsSection.skillsTitle)}</h3>
      <ul class="honor-list">
        ${d.honorsSection.skills.map(s => `
          <li class="honor-item">
            <div class="honor-title">${escapeHTML(s.cat)}</div>
            <div class="honor-sub">${escapeHTML(s.desc)}</div>
          </li>`).join("")}
      </ul>`;

    // Footer
    document.getElementById("footer-left").textContent = d.footer.left;
    document.getElementById("footer-right").textContent = d.footer.right;
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }

    document.getElementById("lang-btn").addEventListener("click", () => {
      lang = lang === "zh" ? "en" : "zh";
      localStorage.setItem("wwj_portfolio_lang", lang);
      render();
    });

    document.getElementById("theme-btn").addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        theme = "light";
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        theme = "dark";
      }
      localStorage.setItem("wwj_portfolio_theme", theme);
      render();
    });

    document.getElementById("bib-copy-btn").addEventListener("click", () => {
      navigator.clipboard?.writeText(activeBibtex);
      showToast(DATA[lang].modal.copiedToast);
    });

    document.getElementById("bib-close-btn").addEventListener("click", () => {
      document.getElementById("bib-modal").classList.remove("open");
    });
    document.getElementById("bib-modal").addEventListener("click", e => {
      if (e.target.id === "bib-modal") e.currentTarget.classList.remove("open");
    });
    document.getElementById("lightbox-modal").addEventListener("click", e => {
      e.currentTarget.classList.remove("open");
    });

    render();
  });
})();
