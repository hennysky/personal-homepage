import {useEffect, useRef, useState} from 'react';
import {person, lakehouseLayers, lakehouseScenarios, type LakehouseLayer} from '../content';
import {useReducedMotion} from '../hooks';
import {CareerVideo} from './CareerVideo';
import {LakehouseGlassStack} from './ProceduralVisuals';
import {BeforeAfter, Reconciliation, StockQuery} from './ScenarioDemos';
import './architecture.css';

type LayerId = LakehouseLayer['id'];
const modes = ['系统设计', '查库存', '对三账', '采集改造'];
const scenarios = ['hot-query', 'mcp-agent', 'reconcile', 'hot-query'];
const stages = {L1: '接收请求', L2: '校验权限', L3: '统一口径', L4: '选择算法', L5: '读取数据'};

export function WorkDemo() {
  const tabs = useRef<HTMLDivElement>(null);
  const [layerId, setLayer] = useState<LayerId>('L1');
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState(1);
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
    setLayer(id ?? (next <= 1 ? 'L1' : next === 2 ? 'L4' : 'L5'));
  }
  function run() {
    setStep(reduced ? end : 0);
  }
  const done = step === end;
  return (
    <>
      <CareerVideo src={person.inventoryVideo} label="看库存查询短片" seconds={20} title="运营如何通过 MCP 查询库存"
        onExplore={design => {
          select(design ? 0 : 1);
          requestAnimationFrame(() => {
            tabs.current?.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus({preventScroll: true});
            tabs.current?.scrollIntoView({block: 'start'});
          });
        }} />
      <div className="arch-shell mt-4">
        <div ref={tabs} className="arch-tabs scroll-mt-20" role="group" aria-label="亲手体验">
          {[1, 2, 3, 0].map(i => <button key={i} type="button" aria-pressed={mode === i}
            onClick={() => { if (i !== mode) select(i); }}>{modes[i]}</button>)}
        </div>
        <div className="arch-body" data-folded={mode !== 0 && !expanded}>
          {mode !== 0 && <button className="stack-toggle" aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}>{expanded ? '收起' : '展开'}五层架构 {expanded ? '−' : '+'}</button>}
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
    </>
  );
}
