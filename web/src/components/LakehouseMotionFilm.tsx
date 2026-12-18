import {useEffect, useRef, useState} from 'react';
import {useReducedMotion} from '../hooks';
import {ArrowUpRightIcon} from './Icons';

const CHAPTER_MS = 6500;

const CHAPTERS = [
  {id: 0, code: '01', title: '磁盘占用 94%', tag: '原有数据量'},
  {id: 1, code: '02', title: '释放 48.92 GB', tag: '归档历史明细'},
  {id: 2, code: '03', title: '采集耗时减少 93.4%', tag: '增量更新'},
  {id: 3, code: '04', title: '修正约 9.74 万元', tag: '财务对账'},
] as const;

const PARTICLES = [
  {py: -34, delay: 0, color: 'bg-sun'},
  {py: -20, delay: 180, color: 'bg-[#748fff]'},
  {py: -6, delay: 360, color: 'bg-white/85'},
  {py: 10, delay: 520, color: 'bg-sun'},
  {py: 24, delay: 700, color: 'bg-[#748fff]'},
  {py: 36, delay: 880, color: 'bg-white/75'},
  {py: -28, delay: 1050, color: 'bg-[#748fff]'},
  {py: 4, delay: 1220, color: 'bg-sun'},
  {py: 28, delay: 1380, color: 'bg-white/85'},
];

const RECORDS = Array.from({length: 85}, (_, i) => i);

/**
 * Plain-Chinese 4-step interactive story player (pure GPU transform + opacity animations).
 */
