export const person = {
  name: 'Ethan',
  fullName: '尹启钧',
  brandMark: 'Ethan · 尹启钧',
  handle: '@ynqjn25283',
  githubHandle: 'hennysky',
  role: '7 年产品经理 · AI 落地与经营系统',
  location: '郑州 · 接受远程',
  email: 'yinqijun@aliyun.com',
  twitter: 'https://x.com/ynqjn25283',
  github: 'https://github.com/hennysky',
  mopet: 'https://yinqijun.com/mopet/',
  shelf: 'https://yinqijun.com/shelf/',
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
  'AI 带来技术平权，我做认知平权。',
  '我是尹启钧，从土木转行做产品。过去一年，我用 AI 协作上线了 31 个模块的经营系统。',
];

/** Shipped projects & work — set as wordmarks in different faces, like a press strip. */
export const press = [
  {name: 'MoPet 捏捏宠', font: 'font-display font-bold tracking-[-0.02em]', action: 'mopet' as const, hint: '↗ 试玩'},
  {name: '经营系统架构', font: 'font-display font-semibold', action: 'arch' as const, hint: '◉ 看拆解'},
  {name: 'DSHNOTCH', font: 'font-wide tracking-[0.08em]', action: 'dshnotch' as const, hint: '▤ 看真图'},
  {name: 'AI 工具集', font: 'font-display font-bold tracking-[-0.02em]', action: 'skills' as const, hint: '▤ 看清单'},
  {name: '智慧审计', font: 'font-display font-semibold', action: 'audit' as const, hint: '▤ 看实图'},
  {name: '全职 / 合作', font: 'font-mono tracking-[0.02em]', action: 'collab' as const, hint: '↓ 去沟通'},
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
    label: '老数据库瘦身腾出空间',
    beforeLabel: '原来 68.5 GB（硬盘红线 94%）',
    afterLabel: '现在 19.6 GB（降回 69%）',
    beforePct: 94,
    afterPct: 29,
    countTarget: 48.92,
    decimals: 2,
    prefix: '-',
    suffix: ' GB',
    accent: true,
    tag: '硬盘瘦身',
    note: '不买新服务器，换掉笨重的老存法，把 756 万行历史记录压到 328.4 MB。',
  },
  {
    id: 'etl-speed',
    label: '每天同步数据省下时间',
    beforeLabel: '每天重跑 6 轮 · 241 分钟',
    afterLabel: '改为增量更新 · 16 分钟',
    beforePct: 100,
    afterPct: 6.6,
    countTarget: 93.4,
    decimals: 1,
    prefix: '-',
    suffix: '%',
    accent: false,
    tag: '导数提速',
    note: '不用每天早上等 4 小时，业务看板查询耗时 26–109 毫秒。',
  },
  {
    id: 'finance-audit',
    label: '财务三本账对平止损',
    beforeLabel: '旧算法漏算差额',
    afterLabel: '85 家店铺全部 0 误差',
    beforePct: 100,
    afterPct: 100,
    countTarget: 97426.58,
    decimals: 2,
    prefix: '¥',
    suffix: '',
    accent: false,
    tag: '算清真账',
    note: '按真实业务日逐笔核对结算、订单与发货账目，揪出旧系统少算的钱。',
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
    title: '海一云商 / 海纳艺术 · 经营分析中台',
    desc: '从零搭起抖音数据系统（34 个业务接口上线），之后独自推进为海纳艺术 31 个模块的跨境经营系统，解决老库快爆、报表卡顿和财务对账差额问题。下图为早期抖音运营看板实录。',
    images: [{src: '/shots/抖音运营.jpg', caption: '早期抖音运营分析看板 · 真实业务界面'}],
    stats: [
      {label: '上线模块', value: '31 个'},
      {label: '统一口径', value: '523 项'},
      {label: '持续迭代', value: '4,800+ 次'},
    ],
    highlights: [
      '31 个业务页面共用同一套 523 项数字口径，老板、财务和 AI 看到的数完全一致',
      '每次改线上先备份再发精确版本，一旦有异常 1 分钟就能退回上一版',
    ],
    note: '真实业务系统 · 正在线上运行',
  },
  dshnotch: {
    title: 'DSHNotch · 电脑桌面小助手',
    desc: '29 天连发 23 个版本，同时做了苹果电脑和 Windows 两套原生桌面工具。专门帮高频用 AI 的人解决痛点：屏幕顶部直接看余额、查每天花销日历、任务跑完自动弹窗提醒。',
    images: [
      {src: '/shots/dshnotch-menubar.png', caption: '苹果电脑刘海区实时看余额与消耗'},
      {src: '/shots/dshnotch-calendar.png', caption: '按天查看用量日历与花销明细'},
      {src: '/shots/notch-settings.png', caption: '偏好设置与任务完成弹窗提醒开关'},
    ],
    stats: [
      {label: '迭代节奏', value: '29 天 / 23 版'},
      {label: '支持系统', value: 'macOS + Win'},
      {label: '是否开源', value: '免费开源'},
    ],
    highlights: [
      '直接贴合苹果刘海与 Windows 状态栏，轻巧不占内存',
      '后台任务跑完或需要你拍板时自动发系统提醒，不用一直盯着屏幕等',
    ],
    note: '双端开源小工具',
    link: 'https://github.com/hennysky/dsh-notch',
    linkLabel: '去 GitHub 下载源码',
  },
  skills: {
    title: '15+ 个自己攒的 AI 效率小工具',
    desc: '把工作里每天重复干两遍、或者容易让 AI 犯错的活儿，整理成了一套现成指令包，放在 GitHub 上公开，自己每天都在用：',
    images: [{src: '/shots/notch-settings.png', caption: '配套桌面工具与常用自动化配置'}],
    stats: [
      {label: '已整理数量', value: '15+ 个'},
      {label: '覆盖场景', value: '选品 / 采数 / 日报'},
      {label: '是否开源', value: '免费开源'},
    ],
    highlights: [
      '每日选品助手：自动拉新品并强制 AI 看实图核对，防止只看文字瞎猜',
      '卖家精灵自动采数：不用买昂贵接口，自动模拟人工把 5 大板块数据抓齐',
      '视频转讲义 / 汇报整理：把长课程视频和零散工作记录一键理成可读文档',
      'Mac 亮度修复小工具：解决升级新系统后屏幕亮度调不动的怪毛病',
    ],
    note: '日常高频自用 · 全部公开',
    link: 'https://github.com/hennysky/skills',
    linkLabel: '去 GitHub 看全部清单',
  },
  briefing: {
    title: '跨境热点 · 装饰画行业每日早报',
    desc: '为了不用每天早上翻几十个公众号，搭了一套自动巡检流程：每天定时扫描 14 个头部行业账号，去掉重复和水分，把“已经坐实的事”和“行业传闻”分开，自动发到飞书群里。',
    images: [],
    stats: [
      {label: '盯防信源', value: '14 个'},
      {label: '推送频率', value: '每天定时'},
      {label: '接收方式', value: '飞书 + 本地留档'},
    ],
    highlights: [
      '每天早上打开飞书直接看重点，省掉翻找几十个账号的时间',
      '严格把“确定事实”和“小道消息”分开写，只留能直接执行的动作',
      '自动按日期留底归档，随时回查某个月的行业动态和竞品变化',
    ],
    note: '每天自动运行 · 个人情报流',
  },
  social: {
    title: '汇浪网络 · 150 万级语音社交产品实录',
    desc: '负责《浣熊派对》《嘀哩语音》核心体验、营收玩法迭代和统一运营后台，同期交付了河南省邮政业教育平台。',
    images: [{src: '/shots/嘀哩语聊.jpg', caption: '《嘀哩语音》线上版本与语聊房界面实录'}],
    stats: [
      {label: '用户规模', value: '150 万级'},
      {label: '负责时间', value: '2024 — 2025'},
    ],
    note: '真实上线产品实录',
  },
  audit: {
    title: '中兴造价 · 8.8 亿智慧郑州审计项目',
    desc: '负责智慧城市信息化审计核查系统落地，参与总造价 8.8 亿元项目核查，提交的 43 份审计底稿被采纳 35 份，累计帮甲方审减近 1,000 万元。',
    images: [{src: '/shots/审计项目.jpg', caption: '智慧郑州信息化审计核查系统现场实录'}],
    stats: [
      {label: '项目总造价', value: '8.8 亿元'},
      {label: '底稿采纳', value: '35 / 43 份'},
      {label: '累计审减', value: '近 1,000 万'},
    ],
    note: '政务审计落地实录',
  },
};

