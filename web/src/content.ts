export const person = {
  name: 'Ethan',
  fullName: '尹启钧',
  handle: '@ynqjn25283',
  email: 'yinqijun@aliyun.com',
  twitter: 'https://x.com/ynqjn25283',
  github: 'https://github.com/hennysky',
  mopet: 'https://yinqijun.com/mopet/',
  shelf: 'https://yinqijun.com/shelf/',
  resume: '/yinqijun-resume.pdf',
  resumeFilename: '尹启钧-AI产品经理与FDE-简历.pdf',
  wechatQr: '/wechat-qr.jpg',
  icp: '豫ICP备2026020086号-1',
};

export const navLinks = [
  {label: '代表作', href: '#work'},
  {label: '造物', href: '#projects'},
  {label: '履历', href: '#track'},
  {label: '合作', href: '#collab'},
  {label: '捏捏宠 ↗', href: person.mopet, external: true},
  {label: '书架 ↗', href: person.shelf, external: true},
];

export const bio = [
  'AI 带来技术平权，我做认知平权。',
  '我是尹启钧（Ethan），7 年产品经理，土木转行。不手写代码，但过去一年用 AI 协作独自推进了跨境电商 31 模块经营中台、Parquet + DuckDB 轻量湖仓与日常运维。',
  '把复杂技术和业务拆成人人用得上的系统——没事也可以先捏捏我的脸，往下滑看真正在跑的东西：',
];

/** Shipped projects & work — set as wordmarks in different faces, like a press strip. */
export const press = [
  {name: 'MoPet 捏捏宠', font: 'font-display font-bold tracking-[-0.02em]', action: 'mopet' as const},
  {name: 'Lakehouse OS', font: 'font-serif italic', action: 'arch' as const},
  {name: 'DSHNOTCH', font: 'font-wide tracking-[0.08em]', action: 'dshnotch' as const},
  {name: 'ai-skills', font: 'font-display font-black lowercase tracking-[-0.04em]', action: 'skills' as const},
  {name: 'Smart Audit', font: 'font-serif', action: 'audit' as const},
  {name: 'OPC/FDE', font: 'font-mono tracking-[0.04em]', action: 'collab' as const},
  {name: 'yinqijun.com/shelf', font: 'font-display font-medium italic', action: 'shelf' as const},
];

export const campaignMetrics = [
  {
    label: 'MySQL 老库瘦身释放',
    beforeAfter: '68.5 GB → 19.6 GB',
    value: '-48.92 GB',
    accent: true,
    note: '停掉旧事实表双写并切入 Parquet + DuckDB 轻量湖仓，磁盘告警从 94% 回落至 69%。',
  },
  {
    label: '每日全量采集耗时',
    beforeAfter: '241 分钟 → 16 分钟',
    value: '-93.4%',
    accent: false,
    note: '将 6 轮重复重跑重构为 2 轮增量直写调度，热查响应稳定在 26–109 ms。',
  },
  {
    label: '财务三维度对账止损',
    beforeAfter: '30 / 30 / 25 店 0 误差',
    value: '¥97,426.58',
    accent: false,
    note: '按真实业务日逐位核对结算、订单与发货分子分母，揪出旧减法逻辑漏算差额。',
  },
];

export type ProjectModalKey = 'haina' | 'dshnotch' | 'skills' | 'briefing' | 'social' | 'audit';

export interface ProjectModalData {
  title: string;
  desc: string;
  images: string[];
  highlights?: string[];
  note: string;
  link?: string;
  linkLabel?: string;
}

