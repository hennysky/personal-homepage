export const person = {
  name: 'Ethan',
  fullName: '尹启钧',
  brandMark: 'Ethan · 尹启钧',
  handle: '@ynqjn25283',
  githubHandle: 'hennysky',
  role: '7 年产品经理 · 经营系统与 AI 应用',
  location: '郑州 · 接受远程',
  email: 'yinqijun@aliyun.com',
  twitter: 'https://x.com/ynqjn25283',
  github: 'https://github.com/hennysky',
  mopet: 'https://yinqijun.com/mopet/',
  shelf: 'https://yinqijun.com/shelf/',
  inventoryVideo: '/ethan-blue-20s.mp4',
  careerVideo: '/ethan-career-48s.mp4',
  resume: '/yinqijun-resume.pdf',
  resumeFilename: '尹启钧-AI产品经理与FDE-简历.pdf',
  wechatQr: '/wechat-qr.jpg',
  icp: '豫ICP备2026020086号-1',
};

export const navLinks = [
  {label: '代表作', href: '#work', sectionId: 'work'},
  {label: '小项目', href: '#projects', sectionId: 'projects'},
  {label: '履历', href: '#track', sectionId: 'track'},
  {label: '合作', href: '#collab', sectionId: 'collab'},
  {label: '捏捏宠', href: person.mopet, external: true},
  {label: '书架', href: person.shelf, external: true},
];

export const bio = [
  '我是尹启钧，从土木转行做产品。',
  '我在海纳艺术做经营系统。接入 MCP 后，运营在对话框里就能查到自己店里哪些款快断货了。',
];

/** Shipped projects & work — set as wordmarks in different faces, like a press strip. */
export const press = [
  {name: 'MoPet 捏捏宠', font: 'font-display font-bold tracking-[-0.02em]', action: 'mopet' as const, hint: '↗ 试玩'},
  {name: '经营系统架构', font: 'font-display font-semibold', action: 'arch' as const, hint: '◉ 看拆解'},
  {name: 'DSHNOTCH', font: 'font-wide tracking-[0.08em]', action: 'dshnotch' as const, hint: '▤ 看截图'},
  {name: 'AI 工具集', font: 'font-display font-bold tracking-[-0.02em]', action: 'skills' as const, hint: '▤ 看清单'},
  {name: '智慧审计', font: 'font-display font-semibold', action: 'audit' as const, hint: '▤ 看项目'},
  {name: '全职 / 合作', font: 'font-mono tracking-[0.02em]', action: 'collab' as const, hint: '↓ 聊合作'},
  {name: '个人书架', font: 'font-display font-medium italic', action: 'shelf' as const, hint: '↗ 逛书柜'},
];

export interface CampaignMetric {
  id: string;
  label: string;
  beforeLabel: string;
  afterLabel: string;
  beforePct: number;
  afterPct: number;
  countTarget: number;
  decimals: number;
  prefix: string;
  suffix: string;
  accent: boolean;
  tag: string;
  note: string;
}

export const campaignMetrics: CampaignMetric[] = [
  {
    id: 'mysql-slim',
    label: 'MySQL 表占用空间',
    beforeLabel: '68.5 GB',
    afterLabel: '19.6 GB',
    beforePct: 100,
    afterPct: 29,
    countTarget: 48.92,
    decimals: 2,
    prefix: '-',
    suffix: ' GB',
    accent: true,
    tag: '历史归档',
    note: '我把历史明细移出 MySQL，单独压缩存放。服务器的磁盘占用率从 94% 降到 69%。',
  },
  {
    id: 'etl-speed',
    label: '每日采集耗时',
    beforeLabel: '241 分钟',
    afterLabel: '16 分钟',
    beforePct: 100,
    afterPct: 6.6,
    countTarget: 93.4,
    decimals: 1,
    prefix: '-',
    suffix: '%',
    accent: false,
    tag: '增量更新',
    note: '原来一天采集 6 轮。改成每天 2 轮，只写入有变化的记录，省下 225 分钟。',
  },
  {
    id: 'finance-audit',
    label: '修正的历史漏算金额',
    beforeLabel: '旧算法漏算差额',
    afterLabel: '订单、发货、结算三方核对',
    beforePct: 100,
    afterPct: 100,
    countTarget: 97426.58,
    decimals: 2,
    prefix: '¥',
    suffix: '',
    accent: false,
    tag: '财务对账',
    note: '财务可以从差额查回原单。我按业务日逐笔核对三份记录，找到了旧算法漏算的款项。',
  },
];