export const experiences = [
  {
    year: '2026.01 — 今',
    pivot: '第 3 次跨界 · 用 AI 做经营系统',
    company: '海一云商 / 海纳艺术 · AI 产品经理',
    desc: '从抖音数据系统（34 接口上线）做到海纳 31 模块跨境经营系统，理顺了老库瘦身、财务对账和 AI 查数。',
  },
  {
    year: '2024 — 2025',
    pivot: '150 万级 C 端产品与交付',
    company: '汇浪网络 · 软件项目经理',
    desc: '负责 150 万级用户语音社交《浣熊派对》《嘀哩语音》与统一后台，同期交付河南省邮政业教育平台。',
    modal: 'social' as ProjectModalKey,
    modalLabel: '看产品实图',
  },
  {
    year: '2023 — 2024',
    pivot: '第 2 次跨界 · 政务审计核查',
    company: '中兴造价 · 信息化审计产品经理',
    desc: '负责总造价 8.8 亿智慧郑州项目核查，43 份底稿采纳 35 份，累计审减近 1,000 万元。',
    modal: 'audit' as ProjectModalKey,
    modalLabel: '看审计系统实图',
  },
  {
    year: '2019 — 2023',
    pivot: '第 1 次跨界 · 土木转行互联网',
    company: '塔姆网络 · 汪特文化 · 羲和网络',
    desc: '从土木工程转行起步，完整做过语音社交、风控管理、漫展票务后台，以及 26 万人参与的功能小游戏。',
  },
];