export function LakehouseMotionFilm({onOpenArch}: {onOpenArch: () => void}) {
  const reduced = useReducedMotion();
  const [selected, setScene] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const scene = preview ?? selected;
  const [playing, setPlaying] = useState(() => !reduced);
  const player = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [foreground, setForeground] = useState(!document.hidden);
  const running = playing && inView && foreground && preview === null;

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.4);
    }, {threshold: 0.4});
    observer.observe(player.current!);
    const sync = () => setForeground(!document.hidden);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  function selectScene(index: number) {
    setPlaying(false);
    setScene(index);
    clearPreview();
  }

  function scrub(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const strip = event.currentTarget;
    const first = strip.querySelector('button')!.getBoundingClientRect();
    const inset = first.left - rect.left;
    const ratio = Math.max(0, Math.min(1, (event.clientX - first.left) / (rect.width - 2 * inset)));
    const next = Math.min(CHAPTERS.length - 1, Math.floor(ratio * CHAPTERS.length));
    // Move the playhead without rerendering all four chapters on every pointer sample.
    strip.style.setProperty('--playhead', (inset + ratio * (rect.width - 2 * inset)) + 'px');
    if (event.type === 'pointerup') selectScene(next);
    else setPreview(next);
  }

  function clearPreview() {
    setPreview(null);
  }

  const current = CHAPTERS[scene];

  return (
    <div ref={player} data-running={running} className="story-player overflow-hidden rounded-[26px] bg-[#0c101b] text-white">
      {/* Main Interactive Stage */}
      <div className="story-stage relative flex min-h-[340px] flex-col justify-between overflow-hidden px-5 py-5 sm:min-h-[370px] sm:px-8 sm:py-7 md:min-h-[400px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(238,240,245,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(238,240,245,0.08) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              scene === 0
                ? 'radial-gradient(circle at 75% 40%, rgba(232,65,44,0.22), transparent 60%)'
                : scene === 3
                  ? 'radial-gradient(circle at 75% 40%, rgba(242,179,27,0.20), transparent 60%)'
                  : 'radial-gradient(circle at 75% 40%, rgba(47,75,240,0.25), transparent 60%)',
          }}
        />

        {/* Top HUD in plain Chinese */}
        <div className="relative z-10 flex items-center justify-between gap-2 text-[12px]">
          <span className="font-mono text-white/65">
            第 {scene + 1} 步 / 共 4 步 · {current.tag}
          </span>
          <span className="font-mono text-sun">{preview !== null ? '预览中' : running ? '自动演示中' : playing ? '等待播放' : '已暂停'}</span>
        </div>

        {/* Overlap all chapters in a single grid cell so the tallest sets the track height. */}
        <div className="story-grid relative z-10 my-5 grid flex-1">
          <div className="story-scene" aria-hidden={scene !== 0} data-selected={selected === 0}>
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  每天采集 6 轮，共 241 分钟
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  几个平台的记录都写进同一张 MySQL 表。历史明细越积越多，采集任务开始超时。
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap justify-between gap-2 text-[12px]">
                  <span className="text-white/75">服务器磁盘占用率</span>
                  <span className="font-semibold text-[#ff8b7d]">MySQL 数据表占 68.5 GB</span>
                </div>
                <div className="h-9 overflow-hidden rounded-xl bg-white/8 p-1">
                  <div className="film-bar-fill flex h-full w-[94%] items-center rounded-lg bg-gradient-to-r from-[#f2b31b] via-[#ef5a35] to-[#e8412c] px-3 text-[12px] font-bold text-[#0e1015]">
                    已用 94%
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-[12px] text-[#ff8b7d]">
                  改造前的每日采集安排
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {['第 1 轮', '第 2 轮', '第 3 轮', '第 4 轮', '第 5 轮', '第 6 轮'].map(
                    (label, idx) => (
                      <div
                        key={label}
                        className="film-enter rounded-lg bg-white/6 px-2.5 py-2 text-[11.5px] font-medium text-white/80"
                        style={{animationDelay: `${100 + idx * 65}ms`}}
                      >
                        {label}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="story-scene" aria-hidden={scene !== 1} data-selected={selected === 1}>
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  把历史明细移出日常写入的表
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  财务对账还要查原始记录。我保留底稿，用 Parquet 压缩存放 756 万行明细，文件共 328.4 MB。
                </p>
              </div>

              <div className="storage-pair grid items-center gap-4 md:grid-cols-[1fr_auto_240px]">
                <div className="relative flex h-[112px] sm:h-[126px] items-center justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/4 px-3 sm:px-5">
                  <div className="z-10 space-y-1">
                    <div className="text-[11.5px] text-white/60">改造前 · MySQL 表</div>
                    <div className="font-display text-[24px] font-black text-white/90">68.5 GB</div>
                    <div className="text-[11.5px] text-white/60">磁盘占用率 94%</div>
                  </div>

                  <div className="relative flex h-full min-w-0 flex-1 items-center justify-center overflow-hidden" aria-hidden>
                    {PARTICLES.map((pt, i) => (
                      <span
                        key={i}
                        className={`film-particle absolute size-2 rounded-[2px] ${pt.color}`}
                        style={
                          {
                            '--py': `${pt.py}px`,
                            '--p-delay': `${pt.delay}ms`,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </div>

                  <div className="z-10 shrink-0 rounded-lg border border-disc/50 bg-disc/20 px-2.5 py-1 text-[11.5px] font-semibold text-[#b3c2ff]">
                    移出历史明细
                  </div>
                </div>

                <span className="hidden font-mono text-[18px] text-[#748fff] md:inline" aria-hidden>
                  →
                </span>

                <div className="rounded-2xl border border-[#748fff]/60 bg-disc/20 p-4">
                  <div className="text-[11.5px] font-semibold text-[#b3c2ff]">改造后 · MySQL 表</div>
                  <div className="mt-1.5 font-display text-[32px] leading-none font-black text-white">
                    19.6 GB
                  </div>
                  <div className="mt-2 text-[12px] font-semibold text-sun">
                    释放 48.92 GB · 磁盘占用率 69%
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="story-scene" aria-hidden={scene !== 2} data-selected={selected === 2}>
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  每天更新两轮，报表直接查汇总
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  只写入新增和变动的记录，再用 DuckDB 查询预先算好的汇总表。31 个页面逐个切换，期间照常使用。
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[12px] text-white/65">
                    <span>改造前 · 报表查询</span>
                    <span>3～6 秒，高峰期卡顿</span>
                  </div>
                  <div className="h-7 overflow-hidden rounded-lg bg-white/8">
                    <div className="film-bar-slow h-full w-[62%] rounded-lg bg-white/30" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="font-bold text-[#b3c2ff]">改造后 · 同一查询</span>
                    <span className="font-bold text-sun">26–109 毫秒 ✓</span>
                  </div>
                  <div className="h-9 overflow-hidden rounded-xl bg-disc/15 p-1">
                    <div
                      className="film-bar-fill flex h-full w-full items-center justify-between rounded-lg bg-gradient-to-r from-[#2f4bf0] to-[#f2b31b] px-3.5 text-[12px] font-bold text-[#0e1015]"
                      style={{'--bar-delay': '60ms'} as React.CSSProperties}
                    >
                      <span className="text-white">每日采集耗时</span>
                      <span>241 分钟 → 16 分钟</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="story-scene" aria-hidden={scene !== 3} data-selected={selected === 3}>
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  从报表差额查回原始订单
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  我把订单、发货、结算记录按业务日对齐，逐笔核对 19 项指标。金额不一致时，财务可以点开原单复查。
                </p>
              </div>

              <div className="grid items-center gap-5 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="mb-2 text-[12px] text-white/65">
                    核对示意 · 黄色表示需要复查的记录
                  </div>
                  <div className="grid grid-cols-17 gap-1.5 sm:max-w-[460px]">
                    {RECORDS.map((idx) => (
                      <span
                        key={idx}
                        className={`film-enter block aspect-square rounded-[3px] ${
                          idx === 67 ? 'bg-sun ring-2 ring-sun/50' : 'bg-[#748fff]/85'
                        }`}
                        style={{animationDelay: `${(idx % 17) * 28 + Math.floor(idx / 17) * 55}ms`}}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-sun/45 bg-sun/10 px-5 py-4">
                  <div className="text-[11.5px] font-bold text-sun">旧算法漏算的金额</div>
                  <div className="mt-1 font-display text-[32px] leading-none font-black tabular-nums text-sun sm:text-[36px]">
                    ¥97,426.58
                  </div>
                  <div className="mt-2 text-[12px] font-medium text-[#b3c2ff]">
                    已核对并修正历史统计
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Control Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying(p => !p)}
              className="pressable inline-flex h-9 w-24 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/8 text-[12px] font-semibold text-white hover:bg-white/15"
            >
              <span>{playing ? '❚❚ 暂停' : '▶ 继续播放'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenArch}
              className="pressable group inline-flex h-9 cursor-pointer items-center gap-1 rounded-full bg-disc px-3.5 text-[12px] font-semibold text-white hover:brightness-110"
            >
              <span>查看五层架构</span>
              <ArrowUpRightIcon className="size-3" />
            </button>
          </div>
          <span className="hidden min-[360px]:block text-[11.5px] text-white/65">点击或拖动切换章节</span>
        </div>
      </div>

      {/* Chapter Progress Bar */}
      <div className="h-1 w-full bg-white/10">
        <div
          key={selected}
          className="film-progress-run h-full w-full bg-gradient-to-r from-[#2f4bf0] to-[#f2b31b]"
          style={{animationDuration: CHAPTER_MS + 'ms'}}
          onAnimationEnd={() => setScene(prev => (prev + 1) % CHAPTERS.length)}
        />
      </div>

      <div className="film-strip" role="group" aria-label="章节预览，可点击或拖动切换"
        onPointerDown={e => {
          if (!e.isPrimary || e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          scrub(e);
        }}
        onPointerMove={e => { if (e.pointerType === 'mouse' || e.currentTarget.hasPointerCapture(e.pointerId)) scrub(e); }}
        onPointerUp={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) scrub(e); }}
        onPointerCancel={clearPreview}
        onPointerLeave={clearPreview}
        onLostPointerCapture={clearPreview}>
        {CHAPTERS.map(ch => (
          <button key={ch.id} aria-pressed={scene === ch.id} aria-label={ch.title}
            onClick={e => { if (e.detail === 0) selectScene(ch.id); }}>
            <img src={'/chapter-' + (ch.id + 1) + '.jpg?v=2'} alt="" draggable={false} />
            <span><span className="hidden sm:inline">{ch.code} · </span>{ch.tag}</span>
          </button>
        ))}
        {preview !== null && <span className="film-needle" aria-hidden />}
        {preview !== null && <div className="film-float" aria-hidden>
          <img src={'/chapter-' + (scene + 1) + '.jpg?v=2'} alt="" />
          {current.title}
        </div>}
      </div>
    </div>
  );
}