export type ProjectModalKey = 'haina' | 'dshnotch' | 'skills' | 'briefing' | 'social' | 'audit';

export interface ProjectModalImage {
  src: string;
  caption: string;
}

export interface ProjectModalData {
  title: string;
  desc: string;
  images: ProjectModalImage[];
  highlights?: string[];
  stats?: {label: string; value: string}[];
  note: string;
  link?: string;
  linkLabel?: string;
}

export const projectModals: Record<ProjectModalKey, ProjectModalData> = {
  haina: {
    title: '海纳艺术的经营看板',
    desc: '我先为抖音运营接入了 34 个业务接口。后来做跨境经营系统，运营要查库存，财务要对账，我把两边都用到的指标放在同一处计算。',
    images: [{src: '/shots/抖音运营.jpg', caption: '早期项目 · 抖音运营看板'}],
    stats: [
      {label: '上线模块', value: '31 个'},
      {label: '统一口径', value: '523 项'},
      {label: '持续迭代', value: '4,800+ 次'},
    ],
    highlights: [
      '看板和 MCP 问答共用指标定义。查询时先核对岗位，只返回有权查看的店铺数据。',
      '推广费看板按店铺标出费比和投入产出比异常。运营每天核算推广费的时间从 2 小时降到 5 分钟。',
    ],
    note: '海一云商 / 海纳艺术 · 经营系统',
  },
  dshnotch: {
    title: 'DSHNotch · 在桌面看 AI 用量',
    desc: '我想知道今天用了多少钱，又不想来回切窗口。于是把余额放到屏幕顶部，点开日历就能按天查费用。',
    images: [
      {src: '/shots/dshnotch-menubar.png', caption: 'Mac 刘海区的余额和用量'},
      {src: '/shots/dshnotch-calendar.png', caption: '在日历中查每天的用量和费用'},
      {src: '/shots/notch-settings.png', caption: '偏好设置与任务完成弹窗提醒开关'},
    ],
    stats: [
      {label: '发布记录', value: '29 天 / 23 版'},
      {label: '支持系统', value: 'macOS + Win'},
      {label: '授权方式', value: '免费开源'},
    ],
    highlights: [
      '在 Mac 上从刘海区展开，在 Windows 上从状态栏打开。',
      '任务完成或需要确认时，系统会发通知。可以在偏好设置里关闭提醒。',
    ],
    note: 'macOS 与 Windows · 开源工具',
    link: 'https://github.com/hennysky/dsh-notch',
    linkLabel: '在 GitHub 查看源码',
  },
  skills: {
    title: '我的 AI 工具集',
    desc: '做选品时，光看商品标题容易选错。我把核对图片写进每日选品流程，后来又把采集数据、写日报的步骤做成工具，放到了 GitHub。',
    images: [],
    stats: [
      {label: '已整理数量', value: '15+ 个'},
      {label: '覆盖场景', value: '选品 / 采数 / 日报'},
      {label: '授权方式', value: '免费开源'},
    ],
    highlights: [
      '选品助手每天收集新品，对照实物图核对商品信息。',
      '采集工具按浏览器里的操作顺序，汇总卖家精灵 5 个板块的数据。',
      '课程视频可以转成讲义，零散的工作记录可以整理成周报。',
      '我还写了一个 Mac 小工具，修复系统升级后屏幕亮度无法调节的问题。',
    ],
    note: '开源项目 · 日常工具',
    link: 'https://github.com/hennysky/skills',
    linkLabel: '在 GitHub 看全部工具',
  },
  briefing: {
    title: '装饰画行业早报',
    desc: '同一条行业消息常常有好几个账号转载。我把每天要看的 14 个账号放到一起，每天只需读一份去重后的早报。',
    images: [],
    stats: [
      {label: '关注账号', value: '14 个'},
      {label: '推送频率', value: '每天定时'},
      {label: '接收方式', value: '飞书 + 本地留档'},
    ],
    highlights: [
      '每天定时把摘要发到飞书群，列出需要跟进的事项。',
      '消息还没有确认时，单独列在待核实部分。',
      '本地按日期存档，方便回看某个月的行业动态和竞品变化。',
    ],
    note: '跨境电商 · 行业跟踪',
  },
  social: {
    title: '浣熊派对与嘀哩语音',
    desc: '新用户进语聊房，第一句话往往最难开口。我和团队做了「AI 帮答」，也调整了麦位互动和主播匹配规则。两款产品共用一个运营后台。',
    images: [{src: '/shots/嘀哩语聊.jpg', caption: '《嘀哩语音》的语聊房界面'}],
    stats: [
      {label: '用户规模', value: '150 万级'},
      {label: '嘀哩语音 7 日留存率', value: '8% → 15%'},
      {label: '改版后营收环比', value: '+35%'},
    ],
    note: '汇浪网络 · 语音社交',
  },
  audit: {
    title: '智慧郑州二期信息化审计',
    desc: '我参与核查城管、消防等系统，逐项比对功能清单和线上运行记录。遇到差异，就用 SQL 查数据、回看日志。核查中共发现 30 多处功能缺失或不合规项。',
    images: [{src: '/shots/审计项目.jpg', caption: '智慧郑州项目核查现场'}],
    stats: [
      {label: '项目总造价', value: '8.8 亿元'},
      {label: '底稿采纳', value: '35 / 43 份'},
      {label: '累计审减', value: '近 1,000 万'},
    ],
    note: '中兴造价 · 政务审计',
  },
};