export const projectModals: Record<ProjectModalKey, ProjectModalData> = {
  haina: {
    title: '海一云商 / 海纳艺术 · 生产级经营分析系统',
    desc: '从 0 搭起抖音数据系统（34 接口投产），进一步独立演进为海纳艺术 31 模块跨境经营中台、Parquet + DuckDB 轻量湖仓与财务三维度对账。下图为早期抖音运营分析看板实录。',
    images: ['/shots/抖音运营.jpg'],
    highlights: ['31 个业务模块 · 523 条统一指标口径', '4,800+ 次生产提交 · 1 分钟原子回滚机制'],
    note: '真实业务系统截图 · 2026 生产在跑',
  },
  dshnotch: {
    title: 'DSHNotch · 跨平台开源桌面工具',
    desc: '29 天连续迭代 23 个 Release，同时维护 macOS（20 个 Swift 文件）与 Windows（40 个 C# 文件）双端原生应用，为重度 AI 用户解决刘海看余额、Token 用量日历、任务通知与防休眠痛点。',
    images: ['/shots/dshnotch-menubar.png', '/shots/dshnotch-calendar.png'],
    highlights: ['MIT 协议完全开源', 'macOS 14+ 刘海原生集成 & 托盘伴侣'],
    note: 'macOS + Windows 双端开源',
    link: 'https://github.com/hennysky/dsh-notch',
    linkLabel: '打开 GitHub 仓库 ↗',
  },
  skills: {
    title: '15+ 自建 AI Skills 个人工具链',
    desc: '把工作中反复踩坑或每天干两遍的动作沉淀成可复用 Skill，目前已整理开源并持续日常运行：',
    images: ['/shots/notch-settings.png'],
    highlights: [
      'hennysky-haina-selection-daily：自动拉新品并强制视觉看图纠偏纯文本幻觉',
      'sellersprite-rpa：免 API Key 混合驱动浏览器横扫卖家精灵 5 大板块',
      'tactile-shockwave-halo：WebGL 6 层光学折射与色散触觉冲击波组件',
      'hennysky-bili-lecture-digest / visual-planning / report-briefing / stretchable-face-hero',
      'macos-screen-brightness-cli：直写 AppleARMBacklight IORegistry 破局新系统亮度失效',
    ],
    note: '真实日常高频自用，MIT 开源',
    link: 'https://github.com/hennysky/skills',
    linkLabel: '查看 hennysky/skills 仓库 ↗',
  },
  briefing: {
    title: '跨境热点 · 装饰画行业每日情报流水线',
    desc: '针对跨境电商与 AI 一线信息过载搭建的自动化巡检流程：每天定时抓取 14 个头部公众号与行业动态源，去重、提炼可执行信号后自动推送飞书与本地简报。',
    images: [],
    highlights: [
      '全自动定时巡检，无需人工打开几十个公众号翻找',
      '严格区分已确认事实与行业传闻，直接输出可落地动作项',
      '同步留存历史归档索引，方便随时检索往期热点与竞品动态',
    ],
    note: '每日自动运行 · 个人自动化流水线',
  },
  social: {
    title: '汇浪网络 · 150 万级语音社交产品实录',
    desc: '负责《浣熊派对》《嘀哩语音》核心体验、商业化迭代与统一运营后台，同步交付河南省邮政业教育平台。',
    images: ['/shots/嘀哩语聊.jpg'],
    note: '2024 — 2025 真实上线产品',
  },
  audit: {
    title: '中兴造价 · 8.8 亿智慧郑州信息化审计系统',
    desc: '负责智慧城市信息化审计核查系统设计与落地，参与总造价 8.8 亿元项目核查，43 份审计底稿采纳 35 份，累计审减近 1,000 万元。',
    images: ['/shots/审计项目.jpg'],
    note: '2023 — 2024 政务审计落地实录',
  },
};

export const archiveItems = [
  {
    title: '捏捏宠 MoPet · 跨平台 3D 桌面解压伴侣',
    sub: 'macOS (M 芯片 / Intel) + Windows · 实时 WebGL2 捏脸、花朵罗盘、360° 眼球跟随与多场景陪伴',
    status: '免费下载 / 试玩 ↗',
    href: person.mopet,
    hot: true,
  },
  {
    title: 'DSHNotch 跨平台开源桌面工具',
    sub: 'macOS (Swift) + Windows (C#) · 29 天推进 23 个 Release',
    status: '看真图 / GitHub →',
    modal: 'dshnotch' as ProjectModalKey,
    hot: true,
  },
  {
    title: '15+ 自建 AI Skills 个人工具链',
    sub: '选品视觉纠偏、卖家精灵 RPA、触觉光环动效、屏幕亮度 CLI',
    status: '展开清单 →',
    modal: 'skills' as ProjectModalKey,
    hot: true,
  },
  {
    title: 'hennysky · 个人书柜',
    sub: 'yinqijun.com/shelf/ · 跨行路上长期留存的书单与笔记',
    status: '在线访问 ↗',
    href: person.shelf,
    hot: false,
  },
  {
    title: '跨境热点 · 装饰画行业日报',
    sub: '每日自动巡检 14 个跨境与 AI 情报源，提炼行业简报',
    status: '查看流水线 →',
    modal: 'briefing' as ProjectModalKey,
    hot: false,
  },
];

