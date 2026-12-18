import {useEffect, useId, useState} from 'react';
import {projectModals, type ProjectModalKey} from '../content';
import {NativeDialog} from './NativeDialog';
import {ArrowRightIcon, ArrowUpRightIcon, CloseIcon, ZoomInIcon} from './Icons';

export function ProjectModal({
  modalKey,
  onClose,
}: {
  modalKey: ProjectModalKey | null;
  onClose: () => void;
}) {
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [fit, setFit] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const data = modalKey ? projectModals[modalKey] : null;
  const images = data?.images ?? [];

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [modalKey]);

  useEffect(() => {
    if (!modalKey || images.length <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalKey, images.length]);

  const currentImage = images[activeIndex] ?? images[0];

  return (
    <>
      <NativeDialog
        open={Boolean(modalKey)}
        onClose={onClose}
        labelledBy={titleId}
        className="w-[min(840px,calc(100vw-24px))]"
      >
        {data && (
          <div className="max-h-[90svh] overflow-y-auto rounded-[28px] border border-line-strong bg-page p-6 text-ink shadow-2xl md:p-9">
            <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-[13px] font-semibold text-accent">{data.note}</p>
                <h1
                  id={titleId}
                  className="mt-1.5 font-display text-[22px] leading-tight font-black tracking-[-0.02em] md:text-[28px]"
                >
                  {data.title}
                </h1>
              </div>
              <button
                type="button"
                autoFocus
                onClick={event => event.currentTarget.closest('dialog')?.close()}
                aria-label="关闭作品详情"
                className="pressable flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-mute hover:border-ink hover:text-ink"
              >
                <CloseIcon />
              </button>
            </div>

            <p className="mt-5 text-[15.5px] leading-[1.75] text-body">{data.desc}</p>

            {/* Key Stats Strip */}
            {data.stats && data.stats.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {data.stats.map((st) => (
                  <div key={st.label} className="rounded-xl border border-line bg-field px-4 py-3">
                    <div className="text-[12.5px] text-mute">{st.label}</div>
                    <div className="mt-1 font-display text-[18px] font-extrabold text-ink">{st.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Flipbook / Lightbox Gallery */}
            {currentImage && (
              <div className="mt-5">
                <div className="group relative overflow-hidden rounded-2xl border border-line bg-field p-2.5">
                  <button
                    type="button"
                    onClick={() => {setFit(false); setLightboxOpen(true);}}
                    className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl bg-page/50 text-left"
                    title="点击放大查看细节"
                  >
                    <img
                      src={currentImage.src}
                      alt={currentImage.caption}
                      className={`max-h-[420px] w-full rounded-xl ${modalKey === 'haina' || modalKey === 'audit' ? 'object-cover object-top' : 'object-contain'}`}
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 font-mono text-[11px] font-medium text-page backdrop-blur-sm">
                      <ZoomInIcon className="size-3.5" />
                      <span>放大看细节</span>
                    </span>
                  </button>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                    <span className="text-[13.5px] text-mute">{currentImage.caption}</span>
                    {images.length > 1 && (
                      <div className="flex items-center gap-2 text-[12.5px]">
                        <button
                          type="button"
                          onClick={() => setActiveIndex((i) => (i - 1 + images.length) % images.length)}
                          className="pressable cursor-pointer rounded-full border border-line-strong bg-page px-3 py-1 font-medium text-ink hover:border-ink"
                        >
                          ← 上一张
                        </button>
                        <span className="font-mono tabular-nums text-mute">
                          {activeIndex + 1} / {images.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveIndex((i) => (i + 1) % images.length)}
                          className="pressable cursor-pointer rounded-full border border-line-strong bg-page px-3 py-1 font-medium text-ink hover:border-ink"
                        >
                          下一张 →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {images.length > 1 && (
                  <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
                    {images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`pressable h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border p-1 transition-colors ${
                          idx === activeIndex
                            ? 'border-disc bg-disc/10'
                            : 'border-line bg-field opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img.src} alt={img.caption} className="h-full w-full rounded-lg object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {data.highlights && data.highlights.length > 0 && (
              <ul className="mt-6 divide-y divide-line border-y border-line text-[14.5px] leading-[1.7] text-ink">
                {data.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 py-3.5">
                    <ArrowRightIcon className="mt-1.5 size-3.5 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}

            {data.link && (
              <div className="mt-5 flex justify-end">
                <a
                  href={data.link}
                  target="_blank"
                  rel="noreferrer"
                  className="pressable group inline-flex items-center gap-1.5 rounded-full bg-disc px-5 py-2.5 text-ui font-semibold text-white hover:brightness-110"
                >
                  <span>{data.linkLabel ?? '打开 GitHub 仓库'}</span>
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              </div>
            )}
          </div>
        )}
      </NativeDialog>

      {/* Fullscreen Image Zoom Lightbox */}
      <NativeDialog
        open={lightboxOpen && Boolean(currentImage)}
        onClose={() => setLightboxOpen(false)}
        ariaLabel={currentImage?.caption ?? '图片放大预览'}
        className="w-[min(1160px,calc(100vw-24px))]"
      >
        {currentImage && (
          <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-page p-3 shadow-2xl">
            <div className="mb-2 flex flex-wrap items-center justify-end gap-2">
              <button type="button" className="order-1 cursor-pointer text-sm font-semibold text-accent" onClick={() => setFit(!fit)}>
                {fit ? '放大细看' : '查看全图'}
              </button>
              <span className="mr-auto text-[13px] font-medium text-mute">{currentImage.caption}</span>
              <button
                type="button"
                autoFocus
                onClick={() => setLightboxOpen(false)}
                aria-label="退出放大预览"
                className="pressable order-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[11px] font-semibold text-ink hover:border-ink"
              >
                <CloseIcon className="size-3" />
                <span>关闭</span>
              </button>
            </div>
            {lightboxOpen && <div key={currentImage.src + fit} tabIndex={0} aria-label="截图，可滚动查看"
              className="max-h-[min(78svh,calc(100svh-130px))] overflow-auto overscroll-contain rounded-xl bg-field">
              <img src={currentImage.src} alt={currentImage.caption}
                className={fit ? 'mx-auto max-h-[min(78svh,calc(100svh-130px))] object-contain' :
                  'mx-auto w-auto max-w-none min-w-[min(740px,100%)]'} />
            </div>}
          </div>
        )}
      </NativeDialog>
    </>
  );
}
