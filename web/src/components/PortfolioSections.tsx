import {Suspense, lazy, useEffect, useRef, useState, type PointerEvent} from 'react';
import {
  campaignMetrics,
  careerFilms,
  collabTiers,
  experiences,
  faces,
  person,
  workRules,
  type CampaignMetric,
  type ProjectModalKey,
} from '../content';
import {useCountUp, useInViewOnce} from '../hooks';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  MailIcon,
  WeChatIcon,
} from './Icons';

import {CareerVideo} from './CareerVideo';
import {DataPipelineVisual} from './DataPipelineVisual';
import {WorkDemo} from './WorkDemo';

const LakehouseMotionFilm = lazy(() =>
  import('./LakehouseMotionFilm').then((m) => ({default: m.LakehouseMotionFilm})),
);
const GlassSlideToConfirm = lazy(() =>
  import('./liquid-glass/glass-slide-to-confirm').then((m) => ({default: m.GlassSlideToConfirm})),
);

function triggerResumeDownload() {
  const link = document.createElement('a');
  link.href = person.resume;
  link.download = person.resumeFilename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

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
          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-mute">
            {metric.tag}
          </span>
        </div>

        <div
          className={`mt-3 font-display text-[clamp(28px,2.8vw,38px)] leading-none font-medium tracking-[-0.035em] tabular-nums ${
            metric.accent ? 'text-accent font-semibold' : 'text-ink'
          }`}
        >
          {formatMetricValue(current, metric)}
        </div>
      </div>

      <div className="mt-4">
        {metric.id !== 'finance-audit' ? (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] text-mute">
              <span className="w-11 shrink-0">改造前</span><span className="w-16 tabular-nums">{metric.beforeLabel}</span>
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
              <span className="w-11 shrink-0 font-semibold text-accent">改造后</span><span className="w-16 tabular-nums">{metric.afterLabel}</span>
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
          <div className="inline-flex items-center gap-1.5 rounded-full border border-disc/25 bg-field px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
            <span>{metric.afterLabel}</span>
          </div>
        )}
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-body">{metric.note}</p>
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
      data-caption="捏捏宠" href={person.mopet}
      target="_blank"
      rel="noreferrer"
      onPointerMove={handleMove}
      onPointerLeave={() => setPt({x: 0, y: 0, on: false})}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[26px] bg-[#101526] p-6 text-white md:p-7 lg:col-span-7"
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
        <span className="font-mono text-[12px] text-white/75">macOS / Windows</span>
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
          把这张脸带到桌面上。你移动鼠标，它跟着看。捏一下脸，还会变表情。
        </p>

      </div>
    </a>
  );
}

/** Interactive Live macOS Dynamic Notch Stage for DSHNotch */
function DshNotchInteractiveCard({onOpen}: {onOpen: () => void}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      data-caption="DSHNotch" onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[26px] bg-raised p-6 md:p-7 lg:col-span-5"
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
          <span>查看 3 张截图</span>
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
            <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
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

        <div className="mt-3 flex items-center justify-between px-1 text-[11px] text-white/50">
          <span>悬停或点按查看余额</span>
          <span>免费开源</span>
        </div>
      </div>

      <div>
        <h3 className="font-display text-[22px] font-black tracking-[-0.02em] text-ink">
          DSHNotch · AI 用量日历
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
          我把余额放在屏幕顶部，点开就能查每天的费用。后台任务结束时，Mac 和 Windows 都会弹出通知。
        </p>
      </div>
    </div>
  );
}

function BackToTop({onReturn}: {onReturn: () => void}) {
  const [ref, arrived] = useInViewOnce<HTMLAnchorElement>('0px');
  return (
    <a ref={ref} href="#" onClick={onReturn} data-arrived={arrived}
      className="back-home pressable inline-flex items-center gap-2 font-semibold text-ink hover:text-accent">
      <img src={arrived ? faces.x_tongue.src : faces.base.src} alt="" className="size-8 rounded-full bg-disc" />
      回到顶部 ↑
    </a>
  );
}

