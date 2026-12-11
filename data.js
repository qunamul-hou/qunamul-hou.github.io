// Verified bilingual portfolio data for Qinbo Hou (侯勤博)
// Strict adherence to factual boundaries: completed vs. ongoing vs. proposal/incubation stages.

window.PORTFOLIO_DATA = {
  meta: {
    zh: {
      title: "侯勤博 (Qinbo Hou) · 个人学术与工程主页",
      description: "侯勤博 — 上海大学计算机科学与技术本科生。聚焦科学机器学习（3D 点云 CFD）、具身智能（VLA）、计算病理（WSI）、量化金融时序建模与 AI 应用及工作流工程。"
    },
    en: {
      title: "Qinbo Hou (侯勤博) · Research & Engineering Portfolio",
      description: "Qinbo Hou — CS Undergraduate at Shanghai University. Working on Scientific ML (3D Point Cloud CFD), Embodied AI (VLA), Computational Pathology (WSI), Quantitative Time-Series ML, and AI Workflow Engineering."
    }
  },

  nav: {
    zh: {
      brandSub: "科研 × 量化 × AI 应用工程",
      showcase: "在线交互演示",
      projects: "科研与项目矩阵",
      education: "教育与技术栈",
      resumes: "简历下载",
      contact: "联系方式",
      themeLabel: "切换主题",
      langBtn: "EN"
    },
    en: {
      brandSub: "Research × Quant × AI Applications",
      showcase: "Live Demos",
      projects: "Research & Projects",
      education: "Education & Stack",
      resumes: "CV / Resumes",
      contact: "Contact",
      themeLabel: "Toggle Theme",
      langBtn: "中文"
    }
  },

  hero: {
    zh: {
      eyebrow: "上海大学 · 计算机科学与技术（2024 – 2028 预计）",
      name: "侯勤博",
      nameEn: "Qinbo Hou",
      handle: "@qunamul-hou",
      headline: "聚焦三维/多模态表征学习、金融时序建模与 AI 自动化工作流工程",
      summary:
        "上海大学计算机科学与技术专业大三在读，上海大学郁金香投资社骨干成员。目前参与三维点云气动预测（AI4Science）、具身智能机器人（VLA）与计算病理多模态（WSI）实验室课题，同时独立开发了金融时序形态评测与前推回测项目（CryptoPatternFusion），以及基于 n8n、本地大模型与规则校验的业务自动化工作流（JewelryCRM AI / ContentFlow AI）。",
      currentFocus: [
        "近期求职：量化研究 / 量化开发实习、AI 应用与 Agent 解决方案工程实习（上海 · 可近期到岗）",
        "学术规划：2028 Fall 海外研究型硕士（Research / Thesis MS）及博士（PhD）深造准备"
      ],
      ctaPrimary: "浏览科研与工程项目",
      ctaSecondary: "下载多版本 PDF 简历",
      ctaGithub: "GitHub 主页",
      quickStats: [
        {
          value: "4 项",
          label: "实验室与毕设课题",
          note: "3D 点云 CFD · 机器人 VLA · 病理 WSI · 材料时序"
        },
        {
          value: "150,714",
          label: "金融形态基准曲线",
          note: "SHA-256 形状组隔离 · 配对 Bootstrap 与噪声压测"
        },
        {
          value: "16 路并发",
          label: "CRM 幂等零冲突压测",
          note: "~39ms 异步回执 · 逐字原文防幻觉校验"
        },
        {
          value: "2 个",
          label: "已上线交互演示站",
          note: "ATELIER AI 指挥舱 · 初等数论证明 Agent"
        }
      ]
    },
    en: {
      eyebrow: "Shanghai University · B.Eng. in Computer Science & Technology (2024 – 2028 Expected)",
      name: "Qinbo Hou",
      nameEn: "侯勤博",
      handle: "@qunamul-hou",
      headline: "3D & Multimodal Representation, Financial Time-Series ML & AI Workflow Engineering",
      summary:
        "Junior Computer Science undergraduate at Shanghai University and Core Member of the SHU Tulip Investment Club. My current work spans laboratory research in 3D point-cloud aerodynamics (AI4Science), robotic manipulation (VLA), and computational pathology (WSI), alongside independent projects in financial time-series benchmarking & walk-forward backtesting (CryptoPatternFusion) and LLM-assisted business workflow automation (JewelryCRM AI / ContentFlow AI).",
      currentFocus: [
        "Open to Internships: Quantitative Research / Quant Dev & AI Application / Agent Engineering (Shanghai · Immediate availability)",
        "Academic Horizon: Preparing for 2028 Fall Research-focused MS (Thesis) & PhD programs in CS / AI / Scientific ML / Robotics"
      ],
      ctaPrimary: "Explore Research & Projects",
      ctaSecondary: "Download PDF CVs",
      ctaGithub: "GitHub Profile",
      quickStats: [
        {
          value: "4 Tracks",
          label: "Academic Research Topics",
          note: "3D CFD Point Cloud · Robotics VLA · WSI · Materials RUL"
        },
        {
          value: "150,714",
          label: "FinChaPS Benchmark Curves",
          note: "SHA-256 shape-group isolation · Paired bootstrap & noise stress"
        },
        {
          value: "16-Way",
          label: "Idempotent Concurrency Test",
          note: "~39ms async receipt · Verbatim evidence grounding"
        },
        {
          value: "2 Sites",
          label: "Live Interactive Web Demos",
          note: "ATELIER AI Studio · Axiom-to-Th15 Proof Agent"
        }
      ]
    }
  },

  liveShowcases: {
    sectionTitle: {
      zh: "已上线交互演示站点",
      en: "Live Interactive Showcases"
    },
    sectionSubtitle: {
      zh: "无需配置本地环境，浏览器直接体验工程工作流拓扑、实测回放与数论定理依赖图谱。",
      en: "Zero-install browser experiences featuring interactive workflow topologies, benchmark replays, and theorem-dependency graphs."
    },
    items: [
      {
        id: "atelier-live",
        badge: { zh: "GitHub Pages 在线运行", en: "Live on GitHub Pages" },
        title: {
          zh: "ATELIER AI · 珠宝商业自动化作品集指挥舱",
          en: "ATELIER AI · Interactive Enterprise AI Automation Studio"
        },
        subtitle: {
          zh: "统一集成 JewelryCRM-AI、ContentFlow-AI 与 MeetingFlow-AI 的交互式控制台",
          en: "Unified interactive portal & live telemetry console for JewelryCRM-AI, ContentFlow-AI & MeetingFlow-AI"
        },
        description: {
          zh: "基于 React 19、TypeScript、React Flow 活体工作流拓扑、Apache ECharts 实测看板与 WaveSurfer 声纹溯源构建。内置 12 组珠宝商品素材、FFmpeg 9:16 短视频分镜与真实评测 JSONL 静态回放，并支持连接本地后端切换 Live 实机推理。",
          en: "Built with React 19, TypeScript, React Flow interactive topologies, Apache ECharts evaluation dashboards, and WaveSurfer audio provenance. Ships with synced evaluation JSONL artifacts, 12 jewelry product suites, 9:16 FFmpeg video storyboards, plus optional localhost live inference."
        },
        stack: ["React 19", "TypeScript", "Tailwind v4", "React Flow", "Apache ECharts", "WaveSurfer.js"],
        liveUrl: "https://qunamul-hou.github.io/Jewelry-AI-Portfolio/",
        repoUrl: "https://github.com/qunamul-hou/Jewelry-AI-Portfolio",
        liveLabel: { zh: "打开在线指挥舱", en: "Launch Interactive Studio" },
        repoLabel: { zh: "查看源码仓库", en: "View Repository" }
      },
      {
        id: "number-theory-live",
        badge: { zh: "GitHub Pages 在线运行", en: "Live on GitHub Pages" },
        title: {
          zh: "初等数论知识图谱证明 Agent & 百万素数筛法可视化",
          en: "Elementary Number Theory Proof Agent & 1M Prime Sieve Visualizer"
        },
        subtitle: {
          zh: "严格受限于公理至 Th15 零循环论证的交互图谱 + N = 1,000,000 四种筛法动画基准",
          en: "Strictly bounded Axiom-to-Th15 zero-circular-reasoning proof graph + N = 1,000,000 prime sieve benchmark"
        },
        description: {
          zh: "左图右聊单页交互系统：基于 13 页手写课堂笔记构建完整知识库，提问时自动标号并流光高亮从公理到定理的依赖证明链路，内置 Euclid/裴蜀与质因数分解引擎；配套纯 Python + NumPy + FFmpeg 实现的四种百万级素数筛法性能对比与乌拉姆螺旋 1080p 演示。",
          en: "Split-pane interactive theorem graph grounded in 13 pages of handwritten lecture notes: highlights exact dependency paths from axioms up to Th15 without circular reasoning, backed by built-in Euclidean/Bézout engines and an N = 1,000,000 four-algorithm prime sieve & Ulam spiral 1080p visualizer."
        },
        stack: ["Agent Skill", "Knowledge Graph", "Python", "NumPy", "Pillow", "FFmpeg"],
        liveUrl: "https://qunamul-hou.github.io/elementary-number-theory-showcase/",
        repoUrl: "https://github.com/qunamul-hou/elementary-number-theory-showcase",
        liveLabel: { zh: "体验证明图谱与可视化", en: "Launch Proof Graph" },
        repoLabel: { zh: "查看源码仓库", en: "View Repository" }
      }
    ]
  },

  filters: {
    sectionTitle: {
      zh: "科研课题、量化项目与 AI 应用实践",
      en: "Research, Quantitative ML & AI Application Projects"
    },
    sectionSubtitle: {
      zh: "严格区分「已开源实测 / 阶段完成」、「进行中课题」与「开题论证 / 早期孵化」，所有实验指标均标注数据边界。",
      en: "Strictly distinguishing completed benchmarks, ongoing lab research, and proposal/incubation initiatives with explicit methodological boundaries."
    },
    tabs: [
      { id: "all", zh: "全部主线", en: "All Work" },
      { id: "research", zh: "科研学术", en: "Academic Research" },
      { id: "quant", zh: "量化金融", en: "Quantitative ML" },
      { id: "ai", zh: "AI 应用与 Agent 工程", en: "AI Applications & Workflows" },
      { id: "venture", zh: "商业与金融实践", en: "Ventures & Leadership" }
    ]
  },

  projects: [
    {
      id: "crypto-pattern-fusion",
      categories: ["quant"],
      featured: true,
      period: { zh: "2026.09 – 至今", en: "Sep 2026 – Present" },
      domainTag: { zh: "量化金融 · 时序机器学习", en: "Quant ML · Financial Time Series" },
      statusType: "completed",
      statusLabel: { zh: "开源基准与回测管线", en: "Open-Source Benchmark & Pipeline" },
      title: {
        zh: "CryptoPatternFusion：金融价格形态识别、噪声鲁棒性与防泄漏前推回测系统",
        en: "CryptoPatternFusion: Financial Pattern Recognition, Noise Robustness & Walk-Forward Backtesting"
      },
      role: {
        zh: "独立研发项目 · GitHub 开源复现代码库",
        en: "Independent Research & Engineering · Public Reproducible Codebase"
      },
      summary: {
        zh: "包含两条严格隔离的实验轨道：（1）在 150,714 条 FinChaPS-1D 价格曲线上通过四重对称 SHA-256 形状组哈希消除跨集泄漏，系统评测 6 类模型在洁净测试集、0%–20% 高斯噪声、隐空间漂移与概率校准下的机制表现；（2）基于 BTC/ETH/SOL 官方归档分钟级行情与资金费率，搭建四折月度前推验证（Walk-forward）与多档滑点成本归因回测管线。",
        en: "A dual-track reproducible financial ML codebase: (1) an empirical benchmark across 150,714 FinChaPS-1D curves using 4-symmetry SHA-256 canonical shape-group isolation to evaluate 6 model families under clean bootstrap inference, 0%–20% Gaussian noise stress, latent manifold drift, and ECE/Brier calibration; (2) a Binance USDⓈ-M perpetual futures (BTC/ETH/SOL) 4-fold monthly walk-forward & transaction-cost attribution pipeline."
      },
      highlights: {
        zh: [
          "形状组防泄漏隔离：将 150,714 条 200 点曲线经四重对称规范化后聚类为 150,519 个独立形状组，训练/验证/测试（22,722 条）跨集形状组重叠率为 0。",
          "严谨机制评测：对比 Prior、PCA+LR、Seq-LR、5-NN（99.943%）、轻量 1D-CNN（99.890%，Macro-F1 0.9989，9,877 参数）与 GASF 2D-CNN（99.868%），完成 10,000 次配对 Bootstrap 置信区间、UpSet 错分交集解剖、高斯噪声鲁棒性与风险-覆盖率选择性预测分析。",
          "永续合约前推与成本归因：首轮清洗 44,640 条分钟级记录与历史资金费率，剔除跨区间边界样本并约束标准化/PCA 仅在训练集拟合；构建 LR（开发集 log loss 0.9454 优于先验基线 1.0124）、GBDT、TCN、PatchTST 与掩码自监督训练管线，并实现双边手续费 + 0/2/5 bps 滑点 + 资金费率单持仓归因回测。"
        ],
        en: [
          "Canonical Shape-Group Leakage Control: Canonicalized 150,714 200-point curves across 4 symmetries via SHA-256 hashing into 150,519 distinct shape groups with 0 cross-split overlap across Train (105,241) / Val (22,751) / Test (22,722).",
          "Mechanistic Benchmark & Stress Testing: Evaluated Prior, PCA+LR, Seq-LR, 5-NN (99.943%), 1D-CNN (99.890%, Macro-F1 0.9989, 9,877 params), and GASF 2D-CNN (99.868%) with 10,000-draw paired bootstrap CIs, UpSet error overlap, 0%–20% Gaussian noise perturbations, 48-D latent drift, and ECE/Brier calibration.",
          "Perpetual Futures Walk-Forward Engine: Processed 44,640+ archived 1m bars & funding records (BTC/ETH/SOL) with strict label purging and train-only scaler/PCA fitting across 4 monthly folds; unified LR (dev log-loss 0.9454 vs. 1.0124 prior), GBDT, TCN, PatchTST, and masked SSL alongside a fee + 0/2/5 bps slippage + funding attribution backtester."
        ]
      },
      boundaryNote: {
        zh: "学术与实盘边界说明：FinChaPS-1D 轨道的高准确率对应「完整预观测合成曲线」的形态分类能力，绝不等同于真实市场未来收益预测准确率或实盘策略盈利能力，两轨结论在仓库中严格隔离。",
        en: "Academic Integrity Boundary: High FinChaPS-1D classification accuracy reflects pattern recognition on complete, pre-observed synthetic curves and does not imply live-market return forecasting accuracy or trading profitability; the two tracks are never conflated."
      },
      metrics: [
        { label: { zh: "形状隔离样本", en: "Isolated Curves" }, value: "150,714" },
        { label: { zh: "1D-CNN 合成测试准确率", en: "1D-CNN Clean Acc" }, value: "99.89%" },
        { label: { zh: "配对 Bootstrap 抽样", en: "Paired Bootstrap" }, value: "10,000×" },
        { label: { zh: "滑点情景对比", en: "Slippage Scenarios" }, value: "0 / 2 / 5 bps" }
      ],
      stack: ["Python", "PyTorch", "scikit-learn", "pandas", "NumPy", "1D-CNN / GASF", "TCN / PatchTST", "Walk-Forward"],
      links: [
        { type: "repo", label: { zh: "GitHub 仓库", en: "GitHub Repo" }, url: "https://github.com/qunamul-hou/CryptoPatternFusion" }
      ]
    },

    {
      id: "supersonic-cfd-pointcloud",
      categories: ["research"],
      featured: true,
      period: { zh: "2025.12 – 2026.09", en: "Dec 2025 – Sep 2026" },
      domainTag: { zh: "AI4Science · 三维空间智能 / CFD", en: "AI4Science · 3D Spatial AI / CFD" },
      statusType: "completed",
      statusLabel: { zh: "阶段完成 · 评估会议投稿", en: "Stage Completed · Evaluating Submission" },
      title: {
        zh: "超声速飞行器气动场预测与三维点云表征建模",
        en: "Supersonic Aircraft Aerodynamic Field Prediction & 3D Point Cloud Representation"
      },
      role: {
        zh: "实验室科研课题 · 武频教授指导",
        en: "Laboratory Research · Advised by Prof. Pin Wu"
      },
      summary: {
        zh: "面向三维飞行器及机翼复杂非结构化几何的气动物理场预测研究。构建点云与表面压力场标准化预处理管线，并针对超声速激波面压力梯度强突变特性，提出各向异性椭圆域分类方法以改进局部几何表征与流场预测精度。",
        en: "Scientific ML research targeting surface pressure field prediction over unstructured 3D aircraft and wing geometries. Built standardized point-cloud preprocessing pipelines and proposed an anisotropic elliptical-domain classification method tailored to shock-wave discontinuities in supersonic regimes."
      },
      highlights: {
        zh: [
          "高维物理场数据工程：基于 Python 与 MATLAB 构建三维飞行器与机翼非结构化几何点云及表面压力场的批量清洗、空间对齐与标准化预处理流水线。",
          "点云架构调研与实验：系统调研与探索 PCN、AdaPoinTr 等三维点云补全及 Transformer 几何特征提取架构在气动外形到物理场映射中的应用。",
          "物理先验局部几何表征：针对超声速流场中激波不连续区域的压力剧烈突变特性，提出基于各向异性椭圆域分类的局部划分与表征思路，有效提升激波区域气动预测准确度；目前阶段性成果正在评估学术会议投稿方向。"
        ],
        en: [
          "3D Physical-Field Data Pipeline: Engineered batch cleaning, spatial alignment, and normalization pipelines in Python and MATLAB for unstructured 3D aircraft/wing point clouds and surface pressure distributions.",
          "Point-Cloud Architecture Exploration: Investigated PCN and AdaPoinTr point-cloud completion and Transformer backbones for geometry-to-physical-field representation learning.",
          "Physics-Informed Shock Representation: Proposed an anisotropic elliptical-domain local classification method aligned with shock-wave pressure gradient discontinuities in supersonic flow, improving prediction fidelity across shock regions (currently evaluating conference venues for submission)."
        ]
      },
      boundaryNote: {
        zh: "进度说明：核心点云预处理管线与各向异性椭圆域表征实验已完成阶段性工作，正在评估会议投稿机会；跨几何泛化与神经算子（Neural Operator）等方向属后续拓展议题。",
        en: "Stage Note: Core preprocessing pipelines and anisotropic elliptical-domain representation experiments have reached milestone completion and are under venue evaluation for conference submission."
      },
      metrics: [
        { label: { zh: "研究对象", en: "Target Domain" }, value: "3D Aero + Pressure" },
        { label: { zh: "核心创新点", en: "Key Method" }, value: "Anisotropic Elliptical" },
        { label: { zh: "当前阶段", en: "Milestone" }, value: "Submission Eval" }
      ],
      stack: ["Python", "MATLAB", "3D Point Cloud", "PCN / AdaPoinTr", "CFD", "Scientific ML"],
      links: []
    },

    {
      id: "jewelry-crm-ai",
      categories: ["ai"],
      featured: true,
      period: { zh: "2026 – 至今", en: "2026 – Present" },
      domainTag: { zh: "AI 应用工程 · 销售工作流自动化", en: "AI Workflow · CRM Automation" },
      statusType: "completed",
      statusLabel: { zh: "已开源架构与实测报告", en: "Open-Source Showcase & Tested" },
      title: {
        zh: "JewelryCRM AI：珠宝客户咨询异步自动化与逐字证据防幻觉跟进系统",
        en: "JewelryCRM AI: Idempotent Inquiry Automation & Verbatim-Grounded Follow-Up Workflow"
      },
      role: {
        zh: "独立工程项目 · 支持交互展厅回放与本地实机演示",
        en: "Independent Engineering Project · Interactive Showcase & Local Docker Stack"
      },
      summary: {
        zh: "针对珠宝私域销售咨询分散、人工登记易混淆预算口径（如“两枚对戒总预算”误作单件预算）及弱网重复提交产生脏数据等痛点，基于 n8n、Python、SQLite 与本地 Qwen3 / Ollama 构建「异步幂等收件—逐字原文防幻觉提取—透明意向分层—待审回复草稿与跟进排期」工程闭环。",
        en: "Solves fragmented jewelry sales inquiries, budget-scope misinterpretation, and duplicate webhook writes via an asynchronous n8n + Python/SQLite + local Qwen3 workflow combining strict idempotency, verbatim quote verification, rule-based intent tiering, and human-reviewed follow-up drafts."
      },
      highlights: {
        zh: [
          "异步收件解耦与严格幂等：Webhook 收件与大模型推理解耦，约 39ms 立即返回回执；区分消息唯一键与客户唯一键（首次 201 accepted / 重复 200 duplicate / 篡改冲突 409 conflict），16 路并发重复提交压测仅落库 1 行。",
          "逐字原文证据防幻觉护栏：强制模型提取的品类、预算、风格、目的、时间五类要素均须在客户本轮原话中逐字定位，完整保留“两枚总预算”等口径；无原文依据时自动退避或拦截转人工复核，不污染客户视图。",
          "人审边界与系统契约验证：意向分级（高意向 2h / 中意向 24h / 低意向归档）与回复均作为待审草稿由销售确认发送，绝不擅自承诺库存或折扣；完成 30 条模拟业务咨询测试及飞书多维表格契约测试。"
        ],
        en: [
          "Async Decoupling & Strict Idempotency: Decoupled webhook intake (~39ms receipt) from queued LLM inference; enforced composite message/customer keys (201 accepted / 200 duplicate / 409 conflict), persisting exactly 1 row under 16-way concurrent duplicate stress tests.",
          "Verbatim Evidence Anti-Hallucination Guardrail: Required extracted category, budget, style, occasion, and timeline fields to match verbatim spans in the customer's raw message (preserving nuances like pair-total budgets); ungrounded extractions route automatically to manual review.",
          "Human-in-the-Loop Governance: Transparent rule-based intent tiering (High 2h / Medium 24h / Low archive) generates review-only drafts without unauthorized inventory or discount promises; validated across 30 scenario tests and Feishu Bitable contract checks."
        ]
      },
      boundaryNote: {
        zh: "仓库说明：公开仓库提供完整架构设计、幂等截图与脱敏实测报告（隐藏商业提示词与工作流源文件），并已集成至 ATELIER AI 在线指挥舱供交互体验。",
        en: "Repository Scope: Public showcase repository documents full system architecture, idempotency evidence, and evaluation metrics, paired with interactive replay in ATELIER AI Studio."
      },
      metrics: [
        { label: { zh: "异步收件回执", en: "Async Intake" }, value: "~39 ms" },
        { label: { zh: "并发防重压测", en: "Concurrency Test" }, value: "16→1 Row" },
        { label: { zh: "业务链路测试", en: "Scenario Suite" }, value: "30 Cases" }
      ],
      stack: ["Python", "n8n", "Qwen3 / Ollama", "SQLite", "Docker", "Webhook", "Feishu API"],
      links: [
        { type: "live", label: { zh: "ATELIER 在线体验", en: "Interactive Demo" }, url: "https://qunamul-hou.github.io/Jewelry-AI-Portfolio/" },
        { type: "repo", label: { zh: "GitHub 仓库", en: "GitHub Repo" }, url: "https://github.com/qunamul-hou/JewelryCRM-AI" }
      ]
    },

    {
      id: "contentflow-ai",
      categories: ["ai"],
      featured: false,
      period: { zh: "2026 – 至今", en: "2026 – Present" },
      domainTag: { zh: "多模态工作流 · 合规内容与视频自动化", en: "Multimodal Workflow · Compliant Content & Video" },
      statusType: "completed",
      statusLabel: { zh: "已开源架构与 12 组实测", en: "Verified Pipeline · 12-Suite Benchmark" },
      title: {
        zh: "ContentFlow AI：视觉/事实硬隔离的珠宝图文与 9:16 竖屏短视频工作流",
        en: "ContentFlow AI: Vision-Fact Isolated Content & 9:16 Short-Video Pipeline"
      },
      role: {
        zh: "独立工程项目 · 多模态防编造与 FFmpeg 合成管线",
        en: "Independent Engineering Project · Multimodal Guardrails & FFmpeg Synthesis"
      },
      summary: {
        zh: "解决电商与小红书上新场景中大模型「看图瞎编贵金属纯度/证书/价格」与「广告法极限词违规」的痛点，将多模态可见视觉特征与运营已确认事实（confirmed_facts）严格隔离，结合 Pillow 分镜与 FFmpeg 1 秒内合成标准 1080×1920 竖屏短视频。",
        en: "Eliminates VLM material/price fabrication and advertising-law violations in jewelry merchandising by isolating observable visual features from operator-confirmed facts, paired with sub-second 1080×1920 9:16 MP4 storyboard synthesis via Pillow and FFmpeg."
      },
      highlights: {
        zh: [
          "视觉特征与确认事实硬隔离：多模态视觉模型（Gemma4）仅描述色彩、轮廓、光感与构图；代码层硬剥离 18K、PT950、天然、GIA、价格等不可目测词汇，权威参数严格锚定运营资料卡。",
          "四层合规审计与 409 排期门禁：自动拦截广告法极限词、缺项参数数字编造及材质冲突（如培育钻禁称天然钻、黑玛瑙禁称黑钻）；未通过人工审核工作台确认的资产在后端直接 409 拒绝排期，严守人工手动发布红线。",
          "跨平台稳健 <1s 竖屏合成：规避不同环境 FFmpeg 缺失 drawtext 或中文字体乱码问题，采用 Pillow 分镜排版 + FFmpeg xfade/libx264/aac 封装 + ffprobe 规格校验，完成 12 组（含缺项新品与风险边界）商品实测。"
        ],
        en: [
          "Vision vs. Confirmed-Facts Isolation: Restricts the VLM (Gemma4) strictly to observable color, silhouette, lighting, and composition while programmatically stripping unobservable claims (18K, PT950, GIA, pricing) unless supplied in operator confirmed_facts.",
          "4-Layer Compliance & HTTP 409 Gate: Audits superlative ad-law terms, missing-spec number fabrication, and material conflicts (e.g., lab-grown vs. natural diamond); enforces human approval before scheduling (409 block) with manual platform publishing.",
          "Sub-Second 1080×1920 FFmpeg Synthesis: Bypasses fragile FFmpeg drawtext CJK font dependencies via Pillow storyboard rendering + FFmpeg xfade/libx264/aac encoding + ffprobe verification (<1s per 9:16 MP4 across 12 test suites)."
        ]
      },
      metrics: [
        { label: { zh: "竖屏视频合成", en: "MP4 Render Time" }, value: "< 1.0 s" },
        { label: { zh: "输出分辨率", en: "Output Spec" }, value: "1080×1920" },
        { label: { zh: "实测商品组", en: "Test Suites" }, value: "12 Suites" }
      ],
      stack: ["Python", "Ollama (Gemma4 / Qwen3)", "Pillow", "FFmpeg / ffprobe", "n8n", "Compliance Guardrails"],
      links: [
        { type: "live", label: { zh: "ATELIER 在线体验", en: "Interactive Demo" }, url: "https://qunamul-hou.github.io/Jewelry-AI-Portfolio/" },
        { type: "repo", label: { zh: "GitHub 仓库", en: "GitHub Repo" }, url: "https://github.com/qunamul-hou/ContentFlow-AI" }
      ]
    },

    {
      id: "robotics-vla",
      categories: ["research"],
      featured: true,
      period: { zh: "2026.05 – 至今", en: "May 2026 – Present" },
      domainTag: { zh: "具身智能 · 机器人学习 (VLA)", en: "Embodied AI · Robotics VLA" },
      statusType: "ongoing",
      statusLabel: { zh: "进行中课题", en: "Ongoing Lab Research" },
      title: {
        zh: "具身智能机器人多源视觉数据工程与 VLA 模型训练",
        en: "Embodied Robotics Multi-Source Visual Data Engineering & VLA Model Training"
      },
      role: {
        zh: "实验室科研课题 · 杨小龙博士指导",
        en: "Laboratory Research · Advised by Dr. Xiaolong Yang"
      },
      summary: {
        zh: "围绕视觉-语言-动作（Vision-Language-Action, VLA）机器人操作控制开展数据构建与训练实验，负责多源相机图像采集、异常过滤、时序对齐及标准化示范数据集管线，并参与动作控制闭环实验。",
        en: "Building multi-source visual data pipelines and conducting Vision-Language-Action (VLA) model training experiments for robotic manipulation control."
      },
      highlights: {
        zh: [
          "多模态示范数据管线：负责机器人操作场景下的多源视觉图像采集、异常帧清洗过滤、多流时序对齐与结构化训练数据转换。",
          "VLA 训练与动作控制实验：参与 Vision-Language-Action 多模态策略模型的训练调优，配合开展面向机器人动作预测与闭环执行的模型验证实验。"
        ],
        en: [
          "Multimodal Demonstration Pipeline: Built multi-camera image acquisition, anomalous frame filtering, temporal synchronization, and structured dataset packaging pipelines for manipulation tasks.",
          "VLA Fine-Tuning & Control: Participating in Vision-Language-Action model training, hyperparameter tuning, and closed-loop robotic action prediction experiments."
        ]
      },
      boundaryNote: {
        zh: "进度说明：课题当前处于持续数据迭代与模型实验阶段，尚未发布正式论文或最终闭环成功率报告。",
        en: "Stage Note: Active ongoing laboratory research; formal benchmark metrics and publications are in progress."
      },
      stack: ["Python", "PyTorch", "Vision-Language-Action (VLA)", "Embodied AI", "Multimodal Data Engineering"],
      links: []
    },

    {
      id: "medical-wsi-multimodal",
      categories: ["research"],
      featured: true,
      period: { zh: "2026.10 – 至今", en: "Oct 2026 – Present" },
      domainTag: { zh: "计算病理 · 医学多模态大模型", en: "Computational Pathology · Medical MLLM" },
      statusType: "ongoing",
      statusLabel: { zh: "进行中课题（研究初期）", en: "Ongoing Research (Early Stage)" },
      title: {
        zh: "超高分辨率病理图像（WSI）高效多尺度视觉表征与多模态报告生成",
        en: "Efficient Multi-Scale Visual Representation for Ultra-High-Resolution WSI Report Generation"
      },
      role: {
        zh: "实验室课题子方向负责人 · 方昱春教授指导",
        en: "Laboratory Sub-topic Lead · Advised by Prof. Yuchun Fang"
      },
      summary: {
        zh: "隶属《面向超高分辨率病理图像的多模态证据驱动医学报告生成大模型研究》总课题，负责高效多尺度视觉表征与融合子课题：探索全切片图像（WSI）分块、跨倍率特征提取及多实例学习（MIL）注意力压缩，为下游医学大模型提供可溯源视觉证据。",
        en: "Sub-topic lead under the Evidence-Driven Multimodal Medical Report Generation project for Whole-Slide Images (WSI), focusing on multi-magnification patching, joint local-lesion/global-tissue representation, and MIL/attention token compression."
      },
      highlights: {
        zh: [
          "多尺度切片分块与特征提取：针对单张千兆像素级全切片病理图像（WSI）算力瓶颈，研究高效图像分块（Patching）、多放大倍率层级表征及局部病灶与全局组织结构的联合建模。",
          "视觉表征压缩与诊断证据对齐：设计基于多实例学习（MIL）与注意力聚合机制的视觉压缩路线，探索候选诊断特征驱动的区域权重分配与视觉证据选择，支撑下游医学多模态大模型生成有据可依的病理报告。"
        ],
        en: [
          "Hierarchical WSI Patching & Encoding: Addressing gigapixel WSI compute bottlenecks via multi-magnification patching and joint local-lesion / global-tissue structural encoding.",
          "MIL Compression & Evidence Alignment: Designing Multiple Instance Learning (MIL) and attention-aggregation pipelines to compress dense visual tokens into diagnostic evidence aligned with downstream medical multimodal LLMs."
        ]
      },
      boundaryNote: {
        zh: "进度说明：当前处于研究初期与视觉压缩/证据选择架构探索阶段，完整端到端模型实现与验证实验尚在推进中。",
        en: "Stage Note: Early-stage ongoing sub-topic research; full end-to-end model training and clinical dataset validation are currently underway."
      },
      stack: ["Python", "PyTorch", "Whole-Slide Imaging (WSI)", "Multiple Instance Learning (MIL)", "Attention Aggregation", "Medical MLLM"],
      links: []
    },

    {
      id: "number-theory-agent-sieve",
      categories: ["ai"],
      featured: false,
      period: { zh: "2026.11 – 2026.12", en: "Nov 2026 – Dec 2026" },
      domainTag: { zh: "知识图谱证明辅助 Agent · 算法可视化", en: "Theorem-Graph Proof Agent · Algorithm Visualization" },
      statusType: "completed",
      statusLabel: { zh: "已开源并上线交互站", en: "Open-Source & Live Demo" },
      title: {
        zh: "公理至 Th15 零循环论证数论证明 Agent 与百万素数筛法可视化",
        en: "Axiom-to-Th15 Bounded Number-Theory Proof Agent & 1M Prime Sieve Visualizer"
      },
      role: {
        zh: "课程拓展工程作品 · 上海大学《初等数论》",
        en: "Coursework Engineering Showcase · Elementary Number Theory, SHU"
      },
      summary: {
        zh: "将 13 页手写课堂笔记结构化为公理、归纳法、定义及定理（≤ Th15）严格依赖图谱，封装禁止超纲与循环论证的 Agent Skill 及交互高亮网页；并纯 Python 实现 N = 1,000,000 四种素数筛法基准与乌拉姆螺旋 1080p 渲染器。",
        en: "Structured 13 pages of handwritten lecture notes into a strict dependency DAG (Axioms through Th15) powering a zero-circular-reasoning Proof Agent Skill and split-pane web graph, paired with a pure-Python N = 1,000,000 four-sieve benchmark and Ulam spiral 1080p FFmpeg renderer."
      },
      highlights: {
        zh: [
          "受限知识域防越界证明 Agent：构建包含公理、7 类归纳/良序方法、Def1–4、P1–P6、Th1–Th15、Cor1–Cor7 的标准化知识库与题型路由表，强制证明仅引用 ≤ Th15 前置节点并流光高亮依赖路径。",
          "百万级素数筛法基准与高清渲染：实现经典埃氏筛、欧拉线性筛、分段埃氏筛与 NumPy 向量化筛对比实验，构建 1000×1000 矩阵 / 乌拉姆螺旋实时显微镜交互界面及 FFmpeg 管道直出 1080p 30fps 演示视频。"
        ],
        en: [
          "Bounded-Domain Proof Agent: Encoded axioms, 7 induction/well-ordering principles, Def1–4, P1–P6, Th1–Th15, and Cor1–Cor7 into a standardized Agent Skill that enforces ≤ Th15 theorem bounds and animates live proof-dependency paths.",
          "1,000,000-Prime Sieve Suite: Benchmarked Eratosthenes, Euler linear, segmented, and NumPy-vectorized sieves alongside a 1000×1000 Ulam spiral interactive microscope and piped FFmpeg 1080p30 video renderer."
        ]
      },
      stack: ["Agent Skill", "Interactive DAG", "Python", "NumPy", "Pillow", "Tkinter", "FFmpeg"],
      links: [
        { type: "live", label: { zh: "在线交互页面", en: "Live Showcase" }, url: "https://qunamul-hou.github.io/elementary-number-theory-showcase/" },
        { type: "repo", label: { zh: "GitHub 仓库", en: "GitHub Repo" }, url: "https://github.com/qunamul-hou/elementary-number-theory-showcase" }
      ]
    },

    {
      id: "materials-fatigue-rul",
      categories: ["research"],
      featured: false,
      period: { zh: "2026.09 – 至今", en: "Sep 2026 – Present" },
      domainTag: { zh: "AI4Science · 材料时序建模", en: "AI4Science · Materials Time-Series" },
      statusType: "proposal",
      statusLabel: { zh: "开题论证阶段", en: "Proposal & Formulation Stage" },
      title: {
        zh: "材料疲劳损伤演化与剩余寿命（RUL）时序预测",
        en: "Material Fatigue Damage Evolution & Remaining Useful Life (RUL) Prediction"
      },
      role: {
        zh: "本科毕业设计前期开题课题 · 刘悦教授指导",
        en: "Undergraduate Thesis Topic (Proposal Stage) · Advised by Prof. Yue Liu"
      },
      summary: {
        zh: "探索时间序列深度学习在材料疲劳退化建模中的交叉应用。拟采用滑动窗口特征提取结合 LSTM / 时序卷积网络（TCN），按独立试件严格划分数据开展剩余寿命（RUL）预测与跨工况泛化评估。",
        en: "Cross-disciplinary formulation applying sliding-window temporal feature extraction and LSTM / TCN architectures to specimen-isolated material fatigue damage tracking and Remaining Useful Life (RUL) forecasting."
      },
      highlights: {
        zh: [
          "实验与防泄漏评估设计：计划严格按独立物理试件（Specimen-level split）划分训练与测试集，避免同一试件相邻时间窗泄漏，以 MAE、RMSE 量化剩余寿命误差并考察跨加载工况泛化能力。"
        ],
        en: [
          "Leakage-Free Specimen Evaluation Plan: Formulating specimen-isolated data splits to prevent intra-specimen window leakage, evaluating RUL accuracy via MAE/RMSE and cross-loading-condition generalization."
        ]
      },
      boundaryNote: {
        zh: "进度说明：当前处于开题方案设计与数据路线论证阶段，尚未产出正式实验数值结果。",
        en: "Stage Note: Currently in thesis proposal and experimental design validation; no empirical benchmark results are claimed yet."
      },
      stack: ["Time-Series ML", "LSTM / TCN", "Remaining Useful Life (RUL)", "Materials Informatics"],
      links: []
    },

    {
      id: "cnc-automated-modeling",
      categories: ["venture"],
      featured: false,
      period: { zh: "2026 – 至今", en: "2026 – Present" },
      domainTag: { zh: "工业自动化创业 · 三维建模与制造", en: "Industrial Venture · CNC & Automated 3D Modeling" },
      statusType: "proposal",
      statusLabel: { zh: "联合创始人 · 孵化阶段", en: "Co-Founder · Incubation Stage" },
      title: {
        zh: "CNC 精密加工与自动化三维建模服务孵化项目",
        en: "CNC Machining & Automated 3D Modeling Workflow Venture"
      },
      role: {
        zh: "联合创始人（Co-Founder） · 商业模式与自动化流程设计",
        en: "Co-Founder · Business Development & Workflow Automation"
      },
      summary: {
        zh: "聚焦传统精密制造与三维建模接单环节中的沟通低效与非标流程痛点，探索将自动化工作流引入三维建模交付、需求对接与生产协同环节，统筹客户开发、商业模式设计与供应链资源整合。",
        en: "Incubating an automated workflow approach to streamline non-standard 3D CAD modeling, client requirement intake, and CNC machining coordination."
      },
      highlights: {
        zh: [
          "业务与技术整合：负责潜在客户需求开发与对接、商业定价与服务模式设计、三维建模生产流程梳理及自动化工作流规划。"
        ],
        en: [
          "Business & Workflow Integration: Leading customer discovery, commercial workflow design, 3D modeling service coordination, and automation pipeline planning."
        ]
      },
      boundaryNote: {
        zh: "进度说明：项目当前处于早期孵化与流程打磨阶段，按真实孵化状态呈现。",
        en: "Stage Note: Early-stage venture currently in workflow incubation and market validation."
      },
      stack: ["3D Modeling", "CNC Manufacturing", "Workflow Automation", "Business Development", "Operations"],
      links: []
    },

    {
      id: "consulting-and-tulip-club",
      categories: ["venture", "quant"],
      featured: false,
      period: { zh: "2024 – 至今", en: "2024 – Present" },
      domainTag: { zh: "团队管理交付 · 二级市场与量化社团", en: "Project Delivery · Finance & Quant Society" },
      statusType: "completed",
      statusLabel: { zh: "累计履约 21 位客户 · 社团骨干", en: "21 Paying Clients Delivered · Core Member" },
      title: {
        zh: "定制化教育咨询 SOP 交付实践 & 上海大学郁金香投资社",
        en: "Customized Consulting Operations (3-Person Team) & SHU Tulip Investment Club"
      },
      role: {
        zh: "项目负责人（3 人团队） · 郁金香投资社骨干成员",
        en: "Project Lead (3-Person Team) · Core Member, SHU Tulip Investment Club"
      },
      summary: {
        zh: "兼具从零组建小团队完成付费客户商业闭环的实战经验，以及高校金融投资社团二级市场投研与量化策略研讨经历。",
        en: "Hands-on experience managing a 3-person service team through full commercial delivery for 21 paying clients, paired with active secondary-market and quantitative strategy research at Shanghai University's Tulip Investment Club."
      },
      highlights: {
        zh: [
          "定制化教育咨询服务（2024 – 至今）：作为 3 人团队负责人，面向 21 位付费客户主导前期需求诊断、定制化方案设计、进度追踪与售后复盘，建立标准化服务 SOP 与协同排期机制，实现高质量履约闭环。",
          "上海大学郁金香投资社（骨干成员）：深度参与二级市场投研分析、量化交易策略专题研讨及跨校金融投资社团交流活动。"
        ],
        en: [
          "Customized Educational Consulting (2024 – Present): Led a 3-person team serving 21 paying clients across diagnostic intake, tailored planning, standardized SOP scheduling, and post-delivery review.",
          "SHU Tulip Investment Club (Core Member): Participated in secondary-market equity/macro analysis, quantitative trading strategy seminars, and inter-university investment forums."
        ]
      },
      stack: ["SOP Operations", "Client Discovery", "Team Coordination", "Secondary Market Research", "Quant Strategy Seminars"],
      links: []
    }
  ],

  educationAndSkills: {
    sectionTitle: {
      zh: "教育背景与技术能力栈",
      en: "Education & Technical Stack"
    },
    education: {
      zh: {
        school: "上海大学（211 / 双一流）",
        degree: "计算机科学与技术 · 工学学士（本科在读）",
        period: "2024.09 – 2028.06（预计毕业）",
        location: "中国 · 上海",
        gpaLine: "本科当前总均分：85.3 / 100（持续提升中）",
        coursesTitle: "代表性优势课程绩点",
        courses: [
          { name: "线性代数", score: "4.0 / 4.0" },
          { name: "离散数学", score: "3.7 / 4.0" },
          { name: "ACM 算法相关课程", score: "3.7 / 4.0" }
        ],
        activitiesTitle: "校园与学术共同体",
        activities: [
          "上海大学郁金香投资社 · 骨干成员（二级市场投研与量化策略研讨）",
          "多实验室交叉科研训练：科学计算与三维点云（武频教授）、具身智能 VLA（杨小龙博士）、医学多模态 WSI（方昱春教授）"
        ]
      },
      en: {
        school: "Shanghai University (Project 211 / Double First-Class)",
        degree: "B.Eng. in Computer Science and Technology",
        period: "Sep 2024 – Jun 2028 (Expected)",
        location: "Shanghai, China",
        gpaLine: "Cumulative Average: 85.3 / 100",
        coursesTitle: "Highlighted Quantitative & CS Coursework",
        courses: [
          { name: "Linear Algebra", score: "4.0 / 4.0" },
          { name: "Discrete Mathematics", score: "3.7 / 4.0" },
          { name: "ACM Competitive Programming", score: "3.7 / 4.0" }
        ],
        activitiesTitle: "Campus & Research Involvement",
        activities: [
          "Core Member, Shanghai University Tulip Investment Club (equity research & quantitative strategy seminars)",
          "Undergraduate Researcher across Scientific ML / 3D Point Cloud (Prof. Pin Wu), Embodied Robotics VLA (Dr. Xiaolong Yang), and Computational Pathology WSI (Prof. Yuchun Fang)"
        ]
      }
    },
    skillGroups: [
      {
        title: { zh: "编程语言与底层环境", en: "Languages & Environments" },
        items: ["Python", "C / C++", "8086 Assembly", "Linux / macOS CLI", "Git / GitHub", "Docker / Docker Compose", "Remote CUDA GPU Workflow"]
      },
      {
        title: { zh: "量化研究与时序科学计算", en: "Quant Research & Scientific Computing" },
        items: ["PyTorch", "scikit-learn", "pandas", "NumPy", "MATLAB", "Walk-Forward Validation", "Cost-Attribution Backtesting", "Paired Bootstrap & Calibration"]
      },
      {
        title: { zh: "前沿深度学习与多模态表征", en: "Deep Learning & Multimodal Representation" },
        items: ["3D Point Clouds (PCN / AdaPoinTr)", "Time-Series DL (TCN / PatchTST / 1D-CNN / GASF)", "Vision-Language-Action (VLA)", "WSI Patching & MIL Attention"]
      },
      {
        title: { zh: "AI Agent 与企业自动化工程", en: "AI Agents & Workflow Engineering" },
        items: ["n8n Workflow Orchestration", "Ollama (Qwen3 / Gemma4)", "LLM API & Grounded Prompting", "Idempotent Webhook & SQLite", "FFmpeg / Pillow Automated Synthesis"]
      }
    ]
  },

  resumes: {
    sectionTitle: {
      zh: "多版本 PDF 简历在线预览与下载",
      en: "Downloadable PDF Resumes / CVs"
    },
    sectionSubtitle: {
      zh: "针对不同岗位与交流场景整理了三份侧重清晰的最新简历版本，支持浏览器直接预览或一键下载。",
      en: "Tailored resume editions highlighting Quantitative Research/Dev, AI Application & Agent Engineering, or a comprehensive overview."
    },
    previewLabel: { zh: "在线预览 PDF", en: "Preview PDF" },
    downloadLabel: { zh: "下载简历", en: "Download PDF" },
    items: [
      {
        id: "cv-quant",
        tag: { zh: "量化投递首选", en: "Quantitative Track" },
        title: { zh: "量化研究与量化开发实习简历", en: "Quantitative Research & Dev Resume" },
        updated: { zh: "更新于 2026.12", en: "Updated Dec 2026" },
        desc: {
          zh: "重点展开 CryptoPatternFusion 双轨数据治理、防泄漏四折月度前推验证、15 万条价格形态统计基准、滑点与资金费成本归因回测，以及三维物理场科学计算经历。",
          en: "Focuses on CryptoPatternFusion leakage-free walk-forward pipelines, 150k-curve pattern benchmark, transaction-cost attribution backtesting, and 3D physical-field scientific computing."
        },
        file: "assets/cv/Qinbo_Hou_Quant_Research_Dev_CV.pdf",
        downloadName: "侯勤博_量化研究与开发实习简历.pdf"
      },
      {
        id: "cv-ai",
        tag: { zh: "AI 工程与解决方案", en: "AI Engineering Track" },
        title: { zh: "AI 应用与 Agent 工程实习简历", en: "AI Application & Agent Engineering Resume" },
        updated: { zh: "更新于 2026.12", en: "Updated Dec 2026" },
        desc: {
          zh: "重点展开 JewelryCRM AI 异步幂等架构与 16 路并发防重压测、逐字原文防幻觉护栏、可复现深度学习评测管线，以及 VLA 机器人与 WSI 多模态课题。",
          en: "Highlights JewelryCRM AI async idempotent architecture, 16-way concurrency testing, verbatim anti-hallucination guardrails, reproducible ML pipelines, and VLA/WSI multimodal research."
        },
        file: "assets/cv/Qinbo_Hou_AI_Agent_Engineering_CV.pdf",
        downloadName: "侯勤博_AI应用与Agent工程实习简历.pdf"
      },
      {
        id: "cv-general",
        tag: { zh: "全经历综合版", en: "Comprehensive Overview" },
        title: { zh: "侯勤博综合个人简历（科研 + 项目 + 实践）", en: "Comprehensive Academic & Project CV" },
        updated: { zh: "更新于 2026.11", en: "Updated Nov 2026" },
        desc: {
          zh: "完整收录量化时序项目、四大科研课题（CFD 点云 / 机器人 VLA / 病理 WSI / 材料疲劳开题）、团队管理实践与校园金融社团经历。",
          en: "Complete record spanning quantitative time-series research, all four laboratory/thesis topics (CFD, VLA, WSI, Materials RUL), team leadership, and Tulip Investment Club."
        },
        file: "assets/cv/Qinbo_Hou_Comprehensive_CV.pdf",
        downloadName: "侯勤博_综合个人简历.pdf"
      }
    ]
  },

  contact: {
    sectionTitle: {
      zh: "联系方式与交流合作",
      en: "Contact & Collaboration"
    },
    sectionSubtitle: {
      zh: "欢迎关于量化研究/开发实习、AI 应用与 Agent 工程实习、学术科研合作或商业技术交流的联系。",
      en: "Feel free to reach out regarding Quant / AI Engineering internships, academic research collaborations, or technical discussions."
    },
    copySuccess: { zh: "已复制到剪贴板", en: "Copied to clipboard" },
    copyHint: { zh: "点击复制", en: "Click to copy" },
    email: "qunamul@gmail.com",
    phoneDisplay: "+86 187-2195-0549",
    phoneRaw: "18721950549",
    githubUrl: "https://github.com/qunamul-hou",
    githubDisplay: "github.com/qunamul-hou",
    location: { zh: "中国 · 上海（上海大学）", en: "Shanghai, China (Shanghai University)" },
    availability: {
      zh: "上海本地 · 近期可到岗实习（每周 3–4 天，寒暑假全勤，可持续 3–6 个月）",
      en: "Based in Shanghai · Available 3–4 days/week during term & full-time during breaks (3–6 months)"
    },
    footerNote: {
      zh: "© 2026 侯勤博 (Qinbo Hou). 所有实验指标与项目状态均基于真实代码库与实验室进展核对。",
      en: "© 2026 Qinbo Hou (侯勤博). All metrics and project stages are strictly verified against source repositories and active lab milestones."
    }
  },

  modalLabels: {
    zh: {
      close: "关闭详情",
      highlights: "核心工作与技术细节",
      stack: "涉及技术栈",
      links: "相关链接与入口"
    },
    en: {
      close: "Close",
      highlights: "Key Technical Contributions & Details",
      stack: "Technical Stack",
      links: "Repositories & Live Links"
    }
  }
};
