import {useCallback, useRef, useState} from 'react';
import {person} from '../content';
import {CloseIcon} from './Icons';
import {NativeDialog} from './NativeDialog';

type VideoProps = {
  src: string;
  poster?: string;
  label?: string;
  title?: string;
  seconds?: number;
  onExplore?: (design: boolean) => void;
};

export function CareerVideo({src, poster, label = '看我的经历', title = '尹启钧的产品经历', seconds, onExplore}: VideoProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  const [ended, setEnded] = useState(false);
  const pending = useRef<(() => void) | null>(null);
  function explore(design: boolean) {
    pending.current = () => {
      if (onExplore) onExplore(design);
      else {
        const track = document.getElementById('track');
        track?.focus({preventScroll: true});
        track?.scrollIntoView();
      }
    };
    setOpen(false);
  }

  const dot = useRef<HTMLSpanElement>(null);
  const motion = useRef<Animation | null>(null);
  const transition = useCallback((dialog: HTMLDialogElement, closing: boolean) => {
    if (closing) player.current?.pause();
    const start = dot.current?.getBoundingClientRect();
    if (!start || !dialog.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const previous = motion.current;
    const current = previous?.playState === 'running' ? getComputedStyle(dialog).transform : 'none';
    previous?.cancel();
    const end = dialog.getBoundingClientRect();
    const x = start.x + start.width / 2 - end.x - end.width / 2;
    const y = start.y + start.height / 2 - end.y - end.height / 2;
    const origin = {transform: `translate(${x}px,${y}px) scale(${start.width/end.width},${start.height/end.height})`, opacity: .3};
    const frame = player.current?.parentElement;
    frame?.animate(
      [{borderRadius: '50%'}, {borderRadius: '16px'}],
      {duration: closing ? 230 : 260, direction: closing ? 'reverse' : 'normal', easing: 'ease-out'},
    );
    motion.current = dialog.animate(closing ? [{transform: current, opacity: 1}, origin] : [
      origin, {transform: 'scale(1.012)', opacity: 1, offset: .8}, {transform: 'none', opacity: 1},
    ], {duration: closing ? 230 : 420, easing: closing ? 'cubic-bezier(.55,0,.9,.54)' : 'cubic-bezier(.2,.8,.24,1)'});
    return motion.current;
  }, []);

  function play() {
    const video = player.current;
    if (!video) return;
    setOpen(true);
    setFailed(false);
    setEnded(false);
    // Keep playback in the click gesture. Native controls remain available if blocked.
    video.src = src;
    void video.play().catch(() => {
      if (video.error) setFailed(true);
    });
  }

  function close() {
    const video = player.current;
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    setOpen(false);
    if (pending.current) pending.current();
    else trigger.current?.focus({preventScroll: true});
    pending.current = null;
  }

  return (
    <div>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label={`${poster ? '播放' + title : label}${seconds ? '，' + seconds + ' 秒' : ''}`}
        onClick={play}
        className={poster
          ? 'group relative isolate flex aspect-video w-full cursor-pointer items-end overflow-hidden rounded-2xl bg-black text-white'
          : 'pressable group flex min-h-11 cursor-pointer items-center rounded-full text-[15px] font-semibold text-accent'}
      >
        {poster && (
          <img
            src={poster} alt="" width={1152} height={648} loading="lazy" decoding="async"
            className="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
          />
        )}
        <span className={`flex items-center gap-2.5 ${poster ? 'w-full bg-linear-to-t from-black/85 to-transparent px-4 pt-12 pb-4 text-base font-semibold md:px-6 md:pb-6 md:text-lg' : ''}`}>
          <span ref={dot} className={`grid place-items-center rounded-full transition-transform group-hover:scale-105 ${poster ? 'size-9 bg-white text-black' : 'size-7 bg-disc text-white'}`}>
            <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
              <path d="M4 2.5a.8.8 0 0 1 1.2-.7l9 5.5a.8.8 0 0 1 0 1.4l-9 5.5a.8.8 0 0 1-1.2-.7z" />
            </svg>
          </span>
          {label}
          {seconds && <span className={`font-mono text-[13px] font-medium ${poster ? 'ml-auto' : 'text-body'}`}>0:{seconds}</span>}
        </span>
      </button>
      <NativeDialog
        open={open}
        transition={transition}
        onClose={close}
        ariaLabel={title}
        className="career-video w-[min(960px,94vw,140svh)]"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="flex h-11 cursor-pointer items-center gap-1.5 px-2 text-sm font-medium text-white"
          >
            关闭 <CloseIcon />
          </button>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-disc shadow-2xl">
          <video
            ref={player}
            aria-label={title}
            className="block aspect-video w-full"
            controls
            playsInline
            preload="none"
            onPlay={() => setEnded(false)}
            onEnded={() => setEnded(true)}
            onError={() => setFailed(true)}
          />
          {failed && (
            <div role="alert" className="absolute inset-0 grid place-content-center justify-items-center gap-3 bg-page text-base">
              视频加载失败
              <button type="button" onClick={play} className="cursor-pointer rounded-full bg-disc px-5 py-3 text-white">
                重新播放
              </button>
            </div>
          )}
        </div>
        {ended && <div className="mt-3 flex flex-wrap justify-center gap-3 text-sm font-semibold text-white">
          <button className="cursor-pointer rounded-full bg-disc px-4 py-3" onClick={() => explore(false)}>
            {onExplore ? '亲手查一次库存' : '查看工作履历'}
          </button>
          {onExplore ? <button className="cursor-pointer rounded-full bg-black/60 px-4 py-3" onClick={() => explore(true)}>查看系统设计</button>
            : <a className="rounded-full bg-black/60 px-4 py-3" href={person.resume} download={person.resumeFilename}>下载简历 ↓</a>}
        </div>}
      </NativeDialog>
    </div>
  );
}
