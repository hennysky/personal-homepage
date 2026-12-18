import {Suspense, lazy, useEffect, useCallback, useRef, useState} from 'react';
import {
  bio,
  faces,
  navLinks,
  person,
  press,
  type LakehouseLayer,
  type ProjectModalKey,
} from './content';
import {FaceCanvas, type FaceActionSignal, type Mood} from './face/FaceCanvas';
import {useActiveSection, useFitHeadline, useReadingLabel, useScrolledPast, useTheme} from './hooks';
import {PortfolioSections} from './components/PortfolioSections';
import {CareerVideo} from './components/CareerVideo';

const ArchModal = lazy(() => import('./components/ArchModal').then((m) => ({default: m.ArchModal})));
const HoloCardModal = lazy(() =>
  import('./components/HoloCardModal').then((m) => ({default: m.HoloCardModal})),
);
const ProjectModal = lazy(() =>
  import('./components/Modals').then((m) => ({default: m.ProjectModal})),
);
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  CheckIcon,
  FlipIcon,
  GitHubIcon,
  MailIcon,
  WeChatIcon,
  XLogoIcon,
} from './components/Icons';

const DISC = '#2f4bf0';
const chapterFaces: Record<string, string> = {
  work: faces.l_right.src,
  projects: faces.x_tongue.src,
  track: faces.l_left.src,
  collab: faces.base.src,
};
const SECTION_IDS = ['work', 'projects', 'track', 'collab'] as const;

function Header({
  dark,
  onToggle,
  onOpenWechat,
}: {
  dark: boolean;
  onToggle: () => void;
  onOpenWechat: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <header className="relative z-40 flex items-center justify-between gap-1 sm:gap-4 px-[clamp(16px,2.4vw,36px)] pt-[clamp(14px,2.4vh,24px)]">
      <a
        href="#"
        className="group flex items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.015em]"
      >
        <span className="relative size-8 overflow-hidden rounded-full bg-disc ring-1 ring-line transition-transform duration-200 group-hover:scale-105">
          <img
            src={faces.base.src}
            alt=""
            className="absolute top-[-2%] left-[-30%] w-[160%] max-w-none"
          />
        </span>
        <span className="flex items-baseline gap-1.5">
          <span>{person.name}</span>
          <span className="hidden font-sans text-[13px] font-medium text-mute sm:inline">
            · {person.fullName}
          </span>
        </span>
      </a>

      <nav aria-label="主导航" className="flex items-center gap-1 sm:gap-1.5">
        <div className="mr-1 hidden items-center gap-0.5 lg:flex">
          {navLinks.map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-ui font-semibold text-mute transition-colors hover:bg-line hover:text-ink"
              >
                <span>{l.label}</span>
                <ArrowUpRightIcon className="size-3 opacity-70" />
              </a>
            ) : (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-3 py-1.5 text-ui font-semibold text-mute transition-colors hover:bg-line hover:text-ink"
              >
                {l.label}
              </a>
            ),
          )}
        </div>

        <span className="mr-1 hidden h-4 w-px bg-line lg:inline-block" aria-hidden />

        <a
          href={person.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label="X (Twitter)"
          title={`X / Twitter (${person.handle})`}
          className="pressable flex size-9 items-center justify-center rounded-full text-ink hover:bg-line"
        >
          <XLogoIcon />
        </a>

        <a
          href={person.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title={`GitHub (${person.githubHandle})`}
          className="pressable flex size-9 items-center justify-center rounded-full text-ink hover:bg-line"
        >
          <GitHubIcon />
        </a>

        <button
          type="button"
          onClick={onOpenWechat}
          aria-label="打开微信名片"
          title="微信扫码联系"
          className="pressable flex size-9 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-line"
        >
          <WeChatIcon />
        </button>

        <button
          type="button"
          onClick={copyEmail}
          aria-label="复制邮箱"
          title={copied ? `已复制邮箱：${person.email}` : `复制邮箱 (${person.email})`}
          className={`pressable relative flex h-9 cursor-pointer items-center justify-center rounded-full hover:bg-line ${
            copied ? 'gap-1 bg-line px-3 text-accent-on-tint' : 'w-9 text-ink'
          }`}
        >
          {copied ? (
            <>
              <CheckIcon className="size-3.5" />
              <span className="font-mono text-[11px] font-semibold">已复制</span>
            </>
          ) : (
            <MailIcon />
          )}
        </button>

        <SkySwitch dark={dark} toggle={onToggle} />
      </nav>
    </header>
  );
}

