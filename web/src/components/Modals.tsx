import {useEffect, useState} from 'react';
import {lakehouseLayers, person, projectModals, type ProjectModalKey} from '../content';

function useModalEffects(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);
}

export function WechatModal({open, onClose}: {open: boolean; onClose: () => void}) {
  useModalEffects(open, onClose);
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="微信联系二维码"
    >
      <div
        className="relative w-full max-w-[340px] rounded-3xl border border-line bg-page p-6 text-center text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭"
          className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-full text-mute transition-colors hover:bg-line hover:text-ink"
        >
          ✕
        </button>
        <p className="font-display text-[17px] font-bold">扫码加我微信</p>
        <p className="mt-1 text-[13px] text-mute">
          {person.fullName} · {person.name}（远程岗位 / 项目合作 / 交流）
        </p>
        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white p-2">
          <img src={person.wechatQr} alt="尹启钧微信二维码" className="mx-auto aspect-square w-full rounded-xl object-cover" />
        </div>
        <p className="mt-3 font-mono text-[11px] text-mute">河南 · 郑州 · 接受远程 · {person.email}</p>
      </div>
    </div>
  );
}

export function ProjectModal({
  modalKey,
  onClose,
}: {
  modalKey: ProjectModalKey | null;
  onClose: () => void;
}) {
  useModalEffects(Boolean(modalKey), onClose);
  if (!modalKey) return null;
  const data = projectModals[modalKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={data.title}
    >
      <div
        className="relative max-h-[90svh] w-full max-w-[780px] overflow-y-auto rounded-3xl border border-line bg-page p-6 text-ink shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-micro font-medium uppercase text-disc">{data.note}</p>
            <h3 className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em] md:text-[24px]">{data.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-mute transition-colors hover:bg-line hover:text-ink"
          >
            ✕
          </button>
        </div>

        <p className="mt-3 text-[15px] leading-relaxed text-mute">{data.desc}</p>

        {data.highlights && data.highlights.length > 0 && (
          <ul className="mt-4 space-y-2 rounded-2xl border border-line bg-field p-4 text-[13.5px] leading-relaxed text-ink">
            {data.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-disc" aria-hidden />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {data.images.length > 0 && (
          <div className={`mt-5 grid gap-4 ${data.images.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
            {data.images.map((src) => (
              <div key={src} className="overflow-hidden rounded-2xl border border-line bg-field p-2">
                <img src={src} alt={data.title} className="w-full rounded-xl object-contain" />
              </div>
            ))}
          </div>
        )}

        {data.link && (
          <div className="mt-5 flex justify-end">
            <a
              href={data.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-disc px-5 py-2.5 text-ui font-semibold uppercase text-white transition-transform hover:brightness-110 active:scale-95"
            >
              {data.linkLabel ?? '打开 GitHub 仓库 ↗'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function ArchModal({
  open,
  initialLayerId = 'L5',
  onClose,
}: {
  open: boolean;
  initialLayerId?: string;
  onClose: () => void;
}) {
  useModalEffects(open, onClose);
  const [activeId, setActiveId] = useState<string>(initialLayerId);

  useEffect(() => {
    if (open) setActiveId(initialLayerId);
  }, [open, initialLayerId]);

  if (!open) return null;
  const activeLayer = lakehouseLayers.find((l) => l.id === activeId) ?? lakehouseLayers[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="湖仓一体 5 层架构图"
    >
      <div
        className="relative max-h-[92svh] w-full max-w-[920px] overflow-y-auto rounded-3xl border border-line bg-page p-6 text-ink shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-micro font-medium uppercase text-disc">LAKEHOUSE ARCHITECTURE · 已脱敏</p>
            <h3 className="mt-1 font-display text-[20px] font-bold tracking-[-0.02em] md:text-[24px]">
              湖仓一体 5 层架构图
            </h3>
            <p className="mt-1 text-[13.5px] text-mute">
              零新增服务器成本的数据与 AI 架构 · 点击任意分层查看核心取舍
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-mute transition-colors hover:bg-line hover:text-ink"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-disc px-3 py-1 font-mono text-[11px] font-medium text-white">
            Parquet ZSTD + DuckDB
          </span>
          <span className="rounded-full border border-line bg-field px-3 py-1 font-mono text-[11px] text-ink">
            756 万行 → 328.4 MB
          </span>
          <span className="rounded-full border border-line bg-field px-3 py-1 font-mono text-[11px] text-ink">
            热查 26–109 ms
          </span>
          <span className="rounded-full border border-line bg-field px-3 py-1 font-mono text-[11px] text-ink">
            老库瘦身 48.92 GB
          </span>
        </div>

        <div className="mt-5 space-y-2">
          {lakehouseLayers.map((layer) => {
            const isSelected = layer.id === activeId;
            return (
              <div key={layer.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-disc bg-field shadow-sm ring-1 ring-disc/30'
                      : 'border-line bg-field/55 hover:border-ink/30'
                  }`}
                >
                  <div className="flex flex-col gap-3 md:flex-row md:items-center">
                    <div className="w-full shrink-0 md:w-[150px]">
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-disc">{layer.code}</div>
                      <div className="font-display text-[15px] font-bold">{layer.name}</div>
                    </div>
                    <div className="grid flex-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {layer.nodes.map((node) => (
                        <div key={node.title} className="rounded-xl border border-line bg-page/75 px-3 py-2">
                          <div className="text-[13px] font-semibold">{node.title}</div>
                          <div className="mt-0.5 text-[11.5px] leading-snug text-mute">{node.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </button>
                {layer.arrow && (
                  <div className="py-1 text-center font-mono text-[11px] text-mute">↓ {layer.arrow} ↓</div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-disc/30 bg-disc/8 p-4">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase text-disc">
            <span>{activeLayer.code}</span>
            <span>·</span>
            <span>{activeLayer.name}</span>
          </div>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink">{activeLayer.decision}</p>
        </div>
      </div>
    </div>
  );
}