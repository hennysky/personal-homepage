import {Suspense, lazy, useState, type PointerEvent} from 'react';
import {
  campaignMetrics,
  collabTiers,
  experiences,
  faces,
  lakehouseLayers,
  person,
  workRules,
  type CampaignMetric,
  type LakehouseLayer,
  type ProjectModalKey,
} from '../content';
import {useCountUp, useInViewOnce} from '../hooks';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  FlipIcon,
  MailIcon,
  WeChatIcon,
} from './Icons';

const LakehouseMotionFilm = lazy(() =>
  import('./LakehouseMotionFilm').then((m) => ({default: m.LakehouseMotionFilm})),
);

function formatMetricValue(val: number, m: CampaignMetric) {
  const fixed = val.toFixed(m.decimals);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${m.prefix}${withCommas}${decPart !== undefined ? `.${decPart}` : ''}${m.suffix}`;
}

function MetricColumn({metric, active, index}: {metric: CampaignMetric; active: boolean; index: number}) {
  const current = useCountUp(metric.countTarget, active, 780 + index * 120);

  return (
    <div className="flex flex-col justify-between py-6 lg:px-6 lg:py-2 lg:first:pl-0 lg:last:pr-0">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`size-2 rounded-full ${
                index === 0 ? 'bg-disc' : index === 1 ? 'bg-sun' : 'bg-ink'
              }`}
              aria-hidden
            />
            <span className="text-[13.5px] font-bold text-ink">{metric.label}</span>
          </div>
          <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-mute">
            {metric.tag}
          </span>
        </div>

        <div
          className={`mt-3 font-display text-[clamp(28px,2.8vw,38px)] leading-none font-black tracking-[-0.035em] tabular-nums ${
            metric.accent ? 'text-accent' : 'text-ink'
          }`}
        >
          {formatMetricValue(current, metric)}
        </div>
      </div>

      <div className="mt-4">
        {metric.id !== 'finance-audit' ? (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] text-mute">
              <span className="w-11 shrink-0">改之前</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full origin-left rounded-full bg-ink/25 transition-transform duration-700"
                  style={{
                    transform: `scaleX(${active ? metric.beforePct / 100 : 0})`,
                    transitionTimingFunction: 'var(--ease-out)',
                  }}
                />
              </div>
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <span className="w-11 shrink-0 font-semibold text-accent">改之后</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div
                  className={`h-full origin-left rounded-full transition-transform duration-700 delay-150 ${
                    metric.accent ? 'bg-disc' : 'bg-sun'
                  }`}
                  style={{
                    transform: `scaleX(${active ? Math.max(metric.afterPct, 6) / 100 : 0})`,
                    transitionTimingFunction: 'var(--ease-out)',
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 rounded-full border border-disc/35 bg-disc/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
            <span>{metric.afterLabel}</span>
          </div>
        )}
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-mute">{metric.note}</p>
      </div>
    </div>
  );
}

/** 2.5D Layered Parallax Poster Card for MoPet (inspired by banana3-25d-parallax / banana3-3d-poster). */
function MoPetParallaxCard() {
  const [pt, setPt] = useState({x: 0, y: 0, on: false});

  const handleMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setPt({
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: ((e.clientY - r.top) / r.height) * 2 - 1,
      on: true,
    });
  };

  return (
    <a
      href={person.mopet}
      target="_blank"
      rel="noreferrer"
      onPointerMove={handleMove}
      onPointerLeave={() => setPt({x: 0, y: 0, on: false})}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[26px] border border-line-strong bg-[#101526] p-6 text-white transition-colors hover:border-disc/60 md:p-7 lg:col-span-7"
    >
      {/* Layer 0: Deep blueprint grid shifting away */}
      <div
        className="pointer-events-none absolute -inset-6 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(116,143,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(116,143,255,0.28) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          transform: `translate3d(${pt.x * -10}px, ${pt.y * -10}px, 0)`,
          transition: pt.on ? 'transform 80ms linear' : 'transform 450ms var(--ease-out)',
        }}
      />

      {/* Layer 1: Giant spatial backdrop typography */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-4 bottom-10 select-none font-display text-[96px] leading-none font-black tracking-[-0.06em] text-white/[0.06] sm:text-[136px]"
        style={{
          transform: `translate3d(${pt.x * -5}px, ${pt.y * -5}px, 0)`,
          transition: pt.on ? 'transform 80ms linear' : 'transform 450ms var(--ease-out)',
        }}
      >
        MOPET
      </div>

      {/* Layer 2: Floating cobalt orb + Pop-out 3D IP portrait (stacked cleanly on mobile, absolute right on sm+) */}
      <div
        className="pointer-events-none relative mx-auto my-5 h-[196px] w-[196px] sm:absolute sm:right-6 sm:bottom-0 sm:mx-0 sm:my-0 sm:h-[260px] sm:w-[260px]"
        style={{
          transform: `translate3d(${pt.x * 14}px, ${pt.y * 10}px, 0)`,
          transition: pt.on ? 'transform 80ms linear' : 'transform 450ms var(--ease-out)',
        }}
      >
        <div className="absolute inset-4 rounded-full bg-disc/85 blur-[2px] ring-4 ring-sun/70 sm:inset-auto sm:right-6 sm:bottom-6 sm:size-48" />
        <img
          src={faces.x_smug.src}
          alt="捏捏宠 MoPet 形象"
          loading="lazy"
          decoding="async"
          className="relative z-10 h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]"
        />
      </div>

      {/* Layer 3: Foreground copy & parallax pills */}
      <div className="relative z-20 order-first flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.06em] text-sun backdrop-blur-xs">
          <span className="live-dot size-1.5 rounded-full bg-sun text-sun" aria-hidden />
          <span>桌面端 · macOS / Win</span>
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11.5px] font-semibold text-white/85 group-hover:text-sun">
          <span>免费下载 / 试玩</span>
          <ArrowUpRightIcon className="size-3.5" />
        </span>
      </div>

      <div
        className="relative z-20 sm:mt-14 sm:max-w-[330px]"
        style={{
          transform: `translate3d(${pt.x * 6}px, ${pt.y * 5}px, 0)`,
          transition: pt.on ? 'transform 80ms linear' : 'transform 450ms var(--ease-out)',
        }}
      >
        <h3 className="font-display text-[26px] leading-tight font-black tracking-[-0.025em] sm:text-[30px]">
          捏捏宠 MoPet
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-white/75">
          macOS（M 芯片 / Intel）+ Windows 跨平台桌面 3D 解压伴侣。实时捏脸形变、花朵罗盘与 360° 眼球跟随。
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5 text-[11px]">
          <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-white/85">
            桌面实时捏脸
          </span>
          <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-white/85">
            苹果 / Win 都能装
          </span>
        </div>
      </div>
    </a>
  );
}

/** Interactive Live macOS Dynamic Notch Stage for DSHNotch */
function DshNotchInteractiveCard({onOpen}: {onOpen: () => void}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[26px] border border-line-strong bg-field p-6 md:p-7 lg:col-span-5"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11.5px] font-semibold text-accent">
          开源桌面工具 · 29 天更新 23 版
        </span>
        <button
          type="button"
          onClick={onOpen}
          className="pressable inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-accent hover:underline"
        >
          <span>看 3 张真图</span>
          <ArrowRightIcon className="size-3.5" />
        </button>
      </div>

      {/* Live Simulated macOS Screen Bezel + Expandable Dynamic Notch */}
      <div className="my-5 overflow-hidden rounded-2xl border border-line-strong bg-[#0a0c12] p-3 pt-0 text-white shadow-inner">
        {/* macOS Menu Bar with Expanding Notch */}
        <div className="relative flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            className={`cursor-pointer overflow-hidden rounded-b-2xl bg-black px-3.5 text-left transition-[width,padding] duration-250 ${
              expanded ? 'w-[92%] py-3 shadow-[0_14px_30px_rgba(47,75,240,0.35)]' : 'w-[180px] py-1.5'
            }`}
            style={{transitionTimingFunction: 'var(--ease-out)'}}
          >
            <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
                <span>DSHNotch</span>
              </span>
              <span className="font-bold tabular-nums text-white">¥25.98</span>
            </div>

            {expanded && (
              <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5 text-[11px]">
                <div className="flex items-center justify-between text-white/70">
                  <span>今日消耗</span>
                  <span className="font-mono font-semibold text-sun">¥2.63 · 正常运行</span>
                </div>
                {/* Mini token usage heatmap bars */}
                <div className="grid grid-cols-10 gap-1 pt-0.5">
                  {[35, 60, 45, 85, 70, 95, 50, 80, 65, 90].map((h, i) => (
                    <div
                      key={i}
                      className="h-5 rounded-[3px]"
                      style={{
                        background:
                          h > 80
                            ? '#2f4bf0'
                            : h > 55
                              ? 'rgba(116,143,255,0.65)'
                              : 'rgba(116,143,255,0.25)',
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between px-1 text-[10.5px] text-white/50">
          <span>悬停或点刘海展开余额</span>
          <span>免费开源</span>
        </div>
      </div>

      <div>
        <h3 className="font-display text-[22px] font-black tracking-[-0.02em] text-ink">
          DSHNotch 电脑桌面小助手
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-mute">
          苹果与 Windows 原生双端开发，轻巧省内存；顶部刘海随时看余额、花销日历，任务跑完弹窗提醒。
        </p>
      </div>
    </div>
  );
}

export function PortfolioSections({
  onOpenArch,
  onOpenProject,
  onOpenWechat,
}: {
  onOpenArch: (layerId?: LakehouseLayer['id']) => void;
  onOpenProject: (key: ProjectModalKey) => void;
  onOpenWechat: () => void;
}) {
  const [workRef, workVisible] = useInViewOnce<HTMLElement>();
  const [flippedRule, setFlippedRule] = useState<Record<string, boolean>>({});
  const [selectedIntent, setSelectedIntent] = useState<string>(collabTiers[0].id);
  const [copiedBottom, setCopiedBottom] = useState(false);

  const featuredTier = collabTiers[0];
  const secondaryTiers = collabTiers.slice(1);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopiedBottom(true);
      window.setTimeout(() => setCopiedBottom(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <div className="relative z-10 bg-page text-ink">
      {/* =====================================================================
          01 · 代表作：代码生成 60fps 湖仓动效短片剧场 + 横向实证数据条
         ===================================================================== */}
      <section
        id="work"
        ref={workRef}
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">01</span>
              <span>生产实践 · 海纳艺术 2026</span>
            </span>
            <span className="font-mono">31 模块经营系统</span>
          </div>

          {/* Editorial Widescreen Header */}
          <div className="mt-7 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-[660px]">
              <h2 className="font-display text-[clamp(26px,3.2vw,44px)] leading-[1.12] font-black tracking-[-0.03em]">
                一个人推进 31 模块经营中台，
                <br />
                把快撑爆的旧库改顺了。
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-mute">
                过去一年在海纳艺术，我怎么一步步解决磁盘告警 94%、采集 4 小时超时与财务三维度对账差额：
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onOpenArch('L5')}
                className="pressable group inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-disc px-5 text-ui font-semibold text-white hover:brightness-110"
              >
                <span>看 5 层怎么搭的</span>
                <ArrowUpRightIcon className="size-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenProject('haina')}
                className="pressable group inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-field px-5 text-ui font-semibold text-ink hover:border-ink"
              >
                <span>看板真图</span>
                <ArrowUpRightIcon className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Widescreen Motion Film Theater (lazy-loaded chunk) */}
          <div className="mt-8">
            <Suspense
              fallback={
                <div className="aspect-[16/9] w-full rounded-[26px] border border-line bg-[#0c0f18] sm:aspect-[21/9]" />
              }
            >
              <LakehouseMotionFilm onOpenArch={() => onOpenArch('L5')} />
            </Suspense>
          </div>

          {/* 3-Column Horizontal Verified Metrics Strip */}
          <div className="mt-8 grid divide-y divide-line border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:py-6">
            {campaignMetrics.map((m, idx) => (
              <MetricColumn key={m.id} metric={m} active={workVisible} index={idx} />
            ))}
          </div>

          {/* Quick-jump 5-layer strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12.5px] text-mute">
              想细看哪一层？点一下直接展开说明：
            </span>
            <div className="flex flex-wrap gap-2">
              {lakehouseLayers.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => onOpenArch(layer.id)}
                  className="pressable inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-field px-3 py-1 text-[12px] font-medium text-ink hover:border-disc hover:text-accent"
                >
                  <span className="text-[11px] font-bold text-accent">{layer.code}</span>
                  <span>{layer.name.split('（')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 · 自己做的小项目：非对称空间 Bento 画廊（2.5D 视差 + 动态刘海）
         ===================================================================== */}
      <section
        id="projects"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">02</span>
              <span>开源与自制工具 · SIDE PROJECTS</span>
            </span>
            <span className="font-mono">THINGS I BUILT</span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[clamp(28px,3.2vw,42px)] leading-[1.12] font-black tracking-[-0.03em]">
                自己做的小项目
              </h2>
              <p className="mt-2 max-w-[540px] text-[15px] text-mute">
                都不是练手 Demo，全是为了解决自己每天遇到的真实痛点做出来的，现在仍在高频运行。
              </p>
            </div>
            <span className="font-serif text-[24px] italic text-mute">Things I Built</span>
          </div>

          {/* Asymmetric 12-Col Spatial Bento Grid */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Hero Bento 1 (7 cols): MoPet 2.5D Layered Parallax Stage */}
            <MoPetParallaxCard />

            {/* Hero Bento 2 (5 cols): DSHNotch Interactive Dynamic Notch Stage */}
            <DshNotchInteractiveCard onOpen={() => onOpenProject('dshnotch')} />

            {/* Lower Row Card 3 (4 cols): 15+ AI Skills */}
            <button
              type="button"
              onClick={() => onOpenProject('skills')}
              className="pressable group flex cursor-pointer flex-col justify-between rounded-[24px] border border-line-strong bg-field p-6 text-left hover:border-disc/60 lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>开源效率工具包</span>
                  <ArrowRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  15+ 个自己攒的 AI 小工具
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-mute">
                  把每天重复干、或者 AI 容易出错的步骤封装成顺手工具，涵盖自动选品、采数、视频转笔记等。
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4 text-[11px]">
                {['每日选品核图', '自动采数', '视频转讲义', 'Mac 亮度修复'].map((sk) => (
                  <span key={sk} className="rounded-md border border-line bg-page px-2 py-0.5 text-mute">
                    {sk}
                  </span>
                ))}
              </div>
            </button>

            {/* Lower Row Card 4 (4 cols): Personal Book Shelf */}
            <a
              href={person.shelf}
              target="_blank"
              rel="noreferrer"
              className="pressable group flex flex-col justify-between rounded-[24px] border border-line-strong bg-field p-6 text-left hover:border-disc/60 lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>独立小站</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  我的个人书柜
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-mute">
                  挂在 yinqijun.com/shelf/ 上的小书架，存着跨行七年反复翻过的产品、数据与做事书单。
                </p>
              </div>
              {/* Stylized mini bookshelf spine bar */}
              <div className="mt-5 flex items-end gap-1.5 border-t border-line pt-4">
                {[
                  {h: 'h-9', c: 'bg-disc/85'},
                  {h: 'h-11', c: 'bg-sun/85'},
                  {h: 'h-8', c: 'bg-ink/70'},
                  {h: 'h-10', c: 'bg-disc/50'},
                  {h: 'h-9', c: 'bg-ink/40'},
                  {h: 'h-11', c: 'bg-sun/60'},
                ].map((b, i) => (
                  <span
                    key={i}
                    className={`${b.h} w-3.5 rounded-t-[3px] ${b.c} transition-transform duration-200 group-hover:-translate-y-1`}
                    style={{transitionDelay: `${i * 25}ms`}}
                    aria-hidden
                  />
                ))}
                <span className="ml-auto font-mono text-[11px] font-semibold text-accent">
                  /shelf/ ↗
                </span>
              </div>
            </a>

            {/* Lower Row Card 5 (4 cols): Cross-border Daily Intelligence Pipeline */}
            <button
              type="button"
              onClick={() => onOpenProject('briefing')}
              className="pressable group flex cursor-pointer flex-col justify-between rounded-[24px] border border-line-strong bg-field p-6 text-left hover:border-disc/60 lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>每天自动跑</span>
                  <ArrowRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  跨境热点 · 装饰画行业早报
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-mute">
                  每天定时扫完 14 个头部行业账号，把事实和传闻分开整理，直接发到飞书群里看。
                </p>
              </div>
              {/* Mini 3-node pipeline flow visual */}
              <div className="mt-5 flex items-center justify-between gap-1.5 border-t border-line pt-4 text-[11px]">
                <span className="rounded-full border border-line bg-page px-2.5 py-1 text-ink">
                  14 个账号
                </span>
                <span className="text-accent">→</span>
                <span className="rounded-full border border-disc/35 bg-disc/10 px-2.5 py-1 text-accent">
                  去水分核实
                </span>
                <span className="text-accent">→</span>
                <span className="rounded-full border border-line bg-page px-2.5 py-1 text-ink">
                  飞书推送
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03 · 7 年跨界履历（横向 4 阶段跃迁轨道） + 反糊弄三条铁律（3 列互动翻转卡）
         ===================================================================== */}
      <section
        id="track"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">03</span>
              <span>跨界底色与习惯 · TRACK RECORD</span>
            </span>
            <span className="font-mono">7 YEARS · 3 PIVOTS</span>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(26px,3.2vw,42px)] leading-[1.14] font-black tracking-[-0.03em]">
              6 家公司，3 次跨界，先把业务看懂再用 AI。
            </h2>
            <span className="font-mono text-[11.5px] text-mute">
              土木工程 → 社交与政务审计 → AI 产品与经营系统
            </span>
          </div>

          {/* Horizontal 4-Stage Ascending Career Pivot Strip (chronological left → right) */}
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...experiences].reverse().map((exp, idx) => {
              const isCurrent = idx === 3;
              const isLast = idx === 3;
              const parts = exp.company.split(' · ');
              const [org, role] = parts.length === 2 ? parts : [exp.company, ''];

              return (
                <div key={exp.company} className="flex flex-col">
                  {/* Dedicated Timeline Rail above each card (dot & connector dead-center aligned) */}
                  <div className="mb-3 flex items-center gap-2.5">
                    <span
                      className={`size-2.5 shrink-0 rounded-full ${
                        isCurrent
                          ? 'bg-disc ring-4 ring-disc/20'
                          : idx === 1
                            ? 'bg-sun ring-4 ring-sun/20'
                            : 'bg-ink/50 ring-4 ring-line'
                      }`}
                      aria-hidden
                    />
                    <span
                      className={`shrink-0 font-mono text-[12px] font-bold tabular-nums ${
                        isCurrent ? 'text-accent' : 'text-mute'
                      }`}
                    >
                      {exp.year}
                    </span>
                    {!isLast && (
                      <span
                        aria-hidden
                        className="hidden h-px flex-1 bg-line-strong lg:block"
                      />
                    )}
                  </div>

                  {/* Clean Card */}
                  <div
                    className={`flex flex-1 flex-col justify-between rounded-2xl border p-5 ${
                      isCurrent
                        ? 'border-disc/55 bg-field ring-1 ring-disc/15'
                        : 'border-line bg-field/70'
                    }`}
                  >
                    <div>
                      <div className="text-[11.5px] font-semibold text-accent">{exp.pivot}</div>
                      <h3 className="mt-1.5 font-display text-[16.5px] leading-snug font-bold text-ink">
                        {org}
                      </h3>
                      {role && (
                        <div className="mt-0.5 text-[12.5px] font-medium text-mute">{role}</div>
                      )}
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-mute">{exp.desc}</p>
                    </div>

                    {exp.modal && (
                      <button
                        type="button"
                        onClick={() => onOpenProject(exp.modal!)}
                        className="pressable group mt-4 inline-flex w-fit cursor-pointer items-center gap-1 border-b border-accent/50 pb-0.5 text-[12px] font-semibold text-accent hover:border-accent"
                      >
                        <span>{exp.modalLabel}</span>
                        <ArrowUpRightIcon className="size-3" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3-Column Interactive Field Rules Deck */}
          <div className="mt-14 border-t border-line pt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div className="text-[12px] font-semibold text-accent">
                  做事规矩 · 用 AI 干活的三条底线
                </div>
                <h3 className="mt-1.5 font-display text-[22px] font-black tracking-[-0.02em] sm:text-[26px]">
                  我不写代码，怎么敢让 AI 动<span className="marker">线上系统</span>？
                </h3>
              </div>
              <p className="text-[13px] text-mute">点右下角看每条规矩背后的真实经历</p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {workRules.map((rule) => {
                const showIncident = Boolean(flippedRule[rule.num]);
                return (
                  <div
                    key={rule.num}
                    className={`flex min-h-[220px] flex-col justify-between rounded-2xl border p-6 transition-colors ${
                      showIncident
                        ? 'border-sun/60 bg-field'
                        : 'border-line-strong bg-field/70'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11.5px] font-bold">
                        <span className={showIncident ? 'text-sun' : 'text-accent'}>
                          {rule.num} · {showIncident ? '真实经历' : rule.short}
                        </span>
                      </div>
                      <h4 className="mt-2.5 font-display text-[17px] leading-snug font-bold text-ink">
                        {rule.title}
                      </h4>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-mute">
                        {showIncident ? rule.incident : rule.body}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setFlippedRule((prev) => ({...prev, [rule.num]: !prev[rule.num]}))
                      }
                      className="pressable mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-line bg-page px-3 py-1 text-[11.5px] font-semibold text-ink hover:border-ink"
                    >
                      <FlipIcon className="size-3" />
                      <span>{showIncident ? '切回规矩正文' : '看背后真实经历'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 · 合作与直连：非对称 1 + 2 Border Beam + 意向快选 + 合规页脚
         ===================================================================== */}
      <section
        id="collab"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">04</span>
              <span>合作与直连 · ENGAGEMENT</span>
            </span>
            <span className="font-mono">ZHENGZHOU / REMOTE</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(28px,3.6vw,44px)] leading-[1.14] font-black tracking-[-0.03em]">
            AI 带来技术平权，我做<span className="marker">认知平权</span>。
          </h2>
          <p className="mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-mute">
            把复杂的技术和业务拆成人人用得上的系统，是 AI 时代产品经理最值钱的事。如果你正缺一个能直接把烂摊子落地的人，下面三种方式都可以随时聊。
          </p>

          {/* Asymmetric 1 + 2 Editorial Layout */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="beam-card flex flex-col justify-between rounded-[24px] border border-line bg-field p-7 md:p-9 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-accent">
                    {featuredTier.kicker}
                  </span>
                  <span className="rounded-full bg-disc px-3 py-0.5 font-mono text-[10px] font-semibold text-white">
                    {featuredTier.tag}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display text-[26px] font-black tracking-[-0.025em]">
                  {featuredTier.title}
                </h3>
                <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-mute">
                  {featuredTier.desc}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-[14px] text-ink">
                  {featuredTier.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-1 size-4 text-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenWechat}
                  className="pressable inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-disc px-5 text-ui font-semibold text-white hover:brightness-110"
                >
                  <WeChatIcon className="size-4" />
                  <span>打开微信名片</span>
                </button>
                <a
                  href={person.resume}
                  download={person.resumeFilename}
                  className="pressable group inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong bg-page px-5 text-ui font-semibold text-ink hover:border-ink"
                >
                  <span>先看简历 PDF</span>
                  <ArrowDownIcon className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="flex flex-col divide-y divide-line border-y border-line lg:col-span-5">
              {secondaryTiers.map((tier) => (
                <div key={tier.id} className="flex flex-1 flex-col justify-between py-6 first:pt-2 last:pb-2">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        {tier.kicker}
                      </span>
                      <span className="font-mono text-[10.5px] text-mute">{tier.tag}</span>
                    </div>
                    <h3 className="mt-2 font-display text-[20px] font-bold tracking-[-0.015em]">
                      {tier.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-mute">{tier.desc}</p>
                  </div>
                  <ul className="mt-4 space-y-1.5 text-[13px] text-ink/90">
                    {tier.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-sun" aria-hidden />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Direct conversion strip */}
          <div className="mt-10 border-t border-line-strong pt-7">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[18px] font-bold">直接发起沟通</span>
                  <div className="flex flex-wrap gap-1.5">
                    {collabTiers.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedIntent(t.id)}
                        className={`pressable cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold transition-colors ${
                          selectedIntent === t.id
                            ? 'border-accent bg-disc/15 text-accent'
                            : 'border-line text-mute hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {t.tag}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[13.5px] text-mute">
                  {collabTiers.find((t) => t.id === selectedIntent)?.emailPrompt} — 发一段现状描述就行，当天回复。
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="pressable inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-ink px-5 text-ui font-semibold text-page hover:opacity-90"
                >
                  {copiedBottom ? <CheckIcon className="size-3.5" /> : <MailIcon className="size-3.5" />}
                  <span>{copiedBottom ? '已复制邮箱' : `复制邮箱 ${person.email}`}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenWechat}
                  className="pressable inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-field px-5 text-ui font-semibold text-ink hover:border-ink"
                >
                  <WeChatIcon className="size-3.5" />
                  <span>微信名片</span>
                </button>
              </div>
            </div>
          </div>

          <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-7 text-[13px] text-mute sm:flex-row sm:items-center">
            <div>
              © 2026 {person.fullName} · 郑州 ·{' '}
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-ink"
              >
                {person.icp}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono text-[12px]">
              <a
                href={person.resume}
                download={person.resumeFilename}
                className="inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                <span>简历 PDF</span>
                <ArrowDownIcon className="size-3" />
              </a>
              <a
                href={person.shelf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                <span>个人书柜</span>
                <ArrowUpRightIcon className="size-3" />
              </a>
              <button
                type="button"
                onClick={onOpenWechat}
                className="cursor-pointer transition-colors hover:text-ink"
              >
                微信名片
              </button>
              <a
                href={person.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="size-3" />
              </a>
              <a
                href={person.twitter}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-ink"
              >
                <span>X</span>
                <ArrowUpRightIcon className="size-3" />
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
