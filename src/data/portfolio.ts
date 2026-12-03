export type Locale = 'zh-CN' | 'en';

export interface Bilingual<T = string> {
  'zh-CN': T;
  en: T;
}

export interface HighlightItem {
  lead: string;
  body: string;
}

export interface FlagshipProject {
  id: 'cortexos' | 'specs' | 'gpr' | 'quantnova' | 'arena';
  index: string;
  badge: Bilingual;
  badgeTone: 'terracotta' | 'sage' | 'cobalt' | 'amber';
  title: Bilingual;
  versionOrNote: Bilingual;
  tagline: Bilingual;
  summary: Bilingual;
  highlights: Bilingual<HighlightItem[]>;
  tech: string[];
  links: {
    label: Bilingual;
    url: string;
  }[];
}

export interface DshPluginItem {
  id: 'radar' | 'usage' | 'approval' | 'balance';
  name: string;
  slot: string;
  tagline: Bilingual;
  detail: Bilingual;
  repoUrl: string;
}

export interface CompactWorkItem {
  name: string;
  category: Bilingual;
  badgeTone: 'sage' | 'terracotta' | 'cobalt' | 'amber' | 'neutral';
  summary: Bilingual;
  tech: string[];
  repoUrl: string;
}

export const PROFILE = {
  name: {
    'zh-CN': '张梓浚',
    en: 'Mark Zhang',
  } as Bilingual,
  subName: {
    'zh-CN': 'Mark Zhang',
    en: '张梓浚',
  } as Bilingual,
  handle: '@marksimZ',
  githubUrl: 'https://github.com/marksimZ',
  email: '2819391494@qq.com',
  nav: {
    works: { 'zh-CN': '代表作', en: 'Selected Works' },
    ecosystem: { 'zh-CN': 'Agent 生态', en: 'Agent Ecosystem' },
    more: { 'zh-CN': '更多作品', en: 'More Systems' },
    about: { 'zh-CN': '背景与准则', en: 'Background' },
  },
  hero: {
    kicker: {
      'zh-CN': 'AI 原生工作台 · Agent 工具链 · 金融科技工程',
      en: 'AI Workbenches · Agent Tooling · Quantitative FinTech',
    } as Bilingual,
    titlePrefix: {
      'zh-CN': '构建边界清晰、证据可溯的 ',
      en: 'Building deterministic, evidence-backed ',
    } as Bilingual,
    titleEmphasis: {
      'zh-CN': 'AI 软件系统与开发者工具',
      en: 'AI systems & agent tools',
    } as Bilingual,
    titleSuffix: {
      'zh-CN': '。',
      en: '.',
    } as Bilingual,
    lead: {
      'zh-CN':
        '我是张梓浚（Mark Zhang），华南师范大学金融科技专业本科在读。近期专注于本地优先的 AI 认知工作台、零上下文 Agent 可用性/混沌盲测实验室、DeepSeek Harness 插件生态，以及桌面端量化分析工具的设计与交付。',
      en: 'Undergraduate in FinTech at South China Normal University. I design and ship local-first AI cognitive studios, zero-context usability and chaos labs for coding agents, DeepSeek Harness UI extensions, and desktop quantitative research software.',
    } as Bilingual,
    meta: [
      {
        label: { 'zh-CN': '院校与专业', en: 'Education' },
        value: {
          'zh-CN': '华南师范大学 · 金融科技（2024 – 2028）',
          en: 'SCNU · B.Econ. in FinTech (2024 – 2028)',
        },
      },
      {
        label: { 'zh-CN': '研究与工程重心', en: 'Focus Areas' },
        value: {
          'zh-CN': '桌面软件架构 / Agent 评测与插件 / 量化金融系统',
          en: 'Desktop Architecture / Agent QA & Plugins / Quant Systems',
        },
      },
      {
        label: { 'zh-CN': '近期里程碑', en: 'Recent Milestone' },
        value: {
          'zh-CN': 'HackaStone 2026 全球总决赛（赴阿姆斯特丹答辩）',
          en: 'HackaStone 2026 Global Finalist (Amsterdam Defense)',
        },
      },
    ],
    ctaPrimary: {
      'zh-CN': '浏览 GitHub 主页',
      en: 'GitHub (@marksimZ)',
    } as Bilingual,
    ctaEmail: {
      'zh-CN': '邮件联系',
      en: 'Email Me',
    } as Bilingual,
    copyEmailToast: {
      'zh-CN': '已复制邮箱',
      en: 'Copied to clipboard',
    } as Bilingual,
  },
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'cortexos',
    index: '01',
    badge: { 'zh-CN': '本地优先桌面端', en: 'Local-First Desktop' },
    badgeTone: 'cobalt',
    title: { 'zh-CN': 'CortexOS 3D', en: 'CortexOS 3D' },
    versionOrNote: { 'zh-CN': 'v0.2.1-rc.4 · Windows', en: 'v0.2.1-rc.4 · Windows' },
    tagline: {
      'zh-CN': '融合多轮对话、不可变版本化知识库与可观测执行图谱的 AI 认知工作台',
      en: 'Local-first AI cognitive studio uniting conversations, versioned knowledge, and observable execution graphs',
    },
    summary: {
      'zh-CN':
        '将本地大模型（Ollama）对话、可核对的知识沉淀与 3D 关系网络置于同一工作区。前端仅负责呈现，所有文件受限读取、SQLite 事务与模型流式通信均由 Rust 应用层严格收敛。',
      en: 'Places local Ollama conversations, auditable knowledge curation, and 3D graph exploration in one workspace. The React UI holds zero direct filesystem or DB privileges; Rust enforces workspace boundaries, transactions, and run-scoped streaming.',
    },
    highlights: {
      'zh-CN': [
        {
          lead: '可追溯知识版本',
          body: '摘录先存草稿、确认后生成不可变知识版本并同步 FTS5 索引；每条引用精确绑定源文件版本与行号范围。',
        },
        {
          lead: '双模 3D 图谱与真实轨迹投影',
          body: '知识关系图与执行轨迹图共享视口引擎；执行图严格从追加式事件与上下文快照投影，绝不补造历史运行记录。',
        },
        {
          lead: '工程级桌面交付',
          body: '启用 SQLite WAL、外键约束与升级前一致性备份，单进程数据目录锁保护，已发布多个 Windows 预发布安装包。',
        },
      ],
      en: [
        {
          lead: 'Immutable Knowledge Lineage',
          body: 'Drafts promote to immutable approved versions indexed in SQLite FTS5, binding every citation to exact source file revisions and line ranges.',
        },
        {
          lead: 'Dual 3D Graphs & Honest Trace Projection',
          body: 'Knowledge relations and execution traces share a custom viewport; execution steps project strictly from append-only events and request snapshots.',
        },
        {
          lead: 'Production Desktop Rigor',
          body: 'Single-instance data lock, SQLite WAL + pre-migration backup verification, and packaged Windows releases.',
        },
      ],
    },
    tech: ['Rust', 'Tauri 2', 'TypeScript', 'React', 'SQLite + FTS5', '3D Viewport', 'Ollama'],
    links: [
      {
        label: { 'zh-CN': '仓库源码', en: 'Repository' },
        url: 'https://github.com/marksimZ/CortexOS',
      },
      {
        label: { 'zh-CN': '发行版 v0.2.1-rc.4', en: 'Release v0.2.1-rc.4' },
        url: 'https://github.com/marksimZ/CortexOS/releases',
      },
    ],
  },
  {
    id: 'specs',
    index: '02',
    badge: { 'zh-CN': 'Agent 盲测实验室', en: 'Agent QA Labs' },
    badgeTone: 'terracotta',
    title: { 'zh-CN': 'UserSpec & MonkeySpec', en: 'UserSpec & MonkeySpec' },
    versionOrNote: {
      'zh-CN': 'Web · Mobile H5 · Desktop',
      en: 'Web · Mobile H5 · Desktop',
    },
    tagline: {
      'zh-CN': '解决 AI 自测“上下文污染”与“白盒放水”的双生隔离盲测体系',
      en: 'Twin zero-context usability and snapshot-backed chaos labs for AI coding agents',
    },
    summary: {
      'zh-CN':
        '当 Coding Agent 在读过源码的同一会话里自测产品时，会无意识容忍内部枚举暴露、绕开未加防抖的按钮并污染本地数据库。这两套技能将协调器与零源码权限的盲测子代理彻底隔离。',
      en: 'Code-aware agents unconsciously forgive leaked internal enums, dodge unguarded race windows, and leave test garbage in local DBs. These twin labs isolate a zero-repo-access blind subagent behind a host coordinator.',
    },
    highlights: {
      'zh-CN': [
        {
          lead: 'UserSpec（三阶可用性硬门禁）',
          body: '仅传入裸 URL 或窗口 PID，强制通过 5 秒首屏理解门禁、无提示幽灵功能走查，以及禁按 F5 的跨视图实时状态联动检验。',
        },
        {
          lead: 'MonkeySpec（快照保护下的黑盒破坏）',
          body: '测试前硬快照本地数据库与上传目录，随后注入 200ms 连击、220+ 超长无空格串、伪装 PNG 等边缘载荷，支持一键无损还原数据。',
        },
        {
          lead: '三通道取证复现',
          body: '同步捕获 UI 崩坏、Console/HTTP 5xx 异常与后端数据库脏行，修复后拉起全新零记忆盲测实例复验。',
        },
      ],
      en: [
        {
          lead: 'UserSpec (3-Stage Usability Gate)',
          body: 'Receives only a bare URL or window PID: enforces a 5-second comprehension gate, unguided workflow discovery, and F5-free cross-view state sync.',
        },
        {
          lead: 'MonkeySpec (Snapshot-Protected Chaos)',
          body: 'Snapshots local SQLite/JSON/uploads first, then unleashes 5×/200ms CTA mashing, malformed files, and boundary strings with zero-pollution restore.',
        },
        {
          lead: 'Tri-Channel Forensics',
          body: 'Correlates UI breakage, Console/HTTP 5xx errors, and backend dirty rows, requiring a fresh blind subagent retest after fixes.',
        },
      ],
    },
    tech: ['Subagent Isolation', 'Playwright', 'PowerShell', 'Sandbox Snapshot', 'Web / H5 / Desktop'],
    links: [
      {
        label: { 'zh-CN': 'UserSpec 仓库', en: 'UserSpec Repo' },
        url: 'https://github.com/marksimZ/UserSpec',
      },
      {
        label: { 'zh-CN': 'MonkeySpec 仓库', en: 'MonkeySpec Repo' },
        url: 'https://github.com/marksimZ/MonkeySpec',
      },
    ],
  },
  {
    id: 'gpr',
    index: '03',
    badge: { 'zh-CN': '跨端应用与信源核验', en: 'Mobile & Evidence Pipeline' },
    badgeTone: 'sage',
    title: { 'zh-CN': 'GrandPrixReminder', en: 'GrandPrixReminder' },
    versionOrNote: { 'zh-CN': 'Release v1.1.0 · Android', en: 'Release v1.1.0 · Android' },
    tagline: {
      'zh-CN': '配备原始信源追踪简报与交互式 3D 赛车技术演进图解的 F1 赛事周末伴侣',
      en: 'F1 race weekend companion featuring source-linked briefings and an interactive 3D car evolution explorer',
    },
    summary: {
      'zh-CN':
        '采用克制的杂志编辑感（Editorial UI）构建移动端体验，涵盖本地时区赛程倒计时、防剧透开关、本地通知提醒，以及严格绑定官方信源的赛后简报与赛车技术升级时间线。',
      en: 'Built with a calm editorial layout for race schedules, spoiler-free reading, local session reminders, and an evidence-checked pipeline for post-race briefings and technical upgrade lifecycles.',
    },
    highlights: {
      'zh-CN': [
        {
          lead: '严苛的证据链约束',
          body: 'Briefing 与 Evolution 模块经过官方信源抓取、证据核对与独立审查；缺乏信源支撑的意图或引语显式保持隐藏，中英双语共享事实与证据 ID。',
        },
        {
          lead: '3D 技术图解（Evolution）',
          body: '提供标准/技术双模式、五向机位、爆炸拆解（Exploded）与幽灵对比（Ghost Compare），直观呈现空气动力学套件迭代。',
        },
        {
          lead: '完整的异常状态设计',
          body: '针对断网、过期缓存、空数据与低置信度信源均设计了明确的降级视图，已构建签名版 APK 支持覆盖升级。',
        },
      ],
      en: [
        {
          lead: 'Source-Verified Pipeline',
          body: 'Briefing and Evolution items retain traceable original sources; unsupported analysis or quotes remain explicitly hidden across both English and Chinese locales.',
        },
        {
          lead: 'Interactive 3D Technical Explorer',
          body: 'Supports Standard/Technical modes, five camera presets, Exploded view, and Ghost Compare across upgrade timelines.',
        },
        {
          lead: 'Resilient Editorial UI',
          body: 'Explicit offline, stale-cache, empty-data, and low-confidence states, delivered as an in-place upgradable signed Android APK.',
        },
      ],
    },
    tech: ['Flutter', 'Dart', 'FastAPI', 'Python', '3D Illustration', 'Bilingual UI'],
    links: [
      {
        label: { 'zh-CN': '仓库源码', en: 'Repository' },
        url: 'https://github.com/marksimZ/grand-prix-reminder',
      },
      {
        label: { 'zh-CN': 'Release v1.1', en: 'Release v1.1' },
        url: 'https://github.com/marksimZ/grand-prix-reminder/releases',
      },
    ],
  },
  {
    id: 'quantnova',
    index: '04',
    badge: { 'zh-CN': '量化金融桌面端', en: 'Quantitative FinTech' },
    badgeTone: 'amber',
    title: { 'zh-CN': 'QuantNova', en: 'QuantNova' },
    versionOrNote: { 'zh-CN': 'C++17 / Qt 6.8 + FastAPI', en: 'C++17 / Qt 6.8 + FastAPI' },
    tagline: {
      'zh-CN': '集组合风险度量、有效前沿优化、真实持仓核算与模拟交易于一体的桌面量化平台',
      en: 'Desktop portfolio analytics platform uniting C++/Qt native UI with a Python quantitative engine',
    },
    summary: {
      'zh-CN':
        '将金融科技专业理论工程化落地：采用 C++17 / Qt 6.8 构建原生图表客户端，通过 FastAPI 驱动纯 Python 量化计算层与 SQLite 用户级数据隔离，支持独立打包发布。',
      en: 'Bridges quantitative finance theory with desktop engineering: pairs a native C++17 / Qt 6.8 client with a FastAPI service layer, SciPy/NumPy analytics engine, and per-user SQLite storage.',
    },
    highlights: {
      'zh-CN': [
        {
          lead: '全维风险与组合优化',
          body: '实现收益率、最大回撤、VaR / CVaR、夏普比率、最大夏普/最小方差有效前沿优化、GBM 蒙特卡洛置信区间与压力测试。',
        },
        {
          lead: '零门槛真实持仓与隔离模拟盘',
          body: '支持移动加权平均成本流水录入，自动兼容 GBK 编码识别主流券商导出的持仓 CSV；模拟交易账户与真实持仓物理隔离。',
        },
        {
          lead: '结构化报告与双端单测',
          body: '一键导出 HTML / PDF / Markdown 分析报告，集成 DeepSeek 固定结构风险解读，配套 GoogleTest 与 pytest 单元测试。',
        },
      ],
      en: [
        {
          lead: 'Risk Metrics & Optimization',
          body: 'Computes drawdown, VaR/CVaR, Sharpe ratio, Efficient Frontier (Max Sharpe / Min Variance), GBM Monte Carlo bands, and stress tests.',
        },
        {
          lead: 'Broker CSV Import & Paper Trading',
          body: 'Parses GBK-encoded broker CSV exports automatically with moving-average cost accounting alongside an isolated virtual trading account.',
        },
        {
          lead: 'Multi-Format Reports & Test Suites',
          body: 'Generates HTML/PDF/Markdown reports with structured DeepSeek risk commentary, backed by GoogleTest (C++) and pytest suites.',
        },
      ],
    },
    tech: ['C++17', 'Qt 6.8', 'Python 3.12', 'FastAPI', 'NumPy / SciPy', 'SQLite', 'GoogleTest'],
    links: [
      {
        label: { 'zh-CN': '仓库源码', en: 'Repository' },
        url: 'https://github.com/marksimZ/QuantNova',
      },
    ],
  },
  {
    id: 'arena',
    index: '05',
    badge: { 'zh-CN': 'HackaStone 2026 全球总决赛', en: 'HackaStone 2026 Global Finalist' },
    badgeTone: 'cobalt',
    title: {
      'zh-CN': 'Cognitive Arena · 认知竞技场',
      en: 'Cognitive Arena',
    },
    versionOrNote: {
      'zh-CN': '全球 50+ 高校突围 · 阿姆斯特丹答辩',
      en: 'Top Global Finalist · Amsterdam Defense',
    },
    tagline: {
      'zh-CN': '多智能体哲学与跨学科圆桌思辨教育平台（Web + SwiftUI 双端）',
      en: 'Multi-agent philosophical and interdisciplinary debate platform across Web and native SwiftUI',
    },
    summary: {
      'zh-CN':
        '由本人主导核心产品创意并参与全栈构建，入选新加坡 HackaStone 2026 全球 AI 教育智能体挑战赛全球总决赛并赴阿姆斯特丹现场答辩。通过多角色思辨交锋与认知画像，训练批判性思维。',
      en: 'Originated the core product concept and co-built the full-stack platform selected as a Global Finalist at HackaStone 2026 (Singapore), advancing out of 50+ universities to defend in Amsterdam.',
    },
    highlights: {
      'zh-CN': [
        {
          lead: '多智能体圆桌交锋',
          body: '后端统一编排 Atlas / Nova / Forge / Ledger / Echo / Sentinel 等百炼智能体，支持思想家地图、双人辩论与多思想家圆桌讨论。',
        },
        {
          lead: '个人思维画像沉淀',
          body: '对用户在思辨过程中的论点结构、立场演进与盲区生成结构化思维画像反馈。',
        },
        {
          lead: '跨端体验对齐',
          body: '包含 React + Vite Web 端、Spring Boot + MyBatis 服务端，以及能力完整对齐的原生 SwiftUI 客户端。',
        },
      ],
      en: [
        {
          lead: 'Multi-Agent Roundtable Orchestration',
          body: 'Coordinates specialized Alibaba Bailian agents (Atlas, Nova, Forge, Ledger, Echo, Sentinel) for structured philosophical and disciplinary debates.',
        },
        {
          lead: 'Cognitive Profiling',
          body: 'Synthesizes user argumentation patterns, blind spots, and stance evolution into an actionable cognitive portrait.',
        },
        {
          lead: 'Web & Native SwiftUI Parity',
          body: 'Ships a React + TypeScript web app, Spring Boot + MyBatis backend, and a feature-aligned native SwiftUI iOS/macOS client.',
        },
      ],
    },
    tech: ['React', 'TypeScript', 'Spring Boot', 'MyBatis', 'SwiftUI', 'Multi-Agent'],
    links: [
      {
        label: { 'zh-CN': '赛事仓库', en: 'Competition Repo' },
        url: 'https://github.com/LuYiwen007/hackAstone',
      },
    ],
  },
];

