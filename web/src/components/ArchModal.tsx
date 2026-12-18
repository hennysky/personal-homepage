import {useEffect, useId, useState} from 'react';
import {lakehouseLayers, lakehouseScenarios, type LakehouseLayer} from '../content';
import {useReducedMotion} from '../hooks';
import {NativeDialog} from './NativeDialog';
import {CloseIcon} from './Icons';
import {LakehouseGlassStack} from './ProceduralVisuals';
import {BeforeAfter, Reconciliation, StockQuery} from './ScenarioDemos';
import './architecture.css';

type LayerId = LakehouseLayer['id'];
const modes = ['五层拆解', 'MCP 查数', '三账核对', '湖仓改造'];
const scenarios = ['hot-query', 'mcp-agent', 'reconcile', 'hot-query'];
const stages = {L1: '接收请求', L2: '校验权限', L3: '统一口径', L4: '选择算法', L5: '读取数据'};

export function ArchModal({open, initialLayerId = 'L5', onClose}: {
  open: boolean;
  initialLayerId?: LayerId;
  onClose: () => void;
}) {
  const titleId = useId();
  const [layerId, setLayer] = useState(initialLayerId);
  const [mode, setMode] = useState(0);
  const [step, setStep] = useState(-1);
  const reduced = useReducedMotion();
  const scenario = lakehouseScenarios.find(s => s.id === scenarios[mode])!;
  const path = scenario.activeLayers;
  const layer = lakehouseLayers.find(l => l.id === layerId)!;
  const end = path.length * 2 - 1;
  const running = step >= 0 && step < end;
  const signal = running ? path[step < path.length ? step : end - 1 - step] : undefined;
  const status = signal && (step < path.length ? stages[signal] :
    signal === 'L4' ? (mode === 2 ? '比对三账' : '估算可售天数') : '返回结果');

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setStep(n => n + 1), step < path.length ? 360 : 160);
    return () => window.clearTimeout(id);
  }, [running, step, path.length]);

  function select(next: number, id?: LayerId) {
    setMode(next);
    setStep(-1);
    setLayer(id ?? (next === 1 ? 'L1' : next === 2 ? 'L4' : 'L5'));
  }
  function run() {
    setStep(reduced ? end : 0);
  }
  const done = step === end;
  return (
    <NativeDialog open={open} onClose={onClose} labelledBy={titleId} className="arch-dialog">
      <div className="arch-shell">
        <header>
          <div>
            <p className="text-xs font-semibold text-accent">海纳艺术 · 经营系统</p>
            <h1 id={titleId} className="mt-1 text-xl font-bold sm:text-2xl">从店铺数据到经营报表</h1>
          </div>
          <button type="button" aria-label="关闭架构图弹窗" className="arch-close"
            onClick={event => event.currentTarget.closest('dialog')?.close()}><CloseIcon /></button>
        </header>
        <div className="arch-tabs" role="group" aria-label="演示场景">
          {modes.map((name, i) => <button key={name} type="button" aria-pressed={mode === i}
            onClick={event => {
              if (i !== mode) select(i);
              event.currentTarget.closest('.arch-shell')!.scrollTop = 0;
            }}>{name}</button>)}
        </div>
        <div className="arch-body">
          <LakehouseGlassStack selectedId={layerId} path={mode === 3 || (!mode && step < 0) ? [] : path} signal={signal} status={status} onSelect={id => select(0, id)} />
          <div className="arch-info" key={mode}>
            {mode === 0 && <>
              <p className="arch-kicker">{layer.code}　{layer.shortTag}</p>
              <h2>{layer.name}</h2>
              <dl className="layer-facts">
                {layer.nodes.map(node => <div key={node.title}><dt>{node.title}</dt><dd>{node.desc}</dd></div>)}
              </dl>
              <p className="arch-note" role="status">{done ? scenario.plainFlow + scenario.resultNote : layer.decision}</p>
              <button type="button" className="arch-primary" disabled={running} onClick={run}>
                {running ? status + '…' : done ? '再演示一次' : '演示一次看板查询 →'}
              </button>
            </>}
            {mode === 1 && <StockQuery run={run} running={running} status={status} done={done} reset={() => setStep(-1)} />}
            {mode === 2 && <Reconciliation run={run} running={running} status={status} done={done} reset={() => setStep(-1)} />}
            {mode === 3 && <BeforeAfter onLayer={setLayer} />}
          </div>
        </div>
      </div>
    </NativeDialog>
  );
}