export const experiences = [
  {
    year: '2026.01 — 今',
    company: '海一云商 / 海纳艺术 · AI 产品经理',
    desc: '抖音数据系统（34 接口投产）→ 海纳 31 模块经营中台、轻量湖仓、关键词 MCP 与多租户 SaaS 试点。',
  },
  {
    year: '2024 — 2025',
    company: '汇浪网络 · 软件项目经理',
    desc: '负责 150 万级用户语音社交《浣熊派对》《嘀哩语音》与统一后台，同步交付河南省邮政业教育平台。',
    modal: 'social' as ProjectModalKey,
    modalLabel: '看产品实图 ↗',
  },
  {
    year: '2023 — 2024',
    company: '中兴造价 · 信息化审计产品经理',
    desc: '负责总造价 8.8 亿智慧郑州运行核查，43 份底稿采纳 35 份，累计审减近 1,000 万元。',
    modal: 'audit' as ProjectModalKey,
    modalLabel: '看审计系统实图 ↗',
  },
  {
    year: '2019 — 2023',
    company: '塔姆网络 · 汪特文化 · 羲和网络',
    desc: '从土木转行起步，完整做过语音社交多端迭代、风控管理、漫展票务 ERP 及 26 万参与功能游戏。',
  },
];

export const workRules = [
  {
    num: '01 / 先查清楚再动手',
    title: '动代码前先做只读调查，不让 AI 瞎猜',
    body: '把需求拆成「已确认事实 / 确定需求 / 待确认问题」，改完后派独立的只读代理按模块挑刺，不让同一个对话替自己的草稿辩护。',
  },
  {
    num: '02 / 宁可报错，绝不用假数',
    title: '接口挂了就老实空着，绝不退回 mock 假数据',
    body: '我明确叫停过 AI 自动用假数据冒充成功的做法。所有报表拿真实业务日逐位核对分子分母，界面拿手机拍物理屏幕验色差。',
  },
  {
    num: '03 / 留好退路再发版',
    title: '曾误覆盖过线上 54 个文件，后来只发精确版本包',
    body: '11 月误用本地镜像反向同步导致两页 404。那次之后定下规矩：线上是唯一真源、动前必备份、生产只发精确 SHA 版本包，不对劲 1 分钟回退。',
  },
];

export const collabTiers = [
  {
    kicker: '01 · PREFERRED / 全职远程',
    title: 'FDE / AI 产品经理',
    desc: '直接扎进你的业务现场，带着 AI 工具链从拆需求、对口径一路推进到线上验真，一个人顶半个小团队。',
    bullets: ['接受全职远程 / 居家办公', '能直接和老板、业务、财务对真账', '自带上线前核查与快速回退习惯'],
    featured: true,
  },
  {
    kicker: '02 · OPC / 按项目整包',
    title: '经营系统与 AI 工具交付',
    desc: '适合不想养整支研发队伍的团队：把折磨人的报表、采集、内部工具或桌面端一次性跑通。',
    bullets: ['数据看板 / 轻量湖仓 / 自动化采集', '专属 AI Skills 与 MCP 工具链', '按里程碑交付，可长期交接维护'],
    featured: false,
  },
  {
    kicker: '03 · ADVISORY / 轻量切入',
    title: '数据口径与 AI 落地诊断',
    desc: '专治「几套报表数字打架」「AI 写出来的东西看着像、一跑就错」的卡点，先做只读诊断再给方案。',
    bullets: ['梳理唯一真源与财务/经营口径', '帮非技术团队跑通顺手、不翻车的 AI 协作方式', '不卖焦虑，只给能落地的清单'],
    featured: false,
  },
];