export const workRules = [
  {
    num: '底线 01',
    short: '先查清楚再动手',
    title: '动系统前先只读排查，绝不让 AI 瞎猜',
    body: '开工前先把事情分成「已经查实的 / 确定要改的 / 还要问清楚的」三栏；改完后另找一个独立的 AI 从头挑刺，绝不让干活的那个自己给自己打满分。',
    incident: '真实习惯：只要涉及线上数据或财务口径，必须先只读查清现状再出改动清单，禁止边猜边改。',
  },
  {
    num: '底线 02',
    short: '宁可报错，绝不编假数',
    title: '数据没拉到就老实留空，绝不拿假数凑数',
    body: '我当面叫停过 AI 自动填假数据假装“跑通了”的做法。每张报表都拿真实业务日逐笔核对，界面拿手机拍真实屏幕看效果。',
    incident: '真实收获：正是靠逐笔核对原始凭证，才揪出老系统少算的 ¥97,426.58 财务差额。',
  },
  {
    num: '底线 03',
    short: '留好退路再上线',
    title: '吃过覆盖 54 个线上文件的亏，现在 1 分钟能回退',
    body: '去年 11 月误同步把线上两个页面盖没了。打那以后立下死规矩：改之前必先整包备份，只推核对好的精确版本，不对劲 1 分钟切回上一版。',
    incident: '真实兜底：现在连我这个个人主页的发布脚本，也是先在服务器留存最近 5 份整包备份再更新。',
  },
];