function SkySwitch({dark, toggle}: {dark: boolean; toggle: () => void}) {
  return (
    <button className="sky-switch" aria-pressed={dark} aria-label="深色模式" onClick={toggle}>
      <span />
    </button>
  );
}

function FloatingCapsuleNav({
  visible,
  activeSection,
  dark,
  onToggle,
  onOpenWechat,
}: {
  visible: boolean;
  activeSection: string;
  dark: boolean;
  onToggle: () => void;
  onOpenWechat: () => void;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = navLinks.find(link => link.sectionId === activeSection);
  const reading = useReadingLabel(activeSection);
  const label = open ? '导航' : reading || (activeSection === 'work' ? '海纳艺术' :
    activeSection === 'track' ? '2019 年至今' : current?.label ?? '菜单');
  const portrait = open ? faces.x_smug.src : chapterFaces[activeSection] ?? (dark ? faces.x_sleepy.src : faces.base.src);
  const closeMenu = () => {
    setOpen(false);
    trigger.current?.focus({preventScroll: true});
  };
  useEffect(() => {
    if (!visible) setOpen(false);
  }, [visible]);

  return (
    <div inert={!visible} className="fixed inset-x-0 top-4 z-40 pointer-events-none"
      onKeyDown={event => {
        if (event.key === 'Escape') {
          closeMenu();
        }
      }}>
      <div className="depth" data-open={open} onClick={closeMenu} />
      <nav aria-label="悬浮快捷导航" data-open={open} data-visible={visible}
        className="liquid-capsule capsule"
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}>
        <div className="capsule-row flex items-center gap-2 px-2">
          <a href="#" onClick={() => setOpen(false)}>
            <span className="capsule-face" role="img" aria-label="回到顶部">
              <img key={portrait} src={portrait} alt="" />
            </span>
          </a>
          <button ref={trigger} className="flex h-11 min-w-0 flex-auto items-center gap-4 px-4 text-sm font-semibold cursor-pointer"
            aria-controls="quick-links" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="min-w-0 overflow-hidden"><span className="capsule-label block truncate" key={label}>{label}</span></span>
            <span className="menu-lines" aria-hidden />
          </button>
          {activeSection === 'collab' && !open && (
            <button type="button" onClick={onOpenWechat} aria-label="微信联系"
              className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-disc text-white">
              <WeChatIcon />
            </button>
          )}
          <SkySwitch dark={dark} toggle={onToggle} />
        </div>
        <div id="quick-links" inert={!open} onClick={() => setOpen(false)}>
          {navLinks.map((link, i) => (
            <a key={link.href} href={link.href} target={link.external ? '_blank' : undefined}
              rel="noopener noreferrer" aria-current={link === current ? 'location' : undefined}
              style={{transitionDelay: open ? 65 + i * 28 + 'ms' : '0ms'}}>
              {link.label}<span>{link.external ? '↗' : link === current ? '●' : link.sectionId && '0' + (i + 1)}</span>
            </a>
          ))}
          <a href={person.resume} download={person.resumeFilename}>下载简历<span>↓</span></a>
          <button onClick={() => {
            // The menu item becomes inert on close. Give the dialog a stable return target.
            closeMenu();
            onOpenWechat();
          }}>微信名片<WeChatIcon className="size-4" /></button>
        </div>
      </nav>
    </div>
  );
}

