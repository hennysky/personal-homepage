import {useState} from 'react';
import {
  archiveItems,
  campaignMetrics,
  collabTiers,
  experiences,
  lakehouseLayers,
  person,
  workRules,
  type ProjectModalKey,
} from '../content';

export function PortfolioSections({
  onOpenArch,
  onOpenProject,
  onOpenWechat,
}: {
  onOpenArch: (layerId?: string) => void;
  onOpenProject: (key: ProjectModalKey) => void;
  onOpenWechat: () => void;
}) {
  const [copiedBottom, setCopiedBottom] = useState(false);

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
      {/* 01 · 代表战役 */}
      <section id="work" className="border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-disc">01</span>
              <span>生产实践 · HAINA ART 2026</span>
            </span>
            <span className="font-mono">PARQUET + DUCKDB</span>
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:items-start">
            <div>
              <h2 className="font-display text-[clamp(24px,2.9vw,40px)] leading-[1.15] font-black tracking-[-0.03em]">
                一个人推进 31 模块经营中台，
                <br />
                把快撑爆的旧库改顺了。
              </h2>
              <p className="mt-5 max-w-[540px] text-[15.5px] leading-[1.75] text-mute">
                原来多平台数据割裂、MySQL 事实表把磁盘顶到 94%、每天采集跑 4 小时还常报错。我边上班边自学 Parquet +
                DuckDB 轻量湖仓，重写采集调度，又把财务报表逐位对平。
              </p>

              {/* Interactive 5-layer mini architecture switcher */}
              <div className="mt-7">
                <div className="mb-2.5 flex items-center justify-between text-micro uppercase text-mute">
                  <span>湖仓 5 层脱敏架构 · 点击分层直达取舍</span>
                  <span className="font-mono">0 新增硬件</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lakehouseLayers.map((layer) => (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => onOpenArch(layer.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-field px-3.5 py-1.5 text-[12.5px] font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-disc hover:text-disc active:scale-95"
                    >
                      <span className="font-mono text-[10.5px] font-semibold text-disc">{layer.id}</span>
                      <span>{layer.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenArch('L5')}
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-disc px-6 text-ui font-semibold uppercase text-white transition-all hover:brightness-110 active:scale-95"
                >
                  展开 5 层架构详情 ↗
                </button>
                <button
                  type="button"
                  onClick={() => onOpenProject('haina')}
                  className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-field px-6 text-ui font-semibold uppercase text-ink transition-colors hover:border-ink active:scale-95"
                >
                  查看真实看板截图 ↗
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {campaignMetrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`rounded-2xl border bg-field p-5 transition-colors ${
                    m.accent ? 'border-disc/40 ring-1 ring-disc/10' : 'border-line'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`size-2 rounded-full ${
                          idx === 0 ? 'bg-disc' : idx === 1 ? 'bg-sun' : 'bg-ink'
                        }`}
                        aria-hidden
                      />
                      <span className="text-[13.5px] font-semibold text-ink">{m.label}</span>
                    </div>
                    <span className="rounded-full border border-line bg-page px-2.5 py-0.5 font-mono text-[11px] font-medium text-mute">
                      {m.beforeAfter}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
                    <span
                      className={`font-display text-[28px] leading-none font-black tracking-[-0.03em] tabular-nums ${
                        m.accent ? 'text-disc' : 'text-ink'
                      }`}
                    >
                      {m.value}
                    </span>
                    <span className="font-mono text-[11px] uppercase text-mute">VERIFIED PROD</span>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-mute">{m.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 · 造物与开源档案 */}
      <section id="projects" className="border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-24">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-disc">02</span>
              <span>造物与开源 · LIVING WORK</span>
            </span>
            <span className="font-mono">THINGS I BUILT</span>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr] lg:items-start">
            <div>
              <div className="font-display text-[clamp(44px,4.8vw,60px)] leading-none font-black tracking-[-0.03em]">
                做
              </div>
              <div className="mt-1 font-serif text-[26px] italic leading-tight text-mute">Things I Built</div>
              <p className="mt-3 text-[14.5px] leading-relaxed text-mute">
                下面这几样东西，都是为了解决真实工作与日常痛点做出来的。至今每天在跑，点开直接看真图或说明。
              </p>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {archiveItems.map((item) => {
                const inner = (
                  <div className="group flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-2 size-2 shrink-0 rounded-full transition-transform group-hover:scale-125 ${
                          item.hot ? 'bg-disc' : 'bg-sun'
                        }`}
                        aria-hidden
                      />
                      <div>
                        <div className="font-display text-[17px] font-bold tracking-[-0.01em] text-ink">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[13.5px] text-mute">{item.sub}</div>
                      </div>
                    </div>
                    <span className="shrink-0 pl-5 font-mono text-[12px] font-semibold text-disc transition-transform group-hover:translate-x-0.5 sm:pl-4">
                      {item.status}
                    </span>
                  </div>
                );

                if (item.modal) {
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => onOpenProject(item.modal!)}
                      className="block w-full cursor-pointer text-left transition-colors hover:bg-field/80 sm:px-3"
                    >
                      {inner}
                    </button>
                  );
                }

                return (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full text-left transition-colors hover:bg-field/80 sm:px-3"
                  >
                    {inner}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 03 · 7 年跨界履历 & 3 条 AI 工程铁律 */}
      <section id="track" className="border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-disc">03</span>
              <span>跨界底色与习惯 · TRACK RECORD</span>
            </span>
            <span className="font-mono">7 YEARS · 3 PIVOTS</span>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
            <div>
              <h2 className="font-display text-[clamp(26px,3.2vw,40px)] leading-[1.15] font-black tracking-[-0.03em]">
                6 家公司，3 次跨界，
                <br />
                先把业务看懂再用 AI。
              </h2>

              <div className="mt-8 divide-y divide-line border-t border-line">
                {experiences.map((exp) => (
                  <div key={exp.company} className="grid gap-2 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
                    <div className="font-mono text-[12px] font-medium tabular-nums text-mute">{exp.year}</div>
                    <div>
                      <div className="font-display text-[16px] font-bold">{exp.company}</div>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{exp.desc}</p>
                      {exp.modal && (
                        <button
                          type="button"
                          onClick={() => onOpenProject(exp.modal!)}
                          className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-line bg-field px-3 py-1 font-mono text-[11.5px] font-semibold text-disc transition-colors hover:border-disc"
                        >
                          {exp.modalLabel}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="rounded-3xl border border-line bg-field p-6 md:p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-page px-3 py-1 font-mono text-[10.5px] font-semibold uppercase text-disc">
                FIELD RULES · 反糊弄三条铁律
              </div>
              <h3 className="mt-3 font-display text-[21px] font-bold tracking-[-0.02em]">
                我不写代码，怎么敢让 AI 动<span className="marker">线上系统</span>？
              </h3>
              <p className="mt-1.5 text-[13.5px] text-mute">没什么玄学，全是踩过真实事故后立下的硬规矩。</p>

              <div className="mt-6 space-y-5">
                {workRules.map((rule) => (
                  <div key={rule.num} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                    <div className="font-mono text-[11px] font-semibold text-disc">{rule.num}</div>
                    <div className="mt-1 text-[14.5px] font-bold text-ink">{rule.title}</div>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-mute">{rule.body}</p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 04 · 合作方式 & 收尾 */}
      <section id="collab" className="border-t border-line px-[clamp(16px,2.4vw,36px)] py-20 md:py-28">
        <div className="mx-auto max-w-[1160px]">
          <div className="flex items-center justify-between text-micro font-medium uppercase text-mute">
            <span className="flex items-center gap-2">
              <span className="font-mono font-bold text-disc">04</span>
              <span>合作与直连 · ENGAGEMENT</span>
            </span>
            <span className="font-mono">ZHENGZHOU / REMOTE</span>
          </div>

          <h2 className="mt-6 font-display text-[clamp(28px,3.6vw,44px)] leading-[1.15] font-black tracking-[-0.03em]">
            AI 带来技术平权，我做<span className="marker">认知平权</span>。
          </h2>
          <p className="mt-4 max-w-[640px] text-[15.5px] leading-relaxed text-mute">
            把复杂的技术和业务拆成人人用得上的系统，这是 AI 时代产品经理该干、更该思考的事。如果你手头正缺一个能直接把烂摊子落地的人，下面三种方式都可以随时聊。
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {collabTiers.map((tier) => (
              <div
                key={tier.title}
                className={`flex flex-col justify-between rounded-3xl border p-6 md:p-7 transition-transform hover:-translate-y-0.5 ${
                  tier.featured
                    ? 'border-disc bg-field shadow-sm ring-1 ring-disc/25'
                    : 'border-line bg-field/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-disc">{tier.kicker}</span>
                    {tier.featured && (
                      <span className="rounded-full bg-disc px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                        优先
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-display text-[19px] font-bold">{tier.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-mute">{tier.desc}</p>
                </div>
                <ul className="mt-6 space-y-2 border-t border-line pt-4 text-[13px] text-ink">
                  {tier.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-disc" aria-hidden />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Direct conversion bar right at the end of the page */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-field p-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-display text-[17px] font-bold">直接发起沟通</div>
              <div className="mt-0.5 text-[13.5px] text-mute">
                全职远程 / 项目整包 / 口径诊断均可，先发一段现状描述就行。
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-disc px-5 text-ui font-semibold text-white transition-all hover:brightness-110 active:scale-95"
              >
                <span>{copiedBottom ? '✓ 已复制邮箱' : `复制邮箱 ${person.email}`}</span>
              </button>
              <button
                type="button"
                onClick={onOpenWechat}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-page px-5 text-ui font-semibold text-ink transition-colors hover:border-ink active:scale-95"
              >
                微信扫码
              </button>
              <a
                href={person.resume}
                download={person.resumeFilename}
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-page px-5 text-ui font-semibold text-ink transition-colors hover:border-ink active:scale-95"
              >
                简历 PDF ↓
              </a>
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
              <a href={person.resume} download={person.resumeFilename} className="transition-colors hover:text-ink">
                简历 PDF ↓
              </a>
              <a href={person.shelf} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                个人书柜 ↗
              </a>
              <button type="button" onClick={onOpenWechat} className="cursor-pointer transition-colors hover:text-ink">
                微信扫码
              </button>
              <a href={person.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                GitHub ↗
              </a>
              <a href={person.twitter} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                X ↗
              </a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}