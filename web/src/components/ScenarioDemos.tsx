import {useRef, useState, type PointerEvent} from 'react';
import type {LakehouseLayer} from '../content';

type DemoProps = {
  run: () => void;
  reset: () => void;
  running: boolean;
  done: boolean;
  status?: string;
};

// Local fixtures only. Keep the sample inventory separate from the published case metrics.
const inventory = [
  {sku: 'A-01', shop: 'A', units: 36, daily: 12},
  {sku: 'B-02', shop: 'B', units: 64, daily: 8},
  {sku: 'A-03', shop: 'A', units: 200, daily: 10},
];

export function StockQuery({run, running, status, done, reset}: DemoProps) {
  const [manager, setManager] = useState(false);
  const rows = inventory.filter(row => manager || row.shop === 'A')
    .map(row => ({...row, days: Math.floor(row.units / row.daily)}))
    .filter(row => row.days <= 14);
  return <>
    <p className="arch-kicker">MCP · 只读演示 · 模拟库存</p>
    <h2>未来两周，哪些款快断货？</h2>
    <p className="arch-note">切换身份，比较运营和主管各能查到哪些店铺。</p>
    <div className="query-role" role="group" aria-label="模拟身份">
      {['A 店运营', '区域主管'].map((name, i) =>
        <button type="button" key={name} aria-pressed={manager === Boolean(i)}
          onClick={() => {if (manager !== Boolean(i)) {setManager(Boolean(i)); reset();}}}>{name}</button>)}
    </div>
    <button type="button" className="arch-primary" onClick={run} disabled={running}>
      {running ? status + '…' : done ? '重新查询' : '向 AI 提问 →'}
    </button>
    <div role="status" className="query-result">
      {done ? <>
        <table>
          <thead><tr><th>款号</th><th>库存</th><th>日均销量</th><th>可售天数</th></tr></thead>
          <tbody>{rows.map(row => <tr key={row.sku}><td>{row.sku}</td><td>{row.units}</td><td>{row.daily}</td><td><strong>{row.days} 天</strong></td></tr>)}</tbody>
        </table>
        <p className="arch-note">{manager ? '已查询 A、B 两店。' : '仅查询 A 店，B 店不在权限内。'}按库存除以日均销量估算，优先补货 A-01。</p>
      </> : <p className="arch-note">先校验店铺权限，再读取数据。AI 和财务共用 523 项指标口径。</p>}
    </div>
  </>;
}

const books = ['订单', '结算', '发货'];
// Amounts in cents, keyed by the same two sample orders across books.
const amounts = [[12800, 12800, 12800], [9600, 8600, 9600]];
function Ledger({index, placed, attach}: {index: number; placed: boolean; attach: () => void}) {
  const drag = useRef<{x: number; y: number; distance: number; near: boolean; moved: boolean} | null>(null);
  function finish(event: PointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state) return;
    const card = event.currentTarget;
    card.style.removeProperty('transform');
    delete card.dataset.moving;
    delete card.dataset.near;
    drag.current = null;
    if (event.type === 'pointerup' && state.near) attach();
    card.dataset.dragged = String(state.moved);
  }
  return <div className="ledger-slot">
    <button type="button" aria-pressed={placed} aria-label={books[index] + (placed ? '已对齐' : '对齐')}
      onPointerDown={event => {
        if (placed || event.button !== 0 || !event.isPrimary) return;
        const el = event.currentTarget;
        el.setPointerCapture(event.pointerId);
        drag.current = {x:event.clientX, y:event.clientY, distance:el.offsetTop, near:false, moved:false};
      }}
      onPointerMove={event => {
        const state = drag.current;
        if (!state) return;
        const dx = event.clientX - state.x, dy = event.clientY - state.y;
        if (!state.moved && Math.hypot(dx,dy) < 4) return;
        state.moved = true;
        const el = event.currentTarget;
        state.near = dy < -state.distance * .56;
        el.dataset.moving = 'true';
        el.dataset.near = String(state.near);
        el.style.transform = state.near ? 'translateY(-100%)' :
          'translate(' + 18 * Math.tanh(dx / 60) + 'px,' + Math.min(25,dy) + 'px)';
      }}
      onPointerCancel={finish} onPointerUp={finish} onLostPointerCapture={finish}
      onClick={event => {
        if (!placed && (!event.detail || event.currentTarget.dataset.dragged !== 'true')) attach();
      }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <path d={placed ? 'M4 12l5 5L20 6' : 'M5 3h14v18H5z M8 8h8M8 12h8M8 16h5'} />
      </svg>
      {books[index]}
    </button>
  </div>;
}