function HeroActions({
  onOpenArch,
  onOpenWechat,
}: {
  onOpenArch: () => void;
  onOpenWechat: () => void;
}) {
  const [cardTilt, setCardTilt] = useState({rx: 0, ry: 0, mx: 50, my: 50, on: false});

  return (
    <div className="hero-actions w-full max-w-[380px] space-y-2.5">
      {/* First-screen Interactive 3D Layered Holographic WeChat Card Entry */}
      <div className="holo-scene">
        <button
          type="button"
          onClick={onOpenWechat}
          onPointerMove={(e) => {
            if (e.pointerType !== 'mouse') return;
            const r = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            setCardTilt({
              rx: (0.5 - py) * 14,
              ry: (px - 0.5) * 16,
              mx: px * 100,
              my: py * 100,
              on: true,
            });
          }}
          onPointerLeave={() => setCardTilt({rx: 0, ry: 0, mx: 50, my: 50, on: false})}
          style={{
            transform: cardTilt.on
              ? `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg) scale(1.015)`
              : 'rotateX(0deg) rotateY(0deg) scale(1)',
            transition: cardTilt.on ? 'transform 80ms linear' : 'transform 360ms var(--ease-out)',
            transformStyle: 'preserve-3d',
          }}
          className="holo-mini-card group relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-sun/45 bg-[#111522] px-3.5 py-3 text-left text-white shadow-[0_14px_30px_-14px_rgba(47,75,240,0.45)]"
        >
          <div
            className="holo-foil pointer-events-none absolute inset-0 z-10 rounded-2xl"
            style={
              {
                '--mx': `${cardTilt.mx}%`,
                '--my': `${cardTilt.my}%`,
                '--foil-opacity': cardTilt.on ? 0.72 : 0.34,
              } as React.CSSProperties
            }
          />
          <div
            className="relative z-20 flex items-center gap-3"
            style={{transform: 'translateZ(18px)'}}
          >
            <span className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-disc ring-2 ring-sun/85 shadow-md">
              <img
                src={faces.base.src}
                alt=""
                className="h-full w-full scale-120 object-cover object-top"
              />
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-[14.5px] font-bold tracking-[-0.01em] text-white">
                  个人名片
                </span>
                <span className="card-tag rounded-full border border-sun/50 bg-sun/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-sun">
                  加我微信
                </span>
              </div>
              <div className="mt-0.5 text-[11.5px] text-white/75">
                翻面查看微信二维码
              </div>
            </div>
          </div>
          <span
            className="relative z-20 inline-flex shrink-0 items-center gap-1 rounded-full bg-sun px-2.5 py-1 font-mono text-[11px] font-bold text-[#12141b] transition-transform duration-200 group-hover:scale-105"
            style={{transform: 'translateZ(24px)'}}
          >
            <FlipIcon className="size-3" />
            <span>打开</span>
          </span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onOpenArch}
          className="pressable group inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-field px-4 text-ui font-semibold text-ink hover:border-disc hover:text-accent"
        >
          <span>看 5 层系统拆解</span>
          <ArrowUpRightIcon className="size-3.5" />
        </button>
        <a
          href={person.resume}
          download={person.resumeFilename}
          className="pressable group inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-line-strong bg-page/60 px-4 text-ui font-semibold text-ink hover:border-ink hover:bg-field"
        >
          <span>简历 PDF</span>
          <ArrowDownIcon className="size-3.5" />
        </a>
      </div>
    </div>
  );
}

