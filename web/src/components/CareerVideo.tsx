import {useRef, useState} from 'react';
import {CloseIcon} from './Icons';
import {NativeDialog} from './NativeDialog';

export function CareerVideo({src}: {src: string}) {
  const trigger = useRef<HTMLButtonElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);

  function play() {
    const video = player.current;
    if (!video) return;
    setOpen(true);
    setFailed(false);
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
    trigger.current?.focus({preventScroll: true});
  }

  return (
    <div>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label="看我的经历，48 秒"
        onClick={play}
        className="pressable group flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full text-[15px] font-semibold text-accent"
      >
        <span className="grid size-7 place-items-center rounded-full bg-disc text-white transition-transform group-hover:scale-105">
          <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
            <path d="M4 2.5a.8.8 0 0 1 1.2-.7l9 5.5a.8.8 0 0 1 0 1.4l-9 5.5a.8.8 0 0 1-1.2-.7z" />
          </svg>
        </span>
        看我的经历
        <span className="font-mono text-[13px] font-medium text-body">0:48</span>
      </button>
      <NativeDialog
        open={open}
        onClose={close}
        ariaLabel="尹启钧的产品经历"
        className="career-video w-[min(960px,94vw,140svh)]"
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={event => event.currentTarget.closest('dialog')?.close()}
            className="flex h-11 cursor-pointer items-center gap-1.5 px-2 text-sm font-medium text-white"
          >
            关闭 <CloseIcon />
          </button>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl">
          <video
            ref={player}
            aria-label="从土木转行到用 AI 做经营系统"
            className="block aspect-video w-full"
            controls
            playsInline
            preload="none"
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
      </NativeDialog>
    </div>
  );
}
