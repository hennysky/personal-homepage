/**
 * Subtractive horizontal data-pipeline diagram for the #work section.
 * Grounded strictly in verified metrics from content.ts (no card boxes, shadows, or gradients).
 */
export function DataPipelineVisual() {
  return (
    <figure className="mt-8 border-t border-line pt-6" aria-labelledby="pipeline-caption">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <figcaption
          id="pipeline-caption"
          className="text-[13.5px] font-bold tracking-[-0.01em] text-ink"
        >
          经营系统数据链路改造概览
        </figcaption>
        <span className="font-mono text-[11px] text-mute">
          4 个阶段 · 全部数据均来自实测记录
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <svg
          viewBox="0 0 960 156"
          className="h-auto w-full min-w-[680px]"
          role="img"
          aria-label="数据链路四阶段：源平台采集每天6轮改2轮增量耗时241分钟降至16分钟，MySQL归档历史明细68.5GB降至19.6GB，订单发货结算三方核对修正漏算97426.58元，MCP查询入口供运营与财务对话即查"
        >
          <defs>
            <marker
              id="pipe-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="var(--mute)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>

          {/* Quiet baseline track */}
          <line x1="16" y1="54" x2="944" y2="54" stroke="var(--line)" strokeWidth="1" />

          {/* Connectors */}
          <line x1="196" y1="54" x2="250" y2="54" stroke="var(--mute)" strokeWidth="1.2" markerEnd="url(#pipe-arrow)" />
          <line x1="444" y1="54" x2="498" y2="54" stroke="var(--mute)" strokeWidth="1.2" markerEnd="url(#pipe-arrow)" />
          <line x1="692" y1="54" x2="746" y2="54" stroke="var(--mute)" strokeWidth="1.2" markerEnd="url(#pipe-arrow)" />

          {/* Stage 1: Incremental ingestion */}
          <circle cx="24" cy="54" r="5" fill="var(--ink)" />
          <text x="16" y="28" fill="var(--mute)" fontSize="11" fontFamily="JetBrains Mono, ui-monospace, monospace">01 · 增量采集</text>
          <text x="40" y="59" fill="var(--ink)" fontSize="14" fontWeight="700">源平台数据</text>
          <text x="16" y="92" fill="var(--disc)" fontSize="20" fontWeight="700" style={{fontVariantNumeric: 'tabular-nums'}}>241 → 16 min</text>
          <text x="16" y="114" fill="var(--body)" fontSize="12">每天 6 轮全量改 2 轮增量</text>
          <text x="16" y="132" fill="var(--mute)" fontSize="11.5">单日省下 225 分钟</text>

          {/* Stage 2: Archive & slim MySQL */}
          <circle cx="268" cy="54" r="5" fill="var(--disc)" />
          <text x="260" y="28" fill="var(--mute)" fontSize="11" fontFamily="JetBrains Mono, ui-monospace, monospace">02 · 历史归档</text>
          <text x="284" y="59" fill="var(--ink)" fontSize="14" fontWeight="700">MySQL 瘦身</text>
          <text x="260" y="92" fill="var(--disc)" fontSize="20" fontWeight="700" style={{fontVariantNumeric: 'tabular-nums'}}>68.5 → 19.6 GB</text>
          <text x="260" y="114" fill="var(--body)" fontSize="12">历史明细移出主库单独压缩</text>
          <text x="260" y="132" fill="var(--mute)" fontSize="11.5">磁盘占用率 94% → 69%</text>

          {/* Stage 3: 3-way reconciliation */}
          <circle cx="516" cy="54" r="5" fill="var(--ink)" />
          <text x="508" y="28" fill="var(--mute)" fontSize="11" fontFamily="JetBrains Mono, ui-monospace, monospace">03 · 三方核对</text>
          <text x="532" y="59" fill="var(--ink)" fontSize="14" fontWeight="700">财务对账口径</text>
          <text x="508" y="92" fill="var(--ink)" fontSize="20" fontWeight="700" style={{fontVariantNumeric: 'tabular-nums'}}>¥97,426.58</text>
          <text x="508" y="114" fill="var(--body)" fontSize="12">订单 · 发货 · 结算逐笔对齐</text>
          <text x="508" y="132" fill="var(--mute)" fontSize="11.5">差额可回溯到具体原单</text>

          {/* Stage 4: MCP interface */}
          <circle cx="764" cy="54" r="5.5" fill="var(--disc)" />
          <circle cx="764" cy="54" r="10" fill="none" stroke="var(--disc)" strokeOpacity="0.28" strokeWidth="1.5" />
          <text x="756" y="28" fill="var(--mute)" fontSize="11" fontFamily="JetBrains Mono, ui-monospace, monospace">04 · 对话入口</text>
          <text x="780" y="59" fill="var(--ink)" fontSize="14" fontWeight="700">MCP 自助查询</text>
          <text x="756" y="92" fill="var(--ink)" fontSize="20" fontWeight="700">运营 / 财务</text>
          <text x="756" y="114" fill="var(--body)" fontSize="12">先定指标口径与店铺权限</text>
          <text x="756" y="132" fill="var(--mute)" fontSize="11.5">查断货、核账单不再等取数</text>
        </svg>
      </div>
    </figure>
  );
}