export const DSH_PLUGINS: DshPluginItem[] = [
  {
    id: 'radar',
    name: 'dsh-session-radar',
    slot: 'frame.top-right',
    tagline: {
      'zh-CN': '右上角紧凑多会话与子代理状态雷达，空闲时完全隐身',
      en: 'Top-right multi-session & sub-agent status pill that renders nothing when idle',
    },
    detail: {
      'zh-CN':
        '基于持久化事件流聚合根会话与子代理，按「等审批 → 运行中 → 失败 → 近期完成」严格排序，一键跨会话跳转，不产生额外投影读取开销。',
      en: 'Aggregates child sub-agents under root sessions from durable events, ordered deliberately (approvals → running → failed → recent), with one-click session switching.',
    },
    repoUrl: 'https://github.com/marksimZ/dsh-session-radar',
  },
  {
    id: 'usage',
    name: 'dsh-usage-kit',
    slot: 'input.dock + turn.footer',
    tagline: {
      'zh-CN': '按需浮现的上下文压缩教练 + 每轮底部的单行费用与缓存回执',
      en: 'Action-only context compaction coach + inline per-turn cost & cache receipt',
    },
    detail: {
      'zh-CN':
        '教练条仅在上下文接近满载或缓存命中偏低时出现并支持一键 /compact；单行回执按官方峰谷目录实时折算人民币开销与四类 Token 明细。',
      en: 'The coach stays invisible until compaction is actionable; the turn receipt prices all four token buckets against peak/off-peak rates in one quiet line.',
    },
    repoUrl: 'https://github.com/marksimZ/dsh-usage-kit',
  },
  {
    id: 'approval',
    name: 'dsh-approval-guide',
    slot: 'conversation.input.dock',
    tagline: {
      'zh-CN': '零侵入挂载的高危审批白话解析器，绝不把未知命令判为安全',
      en: 'Non-invasive plain-language approval explainer with conservative risk escalation',
    },
    detail: {
      'zh-CN':
        '避开会覆盖原生按钮的单席位插槽，采用保守词法表与工作区路径越界检测标注影响范围（工作区外 / 系统目录 / 网络），将最终决定权留在原生审批卡。',
      en: 'Renders above the untouched native approval card, escalating outside-workspace or system paths to High Risk and labeling unmatched commands as human-verify rather than safe.',
    },
    repoUrl: 'https://github.com/marksimZ/dsh-approval-guide',
  },
  {
    id: 'balance',
    name: 'dsh-balance-guard',
    slot: 'frame.right-rail',
    tagline: {
      'zh-CN': '4px 贴边语义余额轨道与本轮剩余任务成本区间预测',
      en: '4px semantic right-edge balance rail with remaining-turn cost projection',
    },
    detail: {
      'zh-CN':
        '完全复用宿主 --dsw-* 主题令牌，直接读取已登录 DSH 账户余额而不触碰 API Key，在余额预计不足跑完当前任务时给出安静的缺口提示。',
      en: 'Uses native --dsw-* shell tokens exclusively, reads signed-in session balance without touching API keys, and flags projected shortfalls before a run mid-stalls.',
    },
    repoUrl: 'https://github.com/marksimZ/dsh-balance-guard',
  },
];