export const experiences = [
  {
    year: '2026.01 — 今',
    pivot: '经营看板与自助查数',
    company: '海一云商 / 海纳艺术 · AI 产品经理',
    desc: '我把推广费占比和投入产出比放到同一张看板上，按店铺提示异常。运营每天核算推广费从 2 小时缩短到 5 分钟。',
  },
  {
    year: '2024 — 2025',
    pivot: '语聊房与运营后台',
    company: '汇浪网络 · 软件项目经理',
    desc: '我和团队调整了语聊房的麦位互动和主播匹配规则。《嘀哩语音》改版后，7 日留存率从 8% 升至 15%。同期交付了河南省邮政业教育平台。',
    modal: 'social' as ProjectModalKey,
    modalLabel: '看语聊房界面',
  },
  {
    year: '2023 — 2024',
    pivot: '智慧郑州二期审计',
    company: '中兴造价 · 信息化审计产品经理',
    desc: '我把不同系统的核查项整理成一张表，用数据库记录和日志核实功能。提交的 43 份审计底稿中，35 份获采纳。',
    modal: 'audit' as ProjectModalKey,
    modalLabel: '看核查记录',
  },
  {
    year: '2019 — 2023',
    pivot: '从游戏策划到产品经理',
    company: '塔姆网络 · 汪特文化 · 羲和网络',
    desc: '我为《争做好网民》设计玩法和数值，超过 26 万人参与。还做过漫展票务、语音社交和风控系统。',
  },
];