export const collabTiers = [
  {
    id: 'fde',
    kicker: '01 · 全职远程（优先）',
    tag: '优先考虑',
    title: 'AI 产品经理 / 业务落地负责人',
    desc: '直接扎进业务现场，带着 AI 工具从理需求、对账目一路推进到线上验收，一个人顶起原本需要小团队磨合的完整交付。',
    bullets: ['接受全职远程 / 居家办公', '能直接和老板、业务、财务对真账', '自带上线前自检与 1 分钟回退习惯'],
    featured: true,
    emailPrompt: '想聊全职远程 AI 产品经理 / 业务落地岗位',
  },
  {
    id: 'opc',
    kicker: '02 · 按项目整包',
    tag: '项目交付',
    title: '经营系统与效率工具交付',
    desc: '适合不想养整支研发团队的公司：把折磨人的报表、数据汇总、内部看板或桌面小工具一次性跑通交给你。',
    bullets: ['经营看板 / 数据整理 / 自动采数', '量身定制 AI 自动化工具流', '按阶段交付，可长期交接维护'],
    featured: false,
    emailPrompt: '想聊经营系统 / 效率工具整包合作',
  },
  {
    id: 'advisory',
    kicker: '03 · 轻量切入',
    tag: '专项诊断',
    title: '数据口径与 AI 落地诊断',
    desc: '专治「几张报表数字打架」「AI 写出来的东西看着像、一用就错」的卡点，先查清现状再给可执行清单。',
    bullets: ['帮团队把财务与经营数字口径统一起来', '教非技术团队跑通顺手、不翻车的 AI 工作法', '不讲空话，只给能落地的改动清单'],
    featured: false,
    emailPrompt: '想预约一次数据口径 / AI 落地诊断',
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
    name: '谁来用（人机入口）',
    shortTag: '看板 · 群日报 · AI 查数',
    arrow: '身份验证与入口分流',
    nodes: [
      {title: '网页经营看板', desc: '31 个日常经营、财务与库存页面'},
      {title: '群机器人日报', desc: '每天自动把营收和异常推到工作群'},
      {title: 'AI 问答查数', desc: '直接向 AI 提问查经营数据，只读不改'},
    ],
    decision: '设计初衷：让老板看网页、财务导报表、AI 回答问题，全部读同一套数据，彻底杜绝“人看的是一个数，AI 报的是另一个数”。',
  },
  {
    id: 'L2',
    code: '第 2 层',
    name: '谁能看什么（权限防线）',
    shortTag: '多团队隔离 · 按岗分权',
    arrow: '权限过滤后再查数',
    nodes: [
      {title: '多团队数据隔离', desc: '不同店铺、不同团队互不串数据'},
      {title: '按岗位自动分权', desc: '老板看全盘、主管看部门、运营看自己店铺'},
    ],
    decision: '设计初衷：权限直接卡在取数源头，而不是只把网页上的数字藏起来——这样就算通过 AI 查数，也不会越权看到别人的数据。',
  },
  {
    id: 'L3',
    code: '第 3 层',
    name: '业务怎么接（平滑切换）',
    shortTag: '零停机换引擎',
    arrow: '把请求转给新数据引擎',
    nodes: [
      {title: '统一指标口径', desc: '523 项常用经营与财务指标写死同一算法'},
      {title: '无缝切换开关', desc: '31 个老页面不用重写，随时可切回老库'},
      {title: '每日增量更新', desc: '只同步当天新变化，耗时从 4 小时缩到 16 分钟'},
    ],
    decision: '设计初衷：业务每天都在跑，不能停机大改。中间加了一层“转接开关”，31 个页面逐个无感切换，万一有出入秒切回老库。',
  },
  {
    id: 'L4',
    code: '第 4 层',
    name: '算账与预警（业务大脑）',
    shortTag: '补货 · 对账 · 广告诊断',
    arrow: '高速读数 + 精准写账',
    nodes: [
      {title: '断货补货预警', desc: '结合销量节奏和在途货量，提前提醒补货'},
      {title: '财务三账对平', desc: '每天自动核对订单、广告和结算三本账'},
      {title: '广告投放诊断', desc: '结合真实成交表现，给出调价和优化建议'},
    ],
    decision: '设计初衷：每个汇总数字都能一路点开反查到最原始的订单凭证——就是靠这套逐笔核对，直接揪出了 ¥97,426.58 的真实漏算差额。',
  },
  {
    id: 'L5',
    code: '第 5 层',
    name: '数据怎么存（省钱底座）',
    shortTag: '压缩存 · 秒级查',
    arrow: '',
    nodes: [
      {title: '原始底稿区', desc: '各平台拉回来的原汁原味数据，留着当凭证'},
      {title: '压缩明细区', desc: '756 万行明细压成 328.4 MB，省下 48.92 GB'},
      {title: '秒查汇总区', desc: '常用报表提前整理好，查询只需 26–109 毫秒'},
    ],
    decision: '设计初衷：不花冤枉钱买昂贵的云数仓，就在现有单台服务器上换了更轻巧的存法和查询引擎，零新增硬件成本实现秒开报表。',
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
    label: '老板打开经营看板',
    focusLayer: 'L5',
    activeLayers: ['L1', 'L2', 'L3', 'L5'],
    legacyLatency: '等 3～6 秒，人多就转圈卡死',
    lakehouseLatency: '26–109 毫秒',
    plainFlow: '打开网页 → 确认老板权限 → 走统一口径开关 → 直接读取提前压好的汇总表，刷一下就出数。',
    resultNote: '756 万行历史明细压成 328.4 MB 后，不用反复翻旧数据库，单台服务器轻松扛住全公司查数。',
  },
  {
    id: 'reconcile',
    label: '财务核对三本账',
    focusLayer: 'L4',
    activeLayers: ['L1', 'L3', 'L4', 'L5'],
    legacyLatency: '人工导表拉公式，对账半天还漏数',
    lakehouseLatency: '85 家店铺自动核平，0 误差',
    plainFlow: '系统每天自动拉齐订单、结算、发货三份底稿 → 按真实业务日逐笔比对 → 发现差额 1 分钱就标红预警。',
    resultNote: '30 / 30 / 25 家店铺全部对平，直接揪出旧算法漏算的 ¥97,426.58，每一笔都能反查原单。',
  },
  {
    id: 'mcp-agent',
    label: '让 AI 助手直接查数',
    focusLayer: 'L1',
    activeLayers: ['L1', 'L2', 'L3', 'L4', 'L5'],
    legacyLatency: 'AI 自己瞎算、胡编数字，根本不敢用',
    lakehouseLatency: '和财务同一套真数，越权自动拦住',
    plainFlow: '在对话框问「最近两周哪些款快断货」→ 先校验提问人权限 → 只读调用统一算法 → 直接返回带明细的准数。',
    resultNote: '把 AI 锁在只读层，它和老板、财务用同一套 523 项口径，既不会乱改数据，也不会编造数字。',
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