export const MORE_WORKS: CompactWorkItem[] = [
  {
    name: 'AI Drama IDE Lite',
    category: { 'zh-CN': '桌面创作 IDE · v0.2.62', en: 'Desktop Creative IDE · v0.2.62' },
    badgeTone: 'cobalt',
    summary: {
      'zh-CN':
        '面向个人创作者的桌面级 AI 漫剧创作工具，打通「小说 → 剧本 → 分镜 → 视频」全流水线。支持多模型供应商接入、Windows x64 与 macOS Apple Silicon 双端安装包及应用内自动更新。',
      en: 'Desktop AI comic-drama production IDE covering the novel → script → storyboard → video pipeline, shipping Windows x64 and macOS Apple Silicon installers with built-in auto-update.',
    },
    tech: ['Python', 'WebView2 / macOS', 'Multi-Provider AI', 'Auto-Updater'],
    repoUrl: 'https://github.com/marksimZ/ai-drama-ide-lite',
  },
  {
    name: 'FinEcon-Agent',
    category: { 'zh-CN': '金融计量研究引擎', en: 'Econometrics Research Agent' },
    badgeTone: 'amber',
    summary: {
      'zh-CN':
        '将白名单 Tool Registry 与确定性 Python 计量引擎结合：真实计算描述统计、OLS 回归、经典标准误与 AIC/BIC，未实现接口显式返回 501，杜绝大模型捏造统计检验结果。',
      en: 'Pairs a whitelisted Tool Registry with deterministic Python econometrics (descriptive stats, OLS, standard errors, AIC/BIC); unimplemented methods return HTTP 501 instead of hallucinated numbers.',
    },
    tech: ['FastAPI', 'Python 3.13', 'Pydantic', 'SQLite', 'OLS Engine'],
    repoUrl: 'https://github.com/marksimZ/FinEcon-Agent',
  },
  {
    name: 'ui-text-balance',
    category: { 'zh-CN': '多语言排版 Agent Skill', en: 'Multilingual UI Skill' },
    badgeTone: 'sage',
    summary: {
      'zh-CN':
        '修复多语言切换、窄窗口与字号缩放下的文本溢出及视觉失衡。明确区分真实溢出与字重失衡，拒绝无脑缩小中文字号，强制要求修改前后真实浏览器截图比对验收。',
      en: 'Corrects post-translation overflow and optical weight imbalance across locales and viewport scales without blindly shrinking CJK type, enforcing before/after browser screenshot verification.',
    },
    tech: ['Agent Skill', 'i18n Typography', 'Visual Regression', 'CSS Tokens'],
    repoUrl: 'https://github.com/marksimZ/ui-text-balance',
  },
  {
    name: 'stop-covering-your-ass',
    category: { 'zh-CN': '技术文档重构 Agent Skill', en: 'Technical Writing Skill' },
    badgeTone: 'terracotta',
    summary: {
      'zh-CN':
        '清理 AI 生成文档中泛滥的预防性免责套话与空洞限定词，在不丢失真实前置条件与安全边界的前提下，让技术文档开门见山陈述行为、证据与适用范围。',
      en: 'Strips defensive throat-clearing and empty qualifications from AI-written technical docs while keeping genuine scope limits, operational caveats, and evidence intact.',
    },
    tech: ['Agent Skill', 'Technical Editing', 'Bilingual EN / ZH'],
    repoUrl: 'https://github.com/marksimZ/stop-covering-your-ass',
  },
];