export const workRules = [
  {
    stage: '01 · 指标设计',
    title: '让报表和 AI 共用一套算法',
    body: '同一笔收入，如果每张表各算一次，改口径时就容易漏掉一处。我把计算放在数据层，报表、看板和 AI 问答都从这里取数。',
    metric: '523 项',
    caption: '统一了计算口径的经营和财务指标',
  },
  {
    stage: '02 · 财务核对',
    title: '从汇总差额查到原始订单',
    body: '我把订单、发货和结算记录按业务日对齐，逐笔比对。财务从汇总表点开差额，就能查到对应的原始凭证。',
    metric: '¥97,426.58',
    caption: '核对后修正的历史漏算金额',
  },
  {
    stage: '03 · 版本发布',
    title: '按清单发布改动，保留上一版',
    body: '一次误同步覆盖了 54 个文件，影响了两个页面。后来我把备份放进发布脚本，每次先保存线上版本，再按核对过的清单上传文件。',
    metric: '1 分钟',
    caption: '出现异常时切回上一版所需的时间',
  },
];

export const collabTiers = [
  {
    id: 'fde',
    kicker: '01 · 优先考虑',
    tag: '全职远程',
    title: 'AI 产品经理 / 数据产品经理',
    desc: '我会跟着运营或财务做一遍日常工作，弄清楚哪一步最费时间。上线后，再用同一项任务验收，看花了多久、结果能否对上原单。',
    bullets: ['和运营、财务确定指标定义和查看权限', '设计原型，跟进开发和上线验收', '根据使用反馈调整报表和查数流程'],
    featured: true,
    emailPrompt: '可以发我岗位职责、团队情况和希望我先解决的问题。',
  },
  {
    id: 'opc',
    kicker: '02 · 按项目合作',
    tag: '项目交付',
    title: '经营看板与内部工具',
    desc: '从一张手工报表开始，先确认数据来源和计算规则。我做出第一版后，和使用者拿同一天的记录核对，再逐步接入其他报表。',
    bullets: ['自动采集数据，按店铺生成看板', '按阶段验收，交接使用和维护方法'],
    featured: false,
    emailPrompt: '可以发一份脱敏样表，告诉我谁在用、多久做一次，以及期望的交付时间。',
  },
  {
    id: 'advisory',
    kicker: '03 · 专项咨询',
    tag: '专项诊断',
    title: '报表与 AI 查询结果核对',
    desc: '两张报表的数对不上，或者 AI 的回答和看板不同，可以选一笔有分歧的记录，沿着取数、筛选和计算过程找出差异。',
    bullets: ['列出差异来源和修改建议', '和团队一起验证修改后的结果'],
    featured: false,
    emailPrompt: '请说明两边的结果差在哪里，附一个去掉敏感信息的例子就好。',
  },
];

export interface LakehouseLayer {
  id: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  code: string;
  name: string;
  shortTag: string;
  arrow: string;
  nodes: {title: string; desc: string}[];
  decision: string;
}

