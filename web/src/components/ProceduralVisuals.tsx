import {lakehouseLayers} from '../content';

export function LakehouseGlassStack({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  // Display L1 on top, L5 at bottom
  const layersTopToBottom = lakehouseLayers;

  return (
    <div className="relative flex flex-col items-center justify-center py-4">
      {/* Desktop 3D Isometric Glass Stack */}
      <div
        className="relative hidden h-[330px] w-full max-w-[300px] items-center justify-center sm:flex"
        style={{perspective: '1050px'}}
      >
        <div
          className="relative h-[168px] w-[228px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(52deg) rotateZ(-28deg)',
          }}
        >
          {layersTopToBottom.map((layer, idx) => {
            // idx 0 = L1 (highest Z), idx 4 = L5 (lowest Z)
            const reverseIdx = layersTopToBottom.length - 1 - idx;
            const isActive = layer.id === selectedId;
            const baseZ = (reverseIdx - 2) * 44;
            const lift = isActive ? 14 : 0;

            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => onSelect(layer.id)}
                style={{
                  transform: `translateZ(${baseZ + lift}px)`,
                  transformStyle: 'preserve-3d',
                }}
                className={`group absolute inset-0 flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-white/75 bg-disc/90 text-white shadow-[0_20px_40px_rgba(47,75,240,0.34)]'
                    : 'border-line bg-page/82 text-ink shadow-[0_12px_24px_rgba(18,20,27,0.1)] backdrop-blur-md hover:border-disc/50 hover:bg-page/95'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isActive ? 'text-white/85' : 'text-disc'
                    }`}
                  >
                    {layer.code}
                  </span>
                  <span
                    className={`size-2 rounded-full ${
                      isActive ? 'bg-sun shadow-[0_0_8px_rgba(242,179,27,0.9)]' : 'bg-line'
                    }`}
                  />
                </div>
                <div>
                  <div className="font-display text-[15px] font-bold leading-tight">{layer.name}</div>
                  <div
                    className={`mt-0.5 truncate font-mono text-[10px] ${
                      isActive ? 'text-white/80' : 'text-mute'
                    }`}
                  >
                    {layer.nodes.map((n) => n.title).join(' · ')}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact horizontal pills below 3D stack (also serves as mobile selector) */}
      <div className="mt-2 flex w-full flex-wrap justify-center gap-1.5 sm:mt-4">
        {layersTopToBottom.map((layer) => {
          const active = layer.id === selectedId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => onSelect(layer.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition-all ${
                active
                  ? 'border-disc bg-disc text-white shadow-sm'
                  : 'border-line bg-page text-mute hover:border-ink/35 hover:text-ink'
              }`}
            >
              <span>{layer.id}</span>
              <span className="font-sans text-[11.5px] font-medium">{layer.name}</span>
            </button>
          );
        })}
      </div>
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
            <span className="text-mute">MySQL 老库瘦身</span>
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
        <span className="font-bold text-ink">¥97,426.58 · 30 店 0 误差</span>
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
