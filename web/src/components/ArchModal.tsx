import {useEffect, useId, useState} from 'react';
import {
  lakehouseLayers,
  lakehouseScenarios,
  type LakehouseLayer,
} from '../content';
import {NativeDialog} from './NativeDialog';
import {ArrowDownIcon, CloseIcon} from './Icons';

export function ArchModal({
  open,
  initialLayerId = 'L5',
  onClose,
}: {
  open: boolean;
  initialLayerId?: LakehouseLayer['id'];
  onClose: () => void;
}) {
  const titleId = useId();
  const [activeId, setActiveId] = useState<LakehouseLayer['id']>(initialLayerId);
  const [scenarioId, setScenarioId] = useState<string>(lakehouseScenarios[0].id);

  useEffect(() => {
    if (open) setActiveId(initialLayerId);
  }, [open, initialLayerId]);

  const activeLayer = lakehouseLayers.find((l) => l.id === activeId) ?? lakehouseLayers[4];
  const scenario = lakehouseScenarios.find((s) => s.id === scenarioId) ?? lakehouseScenarios[0];

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    const next = lakehouseScenarios.find((s) => s.id === id);
    if (next) setActiveId(next.focusLayer);
  };

  return (
    <NativeDialog
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      className="w-[min(1060px,calc(100vw-24px))]"
    >
      <div className="max-h-[92svh] overflow-y-auto rounded-[28px] border border-line-strong bg-page p-5 text-ink shadow-2xl md:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-accent">
              <span>海纳艺术经营系统 · 脱敏结构拆解</span>
              <span className="text-line-strong">·</span>
              <span className="text-mute">零新增服务器</span>
            </div>
            <h1
              id={titleId}
              className="mt-1.5 font-display text-[24px] leading-tight font-black tracking-[-0.025em] md:text-[30px]"
            >
              这套系统是怎么分 5 层搭起来的？
            </h1>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-body">
              选一个真实使用场景看效果，也可以直接点左边任意一层看具体分工和取舍。
            </p>
          </div>
          <button
            type="button"
            autoFocus
            onClick={event => event.currentTarget.closest('dialog')?.close()}
            aria-label="关闭架构图弹窗"
            className="pressable flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-strong text-mute hover:border-ink hover:text-ink"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        {/* Full-Width Scenario Tabs + Clean Before/After Summary Strip */}
        <div className="mt-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {lakehouseScenarios.map((sc) => {
                const selected = sc.id === scenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`pressable cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold transition-colors ${
                      selected
                        ? 'border-disc bg-disc text-white shadow-xs'
                        : 'border-line-strong bg-field text-ink hover:border-ink/50'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>
            <span className="text-[13px] text-mute">
              已高亮该场景经过的层级（共 {scenario.activeLayers.length} 层）
            </span>
          </div>

          {/* Spacious Full-Width Scenario Outcome Card */}
          <div className="rounded-2xl border border-line bg-field p-4 md:px-6 md:py-5">
            <div className="grid gap-4 md:grid-cols-[1fr_1fr] md:gap-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-md bg-line px-2 py-0.5 text-[12px] font-semibold text-body">
                  改之前
                </span>
                <span className="text-[14.5px] leading-relaxed font-medium text-body line-through decoration-warn/70">
                  {scenario.legacyLatency}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-md bg-disc px-2 py-0.5 text-[12px] font-semibold text-white">
                  改之后
                </span>
                <span className="text-[15px] leading-relaxed font-bold text-ink">
                  {scenario.lakehouseLatency}
                </span>
              </div>
            </div>
            <p className="mt-3.5 border-t border-line pt-3.5 text-[14px] leading-relaxed text-ink">
              <span className="font-bold text-accent">怎么跑通的：</span>
              {scenario.plainFlow}
            </p>
          </div>
        </div>

        {/* Main 2-Column Layout: Spacious Readable 5-Layer Cards (Left) + Layer Story Inspector (Right) */}
        <div className="mt-5 grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
          {/* Left: Native HTML 5-Layer Stack (large, crisp typography) */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between text-[13px] text-mute">
              <span className="font-medium">从上到下 5 层分工（点任意一层看详情）</span>
              <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
                <span className="size-2 rounded-full bg-sun" aria-hidden />
                <span>黄点 = 当前场景经过</span>
              </span>
            </div>

            <div className="space-y-1.5">
              {lakehouseLayers.map((layer, idx) => {
                const isSelected = layer.id === activeLayer.id;
                const inPath = scenario.activeLayers.includes(layer.id);
                const nextLayer = lakehouseLayers[idx + 1];
                const arrowActive =
                  Boolean(nextLayer) &&
                  inPath &&
                  scenario.activeLayers.includes(nextLayer.id);

                return (
                  <div key={layer.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(layer.id)}
                      aria-pressed={isSelected}
                      className={`pressable group relative w-full cursor-pointer rounded-2xl border px-4 py-3 text-left transition-colors ${
                        isSelected
                          ? 'border-disc bg-field ring-2 ring-disc/20'
                          : inPath
                            ? 'border-line-strong bg-field/85 hover:border-disc/50'
                            : 'border-line bg-field/45 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                        {/* Layer Index + Plain Title */}
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`flex h-7 shrink-0 items-center justify-center rounded-lg px-2.5 text-[12px] font-bold ${
                              isSelected
                                ? 'bg-disc text-white'
                                : 'bg-page text-accent ring-1 ring-line'
                            }`}
                          >
                            {layer.code}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="whitespace-nowrap font-display text-[16px] font-extrabold tracking-[-0.015em] text-ink">
                              {layer.name.split('（')[0]}
                            </span>
                            {inPath && (
                              <span
                                className="size-2 shrink-0 rounded-full bg-sun"
                                title="当前场景经过这一层"
                                aria-hidden
                              />
                            )}
                          </div>
                        </div>

                        {/* Readable Module Chips */}
                        <div className="flex flex-wrap gap-1.5 sm:justify-end">
                          {layer.nodes.map((node) => (
                            <span
                              key={node.title}
                              className={`whitespace-nowrap rounded-lg border px-2.5 py-0.5 text-[12.5px] font-medium ${
                                isSelected
                                  ? 'border-disc/30 bg-page text-ink'
                                  : 'border-line bg-page/75 text-mute'
                              }`}
                            >
                              {node.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    </button>

                    {/* Flow connector between layers */}
                    {idx < lakehouseLayers.length - 1 && (
                      <div className="flex items-center justify-center py-0.5">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[12px] ${
                            arrowActive ? 'font-semibold text-accent' : 'text-mute/55'
                          }`}
                        >
                          <ArrowDownIcon className="size-3" />
                          <span>{layer.arrow}</span>
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Spacious Selected Layer Breakdown */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-line-strong bg-field p-6 lg:sticky lg:top-0">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-disc px-2.5 py-1 text-[12px] font-bold text-white">
                  {activeLayer.code}
                </span>
                <span className="text-[13px] font-medium text-mute">{activeLayer.shortTag}</span>
              </div>

              <h2 className="mt-3 font-display text-[22px] leading-snug font-black tracking-[-0.02em] text-ink">
                {activeLayer.name}
              </h2>

              <div className="mt-5 space-y-4">
                {activeLayer.nodes.map((node) => (
                  <div
                    key={node.title}
                    className="border-l-2 border-disc/60 pl-4 py-0.5"
                  >
                    <div className="text-[15.5px] font-bold text-ink">{node.title}</div>
                    <p className="mt-1 text-[14px] leading-relaxed text-body">{node.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-sun/45 bg-page p-4">
              <div className="text-[12.5px] font-bold text-accent">为什么这样设计</div>
              <p className="mt-1.5 text-[14.5px] leading-[1.7] text-ink">
                {activeLayer.decision.replace(/^设计初衷：/, '')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </NativeDialog>
  );
}