export function Reconciliation({run, running, status, done, reset}: DemoProps) {
  const [placed, setPlaced] = useState<number[]>([]);
  return <>
    <p className="arch-kicker">三账核对 · 模拟订单</p>
    <h2>哪一笔少算了？</h2>
    {!done ? <>
      <p className="arch-note">{running ? '按单号逐笔比对订单、结算和发货金额。' : '将三张单据向上拖到虚线处，或点按对齐。'}</p>
      <div className="ledger-board">
        {books.map((name, i) => <Ledger index={i} key={name} placed={placed.includes(i)} attach={() => {
          if (placed.includes(i)) return;
          setPlaced([...placed, i]);
          if (placed.length === 2) run();
        }}/>)}
      </div>
      <p className="arch-note" role="status">{running ? status + '…' : '已对齐 ' + placed.length + ' / 3'}</p>
    </> : <div role="status">

        <table>
          <thead><tr><th>单号</th>{books.map(b => <th key={b}>{b}</th>)}<th>差额</th></tr></thead>
          <tbody>{amounts.map(([order,paid,sent],i) =>
            <tr key={i}><td>0{i+1}</td><td>{order/100}</td><td className={paid!==order?'mismatch':''}>{paid/100}</td>
              <td>{sent/100}</td><td className={paid!==order?'mismatch':''}>{(order-paid)/100}</td></tr>)}</tbody>
        </table>
        <p className="arch-note">第 02 单，结算比订单和发货少了 10 元。</p>
        <div className="case-result">实际项目 · 逐笔核对后修正的历史偏差<strong>¥97,426.58</strong></div>
    </div>}
    <button type="button" className="arch-link" onClick={() => {reset(); setPlaced([]);}}>重新摆放 ↺</button>
  </>;
}

export function BeforeAfter({onLayer}: {onLayer: (id: LakehouseLayer['id']) => void}) {
  const [value, setValue] = useState(0);
  const moving = value > 0 && value < 100;
  function update(n: number) {
    setValue(n);
    onLayer(n < 50 ? 'L5' : 'L3');
  }
  return <>
    <p className="arch-kicker">湖仓改造 · 同一台服务器</p>
    <h2>{value === 100 ? 'Parquet + DuckDB' : moving ? '明细归档与增量更新' : 'MySQL 全量采集'}</h2>
    <div className="data-blocks" data-moving={moving} aria-hidden>
      {Array.from({length: 24}, (_,i) => <i key={i} style={{
        transform:'translateX(' + (-i*value*.72) + '%) scaleY(' + (1-.002*value) + ')',
      }}/>)}
    </div>
    <div className="compare-labels">
      <button type="button" onClick={() => update(0)}>改造前</button>
      <button type="button" onClick={() => update(100)}>改造后</button>
    </div>
    <input type="range" aria-label="拖动对比湖仓改造前后" value={value}
      aria-valuetext={moving ? '过渡示意' : value ? '改造后' : '改造前'}
      onChange={e => update(e.target.valueAsNumber)}
      onPointerUp={e => update(e.currentTarget.valueAsNumber >= 50 ? 100 : 0)}
      onPointerCancel={() => update(value >= 50 ? 100 : 0)}
      onBlur={() => update(value >= 50 ? 100 : 0)}
      onKeyDown={e => {
        if (e.key.startsWith('Arrow') || e.key === 'PageUp' || e.key === 'PageDown') {
          e.preventDefault();
          update(['ArrowRight','ArrowUp','PageUp'].includes(e.key) ? 100 : 0);
        }
      }} />
    <dl className="compare-numbers">
      <div><dt>每日采集</dt><dd>{Math.round(241-225*value/100)} 分钟</dd></div>
      <div><dt>磁盘占用</dt><dd>{Math.round(94-25*value/100)}%</dd></div>
    </dl>
    <p className="arch-note">{moving ? '过渡数值仅作示意，松开吸附到最近一端。' : '拖动滑块对比。改造后释放 48.92 GB，采集耗时减少 93.4%。'}</p>
  </>;
}