export const lakehouseLayers: LakehouseLayer[] = [
  {
    id: 'L1',
    code: '第 1 层',
    name: '使用入口',
    shortTag: '看板 · 群日报 · AI 查数',
    arrow: '身份验证与入口分流',
    nodes: [
      {title: '网页经营看板', desc: '31 个日常经营、财务与库存页面'},
      {title: '群机器人日报', desc: '每天自动把营收和异常推到工作群'},
      {title: 'AI 问答查数', desc: '直接向 AI 提问查经营数据，只读不改'},
    ],
    decision: '运营在看板上查库存，负责人在群里看日报。两个入口和 AI 问答都从同一套数据取数。',
  },
  {
    id: 'L2',
    code: '第 2 层',
    name: '访问权限',
    shortTag: '多团队隔离 · 按岗分权',
    arrow: '权限过滤后再查数',
    nodes: [
      {title: '店铺范围', desc: '按账号所属团队筛选店铺'},
      {title: '岗位权限', desc: '负责人看全公司，主管看部门，运营看自己的店铺'},
    ],
    decision: '我把店铺权限检查放在查询之前。运营从对话框提问时，系统也只读取本人负责的店铺。',
  },
  {
    id: 'L3',
    code: '第 3 层',
    name: '指标与查询',
    shortTag: '逐页切换数据源',
    arrow: '把请求转给新数据引擎',
    nodes: [
      {title: '统一指标口径', desc: '为 523 项指标分别定义计算规则'},
      {title: '数据源切换', desc: '保留原页面，按需切换新旧数据源'},
      {title: '每日增量更新', desc: '每天分两轮写入变动记录，共用 16 分钟'},
    ],
    decision: '为了让同事照常用报表，我给每个页面加了数据源开关。31 个页面逐个切换，发现差异就切回原库核对。',
  },
  {
    id: 'L4',
    code: '第 4 层',
    name: '计算与预警',
    shortTag: '补货 · 对账 · 广告诊断',
    arrow: '核对记录并提示差异',
    nodes: [
      {title: '补货提醒', desc: '结合销量节奏和在途货量，提前提醒补货'},
      {title: '财务三账对平', desc: '按业务日核对订单、发货和结算记录'},
      {title: '广告投放诊断', desc: '根据成交记录判断是否需要调整出价'},
    ],
    decision: '财务需要知道差额来自哪一笔。我在汇总表里保留了原单入口，逐笔核对后修正了 ¥97,426.58 的历史偏差。',
  },
  {
    id: 'L5',
    code: '第 5 层',
    name: '数据存储',
    shortTag: '明细归档与汇总',
    arrow: '',
    nodes: [
      {title: '原始底稿区', desc: '保留平台原始记录，供财务复核'},
      {title: '压缩明细区', desc: '756 万行明细压缩后占 328.4 MB'},
      {title: '报表汇总区', desc: '常用报表提前整理好，查询只需 26–109 毫秒'},
    ],
    decision: '查报表时反复扫描明细太慢。我用 Parquet 保存历史记录，提前算好常用汇总，再用 DuckDB 查询。同一台服务器释放了 48.92 GB 空间。',
  },
];

export interface LakehouseScenario {
  id: string;
  label: string;
  focusLayer: LakehouseLayer['id'];
  activeLayers: LakehouseLayer['id'][];
  legacyLatency: string;
  lakehouseLatency: string;
  plainFlow: string;
  resultNote: string;
}

export const lakehouseScenarios: LakehouseScenario[] = [
  {
    id: 'hot-query',
    label: '负责人查看经营看板',
    focusLayer: 'L5',
    activeLayers: ['L1', 'L2', 'L3', 'L5'],
    legacyLatency: '查询耗时 3–6 秒',
    lakehouseLatency: '26–109 毫秒',
    plainFlow: '先核对查看范围，再按指标定义读取汇总表。',
    resultNote: '常用报表直接读取汇总结果，查询耗时从 3–6 秒降至 26–109 毫秒。',
  },
  {
    id: 'reconcile',
    label: '财务核对三本账',
    focusLayer: 'L4',
    activeLayers: ['L1', 'L3', 'L4', 'L5'],
    legacyLatency: '手工导出记录并逐笔核对',
    lakehouseLatency: '按业务日自动核对三份记录',
    plainFlow: '系统按业务日比对订单、结算和发货记录，标出相差 1 分钱及以上的订单。',
    resultNote: '按业务日逐笔核对后，修正了 ¥97,426.58 的历史偏差。',
  },
  {
    id: 'mcp-agent',
    label: '让 AI 助手直接查数',
    focusLayer: 'L1',
    activeLayers: ['L1', 'L2', 'L3', 'L4', 'L5'],
    legacyLatency: '手工查表计算',
    lakehouseLatency: '按店铺权限返回查询结果',
    plainFlow: '运营问哪些款式可能断货，系统核对权限后，按库存和日均销量估算可售天数。',
    resultNote: 'MCP 只读查询已授权的店铺。问答和财务报表共用 523 项指标的计算规则。',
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
