import {useCallback, useRef, useState} from 'react';
import {bio, faces, navLinks, person, press, type ProjectModalKey} from './content';
import {FaceCanvas, type FaceActionSignal, type Mood} from './face/FaceCanvas';
import {useFitHeadline, useTheme} from './hooks';
import {ArchModal, ProjectModal, WechatModal} from './components/Modals';
import {PortfolioSections} from './components/PortfolioSections';

const DISC = '#2f4bf0';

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
    <header className="relative z-40 flex items-center justify-between gap-4 px-[clamp(16px,2.4vw,36px)] pt-[clamp(14px,2.4vh,24px)]">
      <a href="#" className="flex items-center gap-2.5 font-display text-[15px] font-bold tracking-[-0.01em]">
        <span className="relative size-8 overflow-hidden rounded-full bg-disc">
          <img src={faces.base.src} alt="" className="absolute top-[-2%] left-[-30%] w-[160%] max-w-none" />
        </span>
        <span>{person.handle}</span>
      </a>

      <nav aria-label="Main" className="flex items-center gap-1 sm:gap-1.5">
        <div className="mr-1 hidden items-center gap-1 md:flex">
          {navLinks.map((l) =>
            l.external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full px-3 py-1.5 text-ui font-semibold text-mute transition-colors hover:bg-line hover:text-ink"
              >
                {l.label}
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

        <span className="mr-1 hidden h-4 w-px bg-line md:inline-block" aria-hidden />

        <a
          href={person.twitter}
          target="_blank"
          rel="noreferrer"
          aria-label="X (Twitter)"
          title="X / Twitter (@ynqjn25283)"
          className="flex size-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-line"
        >
          <svg viewBox="0 0 24 24" className="size-[16px]" fill="currentColor" aria-hidden>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>

        <a
          href={person.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          title="GitHub (hennysky)"
          className="flex size-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-line"
        >
          <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        </a>

        <button
          type="button"
          onClick={onOpenWechat}
          aria-label="WeChat"
          title="微信扫码联系"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-line"
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
            <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email"
          title={copied ? '已复制邮箱：yinqijun@aliyun.com' : `复制邮箱 (${person.email})`}
          className={`relative flex h-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-line ${
            copied ? 'gap-1 bg-line px-3 text-disc' : 'w-9 text-ink'
          }`}
        >
          {copied ? (
            <>
              <svg
                viewBox="0 0 24 24"
                className="size-[15px]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className="font-mono text-[11px] font-semibold">已复制</span>
            </>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="size-[17px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={onToggle}
          aria-pressed={dark}
          aria-label="Dark mode"
          className="ml-1.5 flex h-7 w-12 cursor-pointer items-center rounded-full bg-sun p-1"
        >
          <span
            className={`size-5 rounded-full bg-ink transition-transform duration-300 ${dark ? 'translate-x-5' : ''}`}
          />
        </button>
      </nav>
    </header>
  );
}

function HeroActions({onOpenArch}: {onOpenArch: () => void}) {
  return (
    <div className="w-full max-w-[380px]">
      <div className="mb-2.5 text-micro font-medium uppercase text-mute">直达核心资料</div>
      <div className="flex flex-wrap gap-2">
        <a
          href={person.resume}
          download={person.resumeFilename}
          className="inline-flex h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-disc px-5 text-ui font-semibold uppercase text-white transition-all hover:brightness-110 active:scale-95"
        >
          下载简历 PDF ↓
        </a>
        <button
          type="button"
          onClick={onOpenArch}
          className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-line bg-field px-5 text-ui font-semibold uppercase text-ink transition-colors hover:border-ink active:scale-95"
        >
          湖仓架构图 ↗
        </button>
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
      <div className="flex items-center justify-between gap-2 text-micro uppercase">
        <div className="flex items-center gap-2">
          <span className="text-mute">Current mood</span>
          <button
            type="button"
            onClick={() => onNapToggle(!sleepy)}
            className={`cursor-pointer rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.04em] transition-colors active:scale-95 ${
              sleepy
                ? 'border-disc/40 bg-disc/10 text-disc'
                : 'border-line bg-field text-mute hover:border-ink/40 hover:text-ink'
            }`}
            title={sleepy ? '点击戳醒他' : '发呆 10 秒也会自动打盹，点此立即体验'}
          >
            {sleepy ? '戳醒他 ⚡' : '打个盹 zZz'}
          </button>
        </div>
        <span className="font-display text-[15px] font-bold tracking-[-0.01em] normal-case">{faces[mood.face].mood}</span>
      </div>
      <div>
        <div className="mb-1.5 flex justify-between text-micro uppercase text-mute">
          <span>Patience</span>
          <span className="tabular-nums">{p}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full transition-[width] duration-150"
            style={{width: `${p}%`, background: `color-mix(in oklab, var(--disc) ${p}%, var(--warn))`}}
          />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [dark, toggle] = useTheme();
  const [wechatOpen, setWechatOpen] = useState(false);
  const [archLayerId, setArchLayerId] = useState<string | null>(null);
  const [projectKey, setProjectKey] = useState<ProjectModalKey | null>(null);
  const title = useFitHeadline<HTMLHeadingElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const [mood, setMood] = useState<Mood>({face: 'base', patience: 100, pulls: 0});
  const [actionSignal, setActionSignal] = useState<FaceActionSignal>(null);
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
      {/* First-screen Otis-style interactive stretchable-face Hero */}
      <div className="flex min-h-[100svh] flex-col overflow-x-clip">
        <Header dark={dark} onToggle={toggle} onOpenWechat={() => setWechatOpen(true)} />

        <main className="relative isolate flex flex-1 flex-col px-[clamp(16px,2.4vw,36px)] pt-[clamp(20px,5vh,56px)] text-center">
          <h1 ref={title} className="headline relative z-0 inline-block text-[21vw] md:whitespace-nowrap">
            <span className="block md:inline">Hey, I’m </span>
            <span className="marker">{person.name}</span>
          </h1>

          <div className="relative grid flex-1 grid-cols-1 items-end gap-x-8 gap-y-8 text-left md:grid-cols-[1fr_auto_1fr]">
            <div ref={stageRef} className="stage relative mx-auto aspect-square w-full max-w-[440px] md:order-2 md:w-[min(46vw,78svh)] md:max-w-none">
              <p
                className={`hint absolute top-[10%] right-1 rotate-6 font-serif text-[clamp(16px,1.5vw,22px)] italic md:top-[24%] md:right-[-8%] ${
                  showHint ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                {sleepy ? 'zZz · wake me' : 'pull my face'}
                <svg viewBox="0 0 60 40" className="ml-6 block h-8 w-12 -scale-x-100" fill="none" aria-hidden>
                  <path d="M4 4c18 2 34 12 44 30" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M40 31l8 4 1-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>

            <div className="relative z-10 max-w-[380px] space-y-3 pb-[clamp(20px,5vh,48px)] text-lede md:order-1">
              {bio.map((b, i) => (
                <p key={i} className={i === 0 ? 'font-display text-[1.25em] font-bold tracking-[-0.015em]' : 'text-mute'}>
                  {b}
                </p>
              ))}
            </div>

            <div className="relative z-10 flex flex-col gap-7 pb-[clamp(20px,5vh,48px)] md:order-3 md:items-end">
              <MoodMeter mood={mood} onNapToggle={handleNapToggle} />
              <HeroActions onOpenArch={() => setArchLayerId('L5')} />
            </div>
          </div>

          <FaceCanvas stageRef={stageRef} discColor={DISC} onMood={onMood} actionSignal={actionSignal} />
        </main>

        <div className="relative z-10 border-t border-line px-[clamp(16px,2.4vw,36px)] py-5">
          <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-mute">
            <li className="text-micro font-medium uppercase">Built &amp; shipped</li>
            {press.map((p) => (
              <li key={p.name}>
                <button
                  type="button"
                  onClick={() => handlePressClick(p.action)}
                  className={`cursor-pointer text-wordmark transition-colors hover:text-ink ${p.font}`}
                >
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Below-the-fold full portfolio sections */}
      <PortfolioSections
        onOpenArch={(id) => setArchLayerId(id ?? 'L5')}
        onOpenProject={(k) => setProjectKey(k)}
        onOpenWechat={() => setWechatOpen(true)}
      />

      <WechatModal open={wechatOpen} onClose={() => setWechatOpen(false)} />
      <ArchModal
        open={archLayerId !== null}
        initialLayerId={archLayerId ?? 'L5'}
        onClose={() => setArchLayerId(null)}
      />
      <ProjectModal modalKey={projectKey} onClose={() => setProjectKey(null)} />
    </div>
  );
}