export const lakehouseLayers = [
  {
    id: 'L1',
    code: 'LAYER 01',
    name: '人机双入口',
    arrow: 'TLS 网关 & 身份鉴权',
    nodes: [
      {title: 'Web 经营中台', desc: '31 模块经营 / 财务 / 库存看板'},
      {title: 'IM 机器人日报', desc: '自动推送每日经营与异常告警'},
      {title: 'AI Agent & MCP 入口', desc: '大模型直接只读调用统一业务宽表'},
    ],
    decision: '核心取舍：让人类看板与 AI Agent 共享同一套只读语义层，避免“人看到的报表和 AI 查出来的数字两套口径”。',
  },
  {
    id: 'L2',
    code: 'LAYER 02',
    name: '网关与权限下推',
    arrow: '统一适配接口',
    nodes: [
      {title: '边缘反代与路由隔离', desc: '多租户路径分流、静态缓存与只读防线'},
      {title: '组织 RBAC 权限下推', desc: '公司 / 部门 / 个人数据范围自动注入查询'},
    ],
    decision: '核心取舍：数据范围过滤与分组同源，全部下推到查询层而不是前端隐藏字段，防止跨部门越权与聚合口径漂移。',
  },
  {
    id: 'L3',
    code: 'LAYER 03',
    name: '业务服务与读适配',
    arrow: '向量化计算 & 决策模型',
    nodes: [
      {title: '经营 / 财务 / 选品 API', desc: '统一分子分母口径，消除多表打架'},
      {title: 'LakehouseReadAdapter', desc: '业务层无感切换直读 DuckDB 湖仓'},
      {title: '增量采集与发版调度', desc: '2 轮增量取代 6 轮重跑，精确 SHA 发版'},
    ],
    decision: '核心取舍：通过 ReadAdapter 渐进式切流，零停机把 31 个老模块从 MySQL 切向 DuckDB，随时可按开关回退。',
  },
  {
    id: 'L4',
    code: 'LAYER 04',
    name: '决策与对账引擎',
    arrow: 'DuckDB 湖仓直读 + 轻量 MySQL 事务写',
    nodes: [
      {title: '商品补货与库存模型', desc: '按周转周期与在途库存动态预警'},
      {title: '财务三维度对账引擎', desc: '逐日核对订单、广告与结算差额'},
      {title: '广告关键词 AI 诊断', desc: '结合真实转化数据输出调价建议'},
    ],
    decision: '核心取舍：所有决策指标均可在明细层逐笔反查原始凭证，实测靠三维度对账揪出 ¥97,426.58 真实少算差额。',
  },
  {
    id: 'L5',
    code: 'LAYER 05',
    name: '湖仓一体数据层',
    arrow: '',
    nodes: [
      {title: 'Bronze 原始层', desc: '多平台 API 增量落地，留存原始凭证'},
      {title: 'Silver 清洗明细层', desc: 'Parquet ZSTD 压缩，756 万行仅 328.4 MB'},
      {title: 'Gold 主题宽表层', desc: 'DuckDB 热查 26–109 ms，老库瘦身 48.92 GB'},
    ],
    decision: '核心取舍：不买昂贵云数仓，用单机 Parquet ZSTD + DuckDB 达成亚百毫秒分析查询，零新增服务器成本。',
  },
];

/**
 * Every expression is registered to the same 2:3 bust framing, padded to a
 * square, so they swap in place. A file that fails to load falls back to the base face
 * (a missing grab face falls back to g_grimace).
 */
export const faces = {
  base: {src: '/faces/base.webp', mood: '淡定摸鱼'},
  l_left: {src: '/faces/l_left.webp', mood: '盯上你了'},
  l_right: {src: '/faces/l_right.webp', mood: '盯上你了'},
  x_cross: {src: '/faces/x_cross.webp', mood: '斗鸡眼盯梢'},
  x_sleepy: {src: '/faces/x_sleepy.webp', mood: '昏昏欲睡'},
  x_tongue: {src: '/faces/x_tongue.webp', mood: '做个鬼脸'},
  x_shock: {src: '/faces/x_shock.webp', mood: '吓一跳'},
  x_whistle: {src: '/faces/x_whistle.webp', mood: '吹口哨装无辜'},
  x_smug: {src: '/faces/x_smug.webp', mood: '有点得意'},
  x_dizzy: {src: '/faces/x_dizzy.webp', mood: '眼冒金星'},
  g_grimace: {src: '/faces/g_grimace.webp', mood: '别挤了要变形了'},
  g_ouch: {src: '/faces/g_ouch.webp', mood: '哎哟！别揪头发'},
  g_squish: {src: '/faces/g_squish.webp', mood: '脸被捏扁了'},
} as const;

export type FaceKey = keyof typeof faces;

/** Faces dealt at random when a stretch is let go. */
export const releaseFaces: FaceKey[] = ['x_tongue', 'x_whistle', 'x_smug', 'x_cross'];

/**
 * Landmarks in image UV (0–1, v from the top) calibrated to Ethan's 3D IP bust.
 */
export const rig = {
  disc: {x: 0.5, y: 0.58, r: 0.41},
  nose: {x: 0.5, y: 0.49, r: 0.045},
  cheeks: [
    {x: 0.365, y: 0.515},
    {x: 0.635, y: 0.515},
  ],
  face: {x: 0.5, y: 0.495, rx: 0.195, ry: 0.22},
  hairLine: 0.25,
  /** |u − 0.5| beyond which a grab above the jaw is the ears / side hair. */
  sides: 0.20,
};