function MoodMeter({
  mood,
  onNapToggle,
}: {
  mood: Mood;
  onNapToggle: (toSleep: boolean) => void;
}) {
  const p = mood.patience;
  const sleepy = mood.face === 'x_sleepy';
  return (
    <div className="w-full max-w-[380px] space-y-3" aria-live="polite">
      <div className="flex items-center justify-between gap-2 text-[12px]">
        <div className="flex items-center gap-2">
          <span className="text-mute">当前状态</span>
          <button
            type="button"
            onClick={() => onNapToggle(!sleepy)}
            className={`pressable cursor-pointer rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.03em] ${
              sleepy
                ? 'border-disc/40 bg-disc/10 text-accent-on-tint'
                : 'border-line bg-field/80 text-mute hover:border-ink/40 hover:text-ink'
            }`}
            title={sleepy ? '点击戳醒他' : '发呆 10 秒也会自动打盹，点此立即体验'}
          >
            {sleepy ? '戳醒他 ⚡' : '打个盹 zZz'}
          </button>
        </div>
        <span className="font-display text-[15px] font-bold tracking-[-0.01em] normal-case">
          {faces[mood.face].mood}
        </span>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-[12px] text-mute">
          <span>耐心值</span>
          <span className="font-mono tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full origin-left rounded-full transition-[transform,background-color] duration-200"
            style={{
              transform: `scaleX(${p / 100})`,
              background: `color-mix(in oklab, var(--disc) ${p}%, var(--warn))`,
              transitionTimingFunction: 'var(--ease-out)',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [dark, toggle] = useTheme();
  const [wechatOpen, setWechatOpen] = useState(false);
  const [archLayerId, setArchLayerId] = useState<LakehouseLayer['id'] | null>(null);
  const [projectKey, setProjectKey] = useState<ProjectModalKey | null>(null);
  const title = useFitHeadline<HTMLHeadingElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>({face: 'base', patience: 100, pulls: 0});
  const [actionSignal, setActionSignal] = useState<FaceActionSignal>(null);
  const scrolledPastHero = useScrolledPast(560);
  const returning = useRef(false);
  useEffect(() => {
    if (!scrolledPastHero && returning.current) {
      returning.current = false;
      setActionSignal(prev => ({type: 'hello', seq: (prev?.seq ?? 0) + 1}));
    }
  }, [scrolledPastHero]);
  const activeSection = useActiveSection(SECTION_IDS);

  const onMood = useCallback((m: Mood) => setMood(m), []);

  const handleNapToggle = useCallback((toSleep: boolean) => {
    setActionSignal((prev) => ({type: toSleep ? 'sleep' : 'wake', seq: (prev?.seq ?? 0) + 1}));
  }, []);

  const handlePressClick = (action: (typeof press)[number]['action']) => {
    if (action === 'arch') {
      setArchLayerId('L5');
    } else if (action === 'dshnotch' || action === 'skills' || action === 'audit') {
      setProjectKey(action);
    } else if (action === 'collab') {
      document.getElementById('collab')?.scrollIntoView({behavior: 'smooth'});
    } else if (action === 'mopet') {
      window.open(person.mopet, '_blank', 'noopener,noreferrer');
    } else if (action === 'shelf') {
      window.open(person.shelf, '_blank', 'noopener,noreferrer');
    }
  };

  const sleepy = mood.face === 'x_sleepy';
  const showHint = !mood.pulls || sleepy;

  return (
    <div className="bg-page text-ink">
      <FloatingCapsuleNav
        visible={scrolledPastHero}
        activeSection={activeSection}
        dark={dark}
        onToggle={toggle}
        onOpenWechat={() => setWechatOpen(true)}
      />

      {/* First-screen Otis-style interactive stretchable-face Hero */}
      <div className="flex min-h-[100svh] flex-col overflow-x-clip">
        <Header dark={dark} onToggle={toggle} onOpenWechat={() => setWechatOpen(true)} />

        <main className="home-hero relative isolate flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(20px,5vh,52px)] text-center">
          <h1
            ref={title}
            className="headline hero-lead relative z-0 inline-block w-fit self-center text-[21vw] md:whitespace-nowrap"
          >
            <span className="block md:inline">Hey, I’m </span>
            <span className="marker hero-marker-sweep">{person.name}</span>
          </h1>

          <div className="hero-grid relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
            <div
              ref={stageRef}
              className="stage relative mx-auto aspect-square w-full max-w-[440px] md:order-2 md:w-[min(46vw,78svh)] md:max-w-none"
            >
              <p
                className={`hint absolute top-[10%] right-1 rotate-6 font-serif text-[clamp(16px,1.5vw,22px)] italic md:top-[24%] md:right-[-8%] ${
                  showHint ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                {sleepy ? '点我叫醒' : '捏捏看'}
                <svg
                  viewBox="0 0 60 40"
                  className="ml-6 block h-8 w-12 -scale-x-100"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M4 4c18 2 34 12 44 30"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M40 31l8 4 1-9"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </p>
            </div>

            <div className="hero-support-left relative z-10 max-w-[360px] space-y-2.5 md:pb-[clamp(20px,5vh,48px)] text-lede md:order-1">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-mute">
                <span className="live-dot size-1.5 rounded-full bg-disc text-disc" aria-hidden />
                <span>{person.role}</span>
              </div>
              {bio.map((b, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? 'font-display text-[1.28em] font-bold tracking-[-0.02em] text-ink'
                      : 'text-body'
                  }
                >
                  {b}
                </p>
              ))}
              <CareerVideo src={person.careerVideo} seconds={48} />
            </div>

            <div className="hero-support-right relative z-10 flex flex-col-reverse gap-5 md:flex-col pb-[clamp(20px,5vh,48px)] md:order-3 md:items-end">
              <MoodMeter mood={mood} onNapToggle={handleNapToggle} />
              <HeroActions
                onOpenArch={() => setArchLayerId('L5')}
                onOpenWechat={() => setWechatOpen(true)}
              />
            </div>
          </div>

          <FaceCanvas
            stageRef={stageRef}
            discColor={DISC}
            onMood={onMood}
            actionSignal={actionSignal}
          />
        </main>

        <div className="hero-press relative z-10 border-t border-line px-[clamp(16px,2.4vw,36px)] py-4">
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5">
            <ul className="flex flex-1 flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-mute">
              <li className="text-[12px] font-semibold text-mute">做过的事</li>
              {press.map((p) => (
                <li key={p.name}>
                  <button
                    type="button"
                    onClick={() => handlePressClick(p.action)}
                    className={`group relative inline-flex cursor-pointer items-baseline text-wordmark transition-colors hover:text-ink ${p.font}`}
                  >
                    <span>{p.name}</span>
                    <span className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-field px-1.5 py-0.5 font-mono text-[11px] font-semibold not-italic tracking-normal text-accent opacity-0 shadow-xs ring-1 ring-line transition-all duration-180 group-hover:translate-y-0 group-hover:opacity-100">
                      {p.hint}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <a
              href="#work"
              className="group hidden items-center gap-1.5 border-l border-line pl-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-mute transition-colors hover:text-ink xl:inline-flex"
            >
              <span>项目详情</span>
              <ArrowDownIcon className="size-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Below-the-fold full portfolio sections */}
      <PortfolioSections
        onReturnHome={() => { returning.current = true; }}
        onOpenArch={(id) => setArchLayerId(id ?? 'L5')}
        onOpenProject={(k) => setProjectKey(k)}
        onOpenWechat={() => setWechatOpen(true)}
      />

      <Suspense fallback={null}>
        {wechatOpen && <HoloCardModal open={wechatOpen} onClose={() => setWechatOpen(false)} />}
        {archLayerId !== null && (
          <ArchModal
            open={archLayerId !== null}
            initialLayerId={archLayerId ?? 'L5'}
            onClose={() => setArchLayerId(null)}
          />
        )}
        {projectKey !== null && (
          <ProjectModal modalKey={projectKey} onClose={() => setProjectKey(null)} />
        )}
      </Suspense>
    </div>
  );
}
