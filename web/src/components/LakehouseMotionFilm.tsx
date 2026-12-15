import {useEffect, useState} from 'react';
import {useReducedMotion} from '../hooks';
import {ArrowUpRightIcon} from './Icons';

const CHAPTER_MS = 4500;

const CHAPTERS = [
  {id: 0, code: '01', title: '老库快撑爆（94%）', tag: '问题出在哪'},
  {id: 1, code: '02', title: '数据瘦身（省 48.9G）', tag: '怎么瘦身'},
  {id: 2, code: '03', title: '报表秒开（省时 93%）', tag: '快了多少'},
  {id: 3, code: '04', title: '对平真账（¥9.7万）', tag: '算清真账'},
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

const SHOPS = Array.from({length: 85}, (_, i) => i);

/**
 * Plain-Chinese 4-step interactive story player (pure GPU transform + opacity animations).
 */
export function LakehouseMotionFilm({onOpenArch}: {onOpenArch: () => void}) {
  const reduced = useReducedMotion();
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(() => !reduced);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setScene((prev) => (prev + 1) % CHAPTERS.length);
      setRunKey((k) => k + 1);
    }, CHAPTER_MS);
    return () => window.clearTimeout(timer);
  }, [playing, scene, runKey]);

  const handleSelectScene = (idx: number) => {
    setScene(idx);
    setRunKey((k) => k + 1);
  };

  const handleTogglePlay = () => {
    setPlaying((p) => {
      if (!p) setRunKey((k) => k + 1);
      return !p;
    });
  };

  const current = CHAPTERS[scene];

  return (
    <div className="overflow-hidden rounded-[26px] border border-line-strong bg-[#0c101b] text-white shadow-xl">
      {/* Main Interactive Stage */}
      <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden px-5 py-5 sm:min-h-[370px] sm:px-8 sm:py-7 md:min-h-[400px]">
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
          <span className="font-mono text-sun">{playing ? '自动演示中' : '已暂停'}</span>
        </div>

        {/* Active Scene Body */}
        <div key={`${scene}-${runKey}`} className="film-enter relative z-10 my-5 flex-1">
          {scene === 0 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  老数据库快撑爆，每天导数卡 4 小时
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  多平台数据全挤在一张旧表里，硬盘冲到 94% 红线，每天要反复重跑 6 遍，动不动就超时报错。
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap justify-between gap-2 text-[12px]">
                  <span className="text-white/75">旧数据库硬盘占用</span>
                  <span className="font-semibold text-[#ff8b7d]">68.5 GB · 已用 94%（随时可能撑爆）</span>
                </div>
                <div className="h-9 overflow-hidden rounded-xl bg-white/8 p-1">
                  <div className="film-bar-fill flex h-full w-[94%] items-center rounded-lg bg-gradient-to-r from-[#f2b31b] via-[#ef5a35] to-[#e8412c] px-3 text-[12px] font-bold text-[#0e1015]">
                    硬盘快满了 · 94%
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-[12px] text-[#ff8b7d]">
                  每天同步数据反复重跑 6 轮，一共耗掉 241 分钟：
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {['第 1 轮 订单', '第 2 轮 广告', '第 3 轮 结算', '第 4 轮 库存', '第 5 轮 超时重试', '第 6 轮 卡死报错'].map(
                    (label, idx) => (
                      <div
                        key={label}
                        className={`film-enter rounded-lg border px-2.5 py-2 text-[11.5px] font-medium ${
                          idx >= 4
                            ? 'border-[#e8412c]/70 bg-[#e8412c]/20 text-[#ff8b7d]'
                            : 'border-white/15 bg-white/6 text-white/80'
                        }`}
                        style={{animationDelay: `${100 + idx * 65}ms`}}
                      >
                        {label}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          )}

          {scene === 1 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  不花钱加机器，把数据压小几十倍
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  换掉笨重的老存法，把 756 万行历史明细整理压缩，体积直接缩到 328.4 MB，老库立刻松了口气。
                </p>
              </div>

              <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_240px]">
                <div className="relative flex h-[126px] items-center justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/4 px-5">
                  <div className="z-10 space-y-1">
                    <div className="text-[11.5px] text-white/60">改之前 · 老数据库</div>
                    <div className="font-display text-[24px] font-black text-white/90">68.5 GB</div>
                    <div className="text-[11.5px] text-white/60">756 万行历史明细</div>
                  </div>

                  <div className="relative flex h-full w-32 items-center justify-center" aria-hidden>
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

                  <div className="z-10 rounded-lg border border-disc/50 bg-disc/20 px-2.5 py-1 text-[11.5px] font-semibold text-[#b3c2ff]">
                    重新归档压缩 →
                  </div>
                </div>

                <span className="hidden font-mono text-[18px] text-[#748fff] md:inline" aria-hidden>
                  →
                </span>

                <div className="rounded-2xl border border-[#748fff]/60 bg-disc/20 p-4">
                  <div className="text-[11.5px] font-semibold text-[#b3c2ff]">改之后 · 轻量归档</div>
                  <div className="mt-1.5 font-display text-[32px] leading-none font-black text-white">
                    328.4 MB
                  </div>
                  <div className="mt-2 text-[12px] font-semibold text-sun">
                    老库腾出 48.92 GB · 硬盘降回 69%
                  </div>
                </div>
              </div>
            </div>
          )}

          {scene === 2 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  31 个业务页面无缝提速，打开几乎秒出
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  同事照常上班、系统零停机切换；每天导数从 4 小时压到 16 分钟，查全店报表不用再转圈等。
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[12px] text-white/65">
                    <span>改之前 · 打开一次经营报表</span>
                    <span>要等 3～6 秒，人多就卡住</span>
                  </div>
                  <div className="h-7 overflow-hidden rounded-lg bg-white/8">
                    <div className="film-bar-slow h-full w-[62%] rounded-lg bg-white/30" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[12px]">
                    <span className="font-bold text-[#b3c2ff]">改之后 · 同样查全店数据</span>
                    <span className="font-bold text-sun">不到 0.1 秒出结果 ✓</span>
                  </div>
                  <div className="h-9 overflow-hidden rounded-xl bg-disc/15 p-1">
                    <div
                      className="film-bar-fill flex h-full w-full items-center justify-between rounded-lg bg-gradient-to-r from-[#2f4bf0] to-[#f2b31b] px-3.5 text-[12px] font-bold text-[#0e1015]"
                      style={{'--bar-delay': '60ms'} as React.CSSProperties}
                    >
                      <span>打开秒出（26–109 毫秒）</span>
                      <span>每天导数省时 93.4%（4 小时 → 16 分钟）</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {scene === 3 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-[23px] leading-tight font-black tracking-[-0.025em] sm:text-[32px]">
                  三本财务账逐笔对平，85 家店零误差
                </h3>
                <p className="mt-1.5 text-[13.5px] text-white/75 sm:text-[15px]">
                  按真实业务日核对订单、结算和发货三本账，30 / 30 / 25 家店铺全部对平，揪出旧系统少算的钱。
                </p>
              </div>

              <div className="grid items-center gap-5 md:grid-cols-[1fr_auto]">
                <div>
                  <div className="mb-2 text-[12px] text-white/65">
                    85 家店铺逐笔核对原始凭证 · 全部核平
                  </div>
                  <div className="grid grid-cols-17 gap-1.5 sm:max-w-[460px]">
                    {SHOPS.map((idx) => (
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
                  <div className="text-[11.5px] font-bold text-sun">揪出旧算法漏算差额</div>
                  <div className="mt-1 font-display text-[32px] leading-none font-black tabular-nums text-sun sm:text-[36px]">
                    ¥97,426.58
                  </div>
                  <div className="mt-2 text-[12px] font-medium text-[#b3c2ff]">
                    85 / 85 家店全部 0 误差 ✓
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Control Bar */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-3.5 text-[12px] font-semibold text-white hover:bg-white/15"
            >
              <span>{playing ? '❚❚ 暂停' : '▶ 继续播放'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenArch}
              className="pressable group inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-disc px-3.5 text-[12px] font-semibold text-white hover:brightness-110"
            >
              <span>看 5 层怎么搭的</span>
              <ArrowUpRightIcon className="size-3" />
            </button>
          </div>
          <span className="text-[11.5px] text-white/55">点击下面 4 步可随时切换</span>
        </div>
      </div>

      {/* Chapter Progress Bar */}
      <div className="h-1 w-full bg-white/10">
        <div
          key={`bar-${scene}-${runKey}`}
          className={`film-progress-run h-full w-full bg-gradient-to-r from-[#2f4bf0] to-[#f2b31b] ${
            playing ? '' : 'film-progress-paused'
          }`}
        />
      </div>

      {/* 4 Interactive Step Tabs */}
      <div className="grid grid-cols-2 divide-x divide-white/10 border-t border-white/10 bg-[#101524] md:grid-cols-4">
        {CHAPTERS.map((ch) => {
          const active = ch.id === scene;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => handleSelectScene(ch.id)}
              className={`cursor-pointer px-3.5 py-3 text-left transition-colors ${
                active ? 'bg-white/10 text-white' : 'text-white/55 hover:bg-white/5 hover:text-white/85'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10.5px]">
                <span className={active ? 'font-bold text-sun' : ''}>第 {ch.id + 1} 步</span>
                {active && <span className="size-1.5 rounded-full bg-sun" aria-hidden />}
              </div>
              <div className="mt-0.5 truncate text-[12.5px] font-semibold">{ch.title}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