export const BACKGROUND_DATA = {
  timeline: [
    {
      period: '2026',
      title: {
        'zh-CN': 'HackaStone 2026 全球 AI 教育智能体挑战赛（新加坡）· 全球总决赛入围',
        en: 'HackaStone 2026 Global AI Edu-Agent Challenge (Singapore) · Global Finalist',
      },
      detail: {
        'zh-CN':
          '主导参赛作品 Cognitive Arena（认知竞技场）核心创意与开发，从全球 50+ 所参赛高校中突围晋级总决赛，赴荷兰阿姆斯特丹完成现场英文答辩展示。',
        en: 'Led product ideation and co-engineered Cognitive Arena, advancing out of 50+ universities worldwide to present and defend at the Global Finals in Amsterdam.',
      },
    },
    {
      period: '2024 – 2028',
      title: {
        'zh-CN': '华南师范大学 · 商学院 · 金融科技（本科在读）',
        en: 'South China Normal University · B.Econ. in Financial Technology',
      },
      detail: {
        'zh-CN':
          '全日制本科在读，英语六级（CET-6 572 分）。将金融计量、投资组合风险管理与现代软件工程、AI Agent 架构深度结合。',
        en: 'Full-time undergraduate (CET-6 score: 572), combining financial econometrics and portfolio risk theory with systems software and AI agent engineering.',
      },
    },
    {
      period: '2024',
      title: {
        'zh-CN': '全国高校商业精英挑战赛跨境电商赛道 · 晋级省赛',
        en: 'National University Business Elite Challenge · Provincial Finalist',
      },
      detail: {
        'zh-CN': '经知识赛与校赛选拔晋级省赛，完成数据驱动选品方案设计与平台实操验证。',
        en: 'Advanced through campus rounds to the Provincial Finals with data-driven product selection and live platform operations.',
      },
    },
  ],
  principles: [
    {
      title: { 'zh-CN': '01 / 先做减法（Remove Before Adding）', en: '01 / Remove Before Adding' },
      body: {
        'zh-CN':
          '不加无语义的颜色，不套多余的卡片边框，不塞无助于交互理解的动效。让工具回归冷静、耐看的专业生产力界面。',
        en: 'No semantic-free colors, unnecessary nested cards, or decorative motion. Interfaces should feel like calm, durable production instruments.',
      },
    },
    {
      title: {
        'zh-CN': '02 / 确定性边界（Deterministic Core）',
        en: '02 / Deterministic Boundaries',
      },
      body: {
        'zh-CN':
          '统计回归、账户金额、文件权限与版本引用必须由确定性代码和数据库事务守住底线；没有证据支撑的字段宁可留空，绝不伪造。',
        en: 'Statistical outputs, permissions, citations, and cost figures belong in deterministic code and transactions—unsupported claims stay blank, never fabricated.',
      },
    },
    {
      title: {
        'zh-CN': '03 / 零上下文检验（Blind Verification）',
        en: '03 / Blind Verification',
      },
      body: {
        'zh-CN':
          '写代码的上下文无法客观检验产品体验。用零源码盲测、沙盒破坏回放与真实浏览器截图，替代自欺欺人的“自测通过”。',
        en: 'An agent holding the source code cannot fairly judge UX or edge cases. Isolate blind test subjects, snapshot state, and verify with real renders.',
      },
    },
  ],
};