export function PortfolioSections({
  onReturnHome,
  onOpenProject,
  onOpenWechat,
}: {
  onReturnHome: () => void;
  onOpenProject: (key: ProjectModalKey) => void;
  onOpenWechat: () => void;
}) {
  const timeline = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!timeline.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-reached', 'true');
        observer.unobserve(entry.target);
      }
    }, {rootMargin: '0px 0px -12% 0px'});
    for (const step of timeline.current.children) observer.observe(step);
    return () => observer.disconnect();
  }, []);

  const [metricsRef, metricsVisible] = useInViewOnce<HTMLDivElement>();
  const [collabRef, collabVisible] = useInViewOnce<HTMLDivElement>();
  const [showFilm, setShowFilm] = useState(false);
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
          01 · 经营系统体验、改造结果与项目复盘
         ===================================================================== */}
      <section
        id="work"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="section-index">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">01</span>
              <span>海纳艺术 · 2026</span>
            </span>
            <span className="font-mono">经营系统 · 31 个模块</span>
          </div>

          <h2 className="mt-7 font-display text-[clamp(23px,3.2vw,42px)] leading-[1.25] font-black tracking-[-0.03em]">
            让运营自己查库存，<br />让财务查清每一笔账
          </h2>
          <p className="mt-4 mb-2 max-w-[680px] text-[15px] leading-relaxed text-body">
            运营每天要查哪些款快断货，财务要追到具体哪一单少结了钱。我先和两边定好指标怎么算、谁能看哪些店，再用 MCP 把查询接到对话框里。
          </p>
          <WorkDemo />
          <details className="mt-5 border-t border-line" onToggle={e => setShowFilm(e.currentTarget.open)}>
            <summary className="cursor-pointer py-4 text-sm font-semibold text-accent">看采集改造过程　241 分钟 → 16 分钟</summary>
            {showFilm && <Suspense fallback={<p>正在加载演示…</p>}><LakehouseMotionFilm /></Suspense>}
          </details>

          <DataPipelineVisual />

          {/* 3-Column Horizontal Verified Metrics Strip */}
          <div ref={metricsRef} className="mt-6 grid divide-y divide-line border-y border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:py-6">
            {campaignMetrics.map((m, idx) => (
              <MetricColumn key={m.id} metric={m} active={metricsVisible} index={idx} />
            ))}
          </div>

          <button type="button" className="mt-3 min-h-11 cursor-pointer text-sm font-semibold text-accent hover:underline"
            onClick={() => onOpenProject('haina')}>查看早期抖音看板 ↗</button>

          <div id="decisions" className="mt-14 scroll-mt-24 border-t border-line pt-12">
            <div className="text-[12px] font-semibold text-accent">经营系统 · 项目复盘</div>
            <h3 className="mt-1.5 font-display text-[22px] font-bold tracking-[-0.02em] sm:text-[26px]">
              我在经营系统里做的三个决定
            </h3>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {workRules.map((rule) => (
                <article key={rule.stage} className="flex flex-col rounded-2xl bg-field/70 p-6">
                  <span className="text-xs font-semibold text-accent">{rule.stage}</span>
                  <h4 className="mt-2.5 text-[17px] leading-snug font-bold">{rule.title}</h4>
                  <p className="mt-2.5 grow text-sm leading-relaxed text-body">{rule.body}</p>
                  <p className="mt-6 text-xs leading-relaxed text-body">
                    <strong className="mb-1 block text-2xl font-semibold tracking-tight text-accent tabular-nums">{rule.metric}</strong>
                    {rule.caption}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02 · 7 年跨界履历（横向 4 阶段跃迁轨道）
         ===================================================================== */}
      <section
        id="track" tabIndex={-1}
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="section-index">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">02</span>
              <span>工作履历</span>
            </span>
            <span className="font-mono">7 YEARS · 3 PIVOTS</span>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(26px,3.2vw,42px)] leading-[1.14] font-black tracking-[-0.03em]">
              从土木工程到产品经理
            </h2>
            <div className="flex flex-col items-start gap-2 md:items-end">
              <span className="font-mono text-[11.5px] text-mute">
                我做过游戏和语音社交，也参与过政务审计。现在主要做跨境电商的经营系统。
              </span>
              <a
                href="/story/"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent hover:underline"
              >
                <span>看完整视差故事页</span>
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            </div>
          </div>

          {/* Horizontal 4-Stage Ascending Career Pivot Strip (chronological left → right) */}
          <div ref={timeline} className="career-path mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[...experiences].reverse().map((exp, idx) => {
              const isCurrent = idx === experiences.length - 1;
              const isLast = idx === experiences.length - 1;
              const parts = exp.company.split(' · ');
              const [org, role] = parts.length === 2 ? parts : [exp.company, ''];

              return (
                <div key={exp.company} data-caption={exp.year.replace(/ +/g, '')} className="career-step flex flex-col" style={{'--step': idx} as React.CSSProperties}>
                  {/* Dedicated Timeline Rail above each card (dot & connector dead-center aligned) */}
                  <div className="mb-3 flex items-center gap-2.5">
                    <span
                      className={`career-dot size-2.5 shrink-0 rounded-full ${
                        isCurrent
                          ? 'bg-disc ring-4 ring-disc/20'
                          : idx === 1
                            ? 'bg-sun ring-4 ring-sun/20'
                            : 'bg-ink/50 ring-4 ring-line'
                      }`}
                      aria-hidden
                    />
                    <span className="shrink-0 font-mono text-[12px] font-medium tabular-nums text-mute">
                      {exp.year}
                    </span>
                    {!isLast && (
                      <span
                        aria-hidden
                        className="career-rail hidden h-px flex-1 bg-line-strong lg:block"
                      />
                    )}
                  </div>

                  {/* Clean Card */}
                  <div
                    className={`flex flex-1 flex-col justify-between py-2 pr-3 ${
                      isCurrent
                        ? 'career-current'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="text-[11.5px] font-semibold text-accent">{exp.pivot}</div>
                      <h3 className="mt-1.5 font-display text-[16.5px] leading-snug font-bold text-ink">
                        {org}
                      </h3>
                      <div className="mt-0.5 text-[12.5px] font-medium text-mute lg:min-h-[1.5em]">{role}</div>
                      <p className="mt-2.5 text-[13.5px] leading-relaxed text-body lg:min-h-[5em]">{exp.desc}</p>
                      <p className="mt-4 text-xs text-body">
                        <strong className="mb-1 block text-xl font-bold text-accent tabular-nums">{exp.result}</strong>
                        {exp.caption}
                      </p>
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

          <section id="films" tabIndex={-1} aria-labelledby="films-title" className="mt-12 scroll-mt-20 border-t border-line pt-8 md:mt-16 md:pt-10">
            <h3 id="films-title" className="font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
              我后来没去修桥
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 md:gap-6">
              {careerFilms.map((film) => (
                <CareerVideo key={film.src} {...film} title={`我后来没去修桥 · ${film.label}`} />
              ))}
            </div>
          </section>
        </div>
      </section>

      {/* =====================================================================
          03 · 我自己也在用的工具：非对称空间 Bento 画廊（2.5D 视差 + 动态刘海）
         ===================================================================== */}
      <section
        id="projects"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="section-index">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">03</span>
              <span>小项目</span>
            </span>
            <span className="font-mono">THINGS I BUILT</span>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-[clamp(28px,3.2vw,42px)] leading-[1.12] font-black tracking-[-0.03em]">
                我自己也在用的工具
              </h2>
              <p className="mt-2 max-w-[540px] text-[15px] text-body">
                有的帮我查用量、选商品、读行业消息。捏捏宠就简单多了，工作间隙捏两下。
              </p>
            </div>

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
              data-caption="AI 工具集" onClick={() => onOpenProject('skills')}
              className="pressable group flex cursor-pointer flex-col justify-between rounded-[24px] bg-raised p-6 text-left lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>GitHub · 开源</span>
                  <ArrowRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  15+ 个 AI 工具
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                  商品标题和图片有时对不上。我给选品助手加了看图核对这一步，也把采集数据、整理讲义的工具放在一起。
                </p>
              </div>
              <div className="tool-sample">
                <strong>核图示例</strong>
                <div className="flex items-center gap-4">
                  <svg viewBox="0 0 64 52" width="64" aria-hidden="true">
                    <rect x="1" y="1" width="62" height="50" fill="#fff" stroke="#96836b" strokeWidth="2" />
                    <rect x="6" y="6" width="52" height="40" fill="#e2ebff" />
                    <circle cx="40" cy="19" r="8" fill="#ffbc18" />
                    <path d="M6 40 Q24 16 58 36 V46 H6Z" fill="#3655ff" />
                    <path d="M6 44 Q35 42 58 25 V46 H6Z" fill="#182b84" />
                  </svg>
                  <div>商品标题写着「双联画」<br /><span className="text-accent">图中只有一幅，待复核</span></div>
                </div>
              </div>
            </button>

            {/* Lower Row Card 4 (4 cols): Personal Book Shelf */}
            <a
              data-caption="资源书柜" href={person.shelf}
              target="_blank"
              rel="noreferrer"
              className="pressable group flex flex-col justify-between rounded-[24px] bg-raised p-6 text-left lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>独立小站</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  我的资源书柜
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                  找开源工具、挑 MCP 服务、看设计参考时，我会把常用的链接收在这里。视频讲义也能一起翻。
                </p>
              </div>
              <div className="resource-shelf">
                {['GitHub 项目', '国内 MCP', '设计灵感站', 'B 站讲义'].map((name, i) =>
                  <span key={name}><small>0{i + 1}</small>{name}</span>
                )}
              </div>
            </a>

            {/* Lower Row Card 5 (4 cols): Cross-border Daily Intelligence Pipeline */}
            <button
              type="button"
              data-caption="每日情报" onClick={() => onOpenProject('briefing')}
              className="pressable group flex cursor-pointer flex-col justify-between rounded-[24px] bg-raised p-6 text-left lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-accent">
                  <span>飞书 · 每日推送</span>
                  <ArrowRightIcon className="size-3.5" />
                </div>
                <h3 className="mt-2.5 font-display text-[19px] font-bold tracking-[-0.015em] text-ink">
                  跨境电商 · 装饰画早报
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-body">
                  每天汇总 14 个行业账号的更新，合并重复报道，把待核实的消息单列出来，再发到飞书群。
                </p>
              </div>
              <div className="tool-sample">
                <strong>早报示例</strong>
                <p><span className="mr-3 text-accent">已合并</span>3 个账号提到同一场家居展</p>
                <p className="mt-2"><span className="mr-3 text-mute">待核实</span>大件装饰画运费可能调整</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04 · 合作与直连：非对称 1 + 2 Border Beam + 意向快选 + 合规页脚
         ===================================================================== */}
      <section
        id="collab"
        className="scroll-mt-16 border-t border-line px-[clamp(16px,2.4vw,36px)] py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1160px]">
          <div className="section-index">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-accent">04</span>
              <span>合作方式</span>
            </span>
            <span className="font-mono">ZHENGZHOU / REMOTE</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(28px,3.6vw,44px)] leading-[1.14] font-black tracking-[-0.03em]">
            全职远程与<span className="marker">项目合作</span>
          </h2>
          <p className="mt-4 max-w-[620px] text-[15.5px] leading-relaxed text-body">
            我在郑州，优先考虑全职远程。如果你想把手工报表做成系统，或查清一笔账为什么对不上，也可以单独聊。
          </p>

          {/* Asymmetric 1 + 2 Editorial Layout */}
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="beam-card flex flex-col justify-between rounded-[24px] border border-line bg-raised p-7 md:p-9 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-accent">
                    {featuredTier.kicker}
                  </span>
                  <span className="rounded-full bg-disc px-3 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {featuredTier.tag}
                  </span>
                </div>
                <h3 className="mt-3.5 font-display flex flex-wrap gap-x-2 text-[clamp(19px,5.6vw,26px)] text-balance font-black tracking-[-0.025em]">
                  {featuredTier.title.split(' / ').map((role, i) => <span key={role} className="inline-block">{i > 0 && ' / '}{role}</span>)}
                </h3>
                <p className="mt-3 max-w-[520px] text-[15px] leading-relaxed text-body">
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
                  className="pressable inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-disc px-5 text-ui font-semibold text-white hover:brightness-110"
                >
                  <WeChatIcon className="size-4" />
                  <span>打开微信名片</span>
                </button>
                <div ref={collabRef} className="w-[236px] max-w-full">
                  {collabVisible ? (
                    <Suspense
                      fallback={
                        <a
                          href={person.resume}
                          download={person.resumeFilename}
                          className="pressable inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-full border border-line-strong bg-page px-5 text-ui font-semibold text-ink hover:border-ink"
                        >
                          <span>先看简历 PDF</span>
                          <ArrowDownIcon className="size-3.5" />
                        </a>
                      }
                    >
                      <GlassSlideToConfirm
                        size="md"
                        pendingLabel="准备下载…"
                        successLabel="已开始下载"
                        resetAfter={2800}
                        fillClassName="bg-disc text-white"
                        onConfirm={async () => {
                          await new Promise((r) => setTimeout(r, 420));
                          triggerResumeDownload();
                        }}
                      >
                        向右滑动下载简历
                      </GlassSlideToConfirm>
                    </Suspense>
                  ) : (
                    <a
                      href={person.resume}
                      download={person.resumeFilename}
                      className="pressable inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-full border border-line-strong bg-page px-5 text-ui font-semibold text-ink hover:border-ink"
                    >
                      <span>先看简历 PDF</span>
                      <ArrowDownIcon className="size-3.5" />
                    </a>
                  )}
                </div>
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
                      <span className="font-mono text-[11px] text-mute">{tier.tag}</span>
                    </div>
                    <h3 className="mt-2 font-display text-[20px] font-bold tracking-[-0.015em]">
                      {tier.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-body">{tier.desc}</p>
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
                  <span className="font-display text-[18px] font-bold">想聊哪一类？</span>
                  <div className="flex flex-wrap gap-1.5">
                    {collabTiers.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedIntent(t.id)}
                        className={`pressable cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold transition-colors ${
                          selectedIntent === t.id
                            ? 'border-accent bg-disc/15 text-accent-on-tint'
                            : 'border-line text-mute hover:border-ink/40 hover:text-ink'
                        }`}
                      >
                        {t.tag}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[13.5px] text-body">
                  {collabTiers.find((t) => t.id === selectedIntent)?.emailPrompt} 我会在当天回复。
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap [&>button]:justify-center">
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

          <footer className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7 text-[13px] text-mute">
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
            <BackToTop onReturn={onReturnHome} />
          </footer>
        </div>
      </section>
    </div>
  );
}
