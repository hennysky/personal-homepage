import {useRef, type PointerEvent} from 'react';
import {lakehouseLayers, type LakehouseLayer} from '../content';

type LayerId = LakehouseLayer['id'];
const symbols = [
  'M4 5h24v17H4z M10 27h12 M16 22v5 M9 11h14 M9 16h7',
  'M16 2l11 4v9q-1 10-11 15Q6 25 5 15V6z M11 15l4 4 7-8',
  'M4 8h24m-6-6 6 6-6 6M28 23H4l6-6M4 23l6 6',
  'M5 26V16h4v10z M14 26V8h4v18z M23 26V3h4v23z',
  'M5 8C5 1 27 1 27 8S5 15 5 8V24C5 31 27 31 27 24V8 M5 16C5 23 27 23 27 16',
];

export function LakehouseGlassStack({selectedId, onSelect, path, signal, status}: {
  selectedId: LayerId;
  onSelect: (id: LayerId) => void;
  path: LayerId[];
  signal?: LayerId;
  status?: string;
}) {
  const drag = useRef<{id: number; y: number; moved: boolean} | null>(null);
  const stack = useRef<HTMLDivElement>(null);
  function spread(event: PointerEvent<HTMLButtonElement>) {
    const origin = drag.current;
    if (!origin || origin.id !== event.pointerId) return;
    const dy = event.clientY - origin.y;
    if (Math.abs(dy) < 4 && !origin.moved) return;
    origin.moved = true;
    const root = stack.current!;
    root.dataset.dragging = 'true';
    root.querySelectorAll<HTMLElement>('.stack-row').forEach((row, i) => {
      row.style.transform = 'translateY(' + (i - 2) * 18 * Math.tanh(dy / 70) + 'px)';
    });
  }
  function release(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerId !== drag.current?.id) return;
    const root = stack.current!;
    if (!drag.current.moved) {
      drag.current = null;
      return;
    }
    root.dataset.unfolded = 'true';
    delete root.dataset.dragging;
    root.querySelectorAll<HTMLElement>('.stack-row').forEach(row => row.style.removeProperty('transform'));
    // Ignore the synthetic click that follows a drag.
    event.currentTarget.dataset.dragged = 'true';
    drag.current = null;
  }
  return (
    <div className="stack-stage">
      <div ref={stack} className="stack-rows" role="group" aria-label="五层架构，点选查看分工">
        {lakehouseLayers.map((layer, i) => (
          <button key={layer.id} className="stack-row" type="button"
            aria-pressed={layer.id === selectedId}
            data-lit={layer.id === (signal ?? selectedId)}
            data-path={path.includes(layer.id)}
            onPointerDown={event => {
              if (!event.isPrimary || event.button !== 0) return;
              delete event.currentTarget.dataset.dragged;
              event.currentTarget.setPointerCapture(event.pointerId);
              drag.current = {id: event.pointerId, y: event.clientY, moved: false};
            }}
            onPointerMove={spread} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
            onClick={event => {
              if (!event.detail || !event.currentTarget.dataset.dragged) onSelect(layer.id);
            }}>
            <span className="plate" aria-hidden>
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
                <path d={symbols[i]} />
              </svg>
              <i/><i/><i/>
            </span>
            <span className="layer-label"><b>{layer.id}</b>{layer.name.split('（')[0]}</span>
          </button>
        ))}
      </div>
      <span className="stack-hint">{signal ? signal + ' · ' + status : path.length ? '黄点标出经过的层级 · 点选查看分工' : '上下拖动拆层 · 点选查看分工'}</span>
    </div>
  );
}

export function LakehousePipelineVisual() {
  return (
    <div className="mb-5 overflow-hidden rounded-2xl border border-line bg-page/90 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-mute">
        <span className="flex items-center gap-1.5 text-disc">
          <span className="size-1.5 rounded-full bg-disc" />
          PROCEDURAL TELEMETRY · PARQUET + DUCKDB
        </span>
        <span>0 STATIC IMAGES</span>
      </div>

      <div className="mt-3.5 space-y-2.5">
        <div>
          <div className="mb-1 flex justify-between font-mono text-[11px]">
            <span className="text-mute">MySQL 表占用空间</span>
            <span className="font-bold text-disc">68.5 GB → 19.6 GB (-48.92 GB)</span>
          </div>
          <div className="relative h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full w-[28.6%] rounded-full bg-disc" />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between font-mono text-[11px]">
            <span className="text-mute">每日采集耗时</span>
            <span className="font-bold text-ink">241m → 16m (-93.4%)</span>
          </div>
          <div className="relative h-2 overflow-hidden rounded-full bg-line">
            <div className="h-full w-[6.6%] rounded-full bg-sun" />
          </div>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[10.5px]">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-md bg-disc/10 px-2 py-0.5 font-semibold text-disc">结算 ✓</span>
          <span className="rounded-md bg-disc/10 px-2 py-0.5 font-semibold text-disc">订单 ✓</span>
          <span className="rounded-md bg-disc/10 px-2 py-0.5 font-semibold text-disc">发货 ✓</span>
        </div>
        <span className="font-bold text-ink">¥97,426.58 · 已修正历史偏差</span>
      </div>
    </div>
  );
}

export function ProphetMcpVisual() {
  return (
    <div className="mb-5 overflow-hidden rounded-2xl border border-line bg-page/90 p-4">
      <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-wider text-mute">
        <span className="flex items-center gap-1.5 text-disc">
          <span className="size-1.5 rounded-full bg-sun" />
          PROPHET 4W FORECAST · 3 MCP TOOLS
        </span>
        <span>FINEBI 2h→5min</span>
      </div>

      <div className="mt-2.5">
        <svg viewBox="0 0 360 78" className="h-[74px] w-full" aria-hidden>
          <defs>
            <linearGradient id="mcpAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--disc)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--disc)" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {/* Baseline grid */}
          <line x1="8" y1="68" x2="352" y2="68" stroke="var(--line)" strokeWidth="1" />
          <line x1="8" y1="38" x2="352" y2="38" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
          {/* Confidence area */}
          <path
            d="M 10 62 C 62 56, 98 48, 152 43 C 210 38, 265 24, 348 12 L 348 68 L 10 68 Z"
            fill="url(#mcpAreaGrad)"
          />
          {/* Historical solid curve */}
          <path
            d="M 10 62 C 62 56, 98 48, 152 43 C 185 40, 210 35, 232 30"
            fill="none"
            stroke="var(--disc)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Forecast dashed curve */}
          <path
            d="M 232 30 C 268 23, 305 18, 348 12"
            fill="none"
            stroke="var(--sun)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
          {/* 3 MCP nodes */}
          <circle cx="152" cy="43" r="4.5" fill="var(--disc)" stroke="var(--page)" strokeWidth="2" />
          <circle cx="232" cy="30" r="4.5" fill="var(--sun)" stroke="var(--page)" strokeWidth="2" />
          <circle cx="348" cy="12" r="5" fill="var(--disc)" stroke="var(--page)" strokeWidth="2" />
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 font-mono text-[10.5px]">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-md border border-line bg-field px-2 py-0.5 text-ink">MCP·趋势</span>
          <span className="rounded-md border border-line bg-field px-2 py-0.5 text-ink">抖音 34 APIs</span>
          <span className="rounded-md border border-line bg-field px-2 py-0.5 text-ink">FineBI 7级权限</span>
        </div>
        <span className="font-semibold text-disc">PROD LIVE</span>
      </div>
    </div>
  );
}
