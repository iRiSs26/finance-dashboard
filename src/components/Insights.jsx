import React, { useRef, useEffect } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { CAT_COLORS, fmt } from '../data/transactions';

Chart.register(...registerables);

const isDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

function getCatTotals(transactions) {
  const cats = {};
  transactions.filter((t) => t.type === 'expense').forEach((t) => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });
  return Object.fromEntries(Object.entries(cats).sort((a, b) => b[1] - a[1]));
}

function MonthlyChart() {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const dark      = isDark();
    const tickColor = dark ? '#9c9a92' : '#888';
    const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(128,128,128,0.1)';

    chartRef.current = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr'],
        datasets: [
          { label: 'Income',   data: [62000, 74000, 115000, 85000], backgroundColor: dark ? '#2dc98f' : '#5DCAA5', borderRadius: 4 },
          { label: 'Expenses', data: [38000, 45000, 12149, 3970],   backgroundColor: dark ? '#f09595' : '#F09595', borderRadius: 4 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { font: { size: 11 }, color: tickColor } },
          y: { grid: { color: gridColor }, ticks: { font: { size: 11 }, color: tickColor, callback: (v) => '₹' + Math.round(v / 1000) + 'k' } },
        },
      },
    });
    return () => chartRef.current?.destroy();
  }, []);

  return (
    <div className="card">
      <div className="card-title">Monthly income vs expenses</div>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        {[['var(--green)', 'Income'], ['var(--red)', 'Expenses']].map(([color, label]) => (
          <span key={label} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-2)' }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color }} />{label}
          </span>
        ))}
      </div>
      <div style={{ position: 'relative', width: '100%', height: 240 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

function CategoryBreakdown({ transactions }) {
  const cats   = getCatTotals(transactions);
  const entries = Object.entries(cats);
  const total   = entries.reduce((a, b) => a + b[1], 0);

  return (
    <div className="card">
      <div className="card-title">Category breakdown</div>
      {entries.length === 0 && <div className="empty-state">No expense data</div>}
      {entries.map(([cat, amt]) => (
        <div key={cat} className="bar-container">
          <div className="bar-label">
            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: CAT_COLORS[cat] || '#888', flexShrink: 0 }} />
              {cat}
            </span>
            <span>{fmt(amt)} <span style={{ color: 'var(--text-3)', fontSize: 11 }}>({((amt / total) * 100).toFixed(0)}%)</span></span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(amt / total * 100).toFixed(0)}%`, background: CAT_COLORS[cat] || '#888' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function InsightCards({ transactions }) {
  const cats      = getCatTotals(transactions);
  const topCat    = Object.keys(cats)[0] || '—';
  const income    = transactions.filter((t) => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense   = transactions.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const savings   = income - expense;
  const savingsRate = income > 0 ? ((savings / income) * 100).toFixed(1) : '0.0';

  const marchExp = transactions.filter((t) => t.type === 'expense' && t.date.startsWith('2026-03')).reduce((a, b) => a + b.amount, 0);
  const aprilExp = transactions.filter((t) => t.type === 'expense' && t.date.startsWith('2026-04')).reduce((a, b) => a + b.amount, 0);
  const momLabel = aprilExp < marchExp ? '↓ Lower' : '↑ Higher';
  const momColor = aprilExp < marchExp ? 'var(--green)' : 'var(--red)';

  const expTx     = transactions.filter((t) => t.type === 'expense');
  const avgTx     = expTx.length ? Math.round(expense / expTx.length) : 0;
  const incSources = [...new Set(transactions.filter((t) => t.type === 'income').map((t) => t.category))].length;

  const cards = [
    { label: 'Top spending category', val: topCat,          sub: cats[topCat] ? `${fmt(cats[topCat])} total` : 'No expenses' },
    { label: 'Savings rate',          val: `${savingsRate}%`, valColor: 'var(--green)', sub: 'of income saved' },
    { label: 'Apr vs Mar expenses',   val: momLabel,          valColor: momColor,       sub: `Mar: ${fmt(marchExp)} · Apr: ${fmt(aprilExp)}` },
    { label: 'Net savings',           val: fmt(savings),      valColor: savings >= 0 ? 'var(--green)' : 'var(--red)', sub: 'income minus expenses' },
    { label: 'Avg expense',           val: fmt(avgTx),        sub: 'per transaction' },
    { label: 'Income sources',        val: String(incSources), sub: 'unique categories' },
  ];

  return (
    <div className="insight-grid">
      {cards.map((c) => (
        <div key={c.label} className="insight-card">
          <div className="insight-label">{c.label}</div>
          <div className="insight-val" style={c.valColor ? { color: c.valColor } : {}}>{c.val}</div>
          <div className="insight-sub">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

function Heatmap() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const data = [3200, 4500, 2100, 6800, 8900, 12400, 3100];
  const max  = Math.max(...data);

  return (
    <div className="card" style={{ marginTop: 0 }}>
      <div className="card-title">Avg spending by weekday</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 6 }}>
        {days.map((d, i) => (
          <div key={d} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-2)', marginBottom: 4 }}>{d}</div>
            <div style={{
              height: 60, borderRadius: 6,
              background: `rgba(29,158,117,${(data[i] / max * 0.8 + 0.1).toFixed(2)})`,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 6,
            }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--text)' }}>
                ₹{(data[i] / 1000).toFixed(1)}k
              </span>
            </div>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 11, color: 'var(--text-2)', marginTop: 8 }}>Estimated average daily spending by day of week</p>
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  return (
    <div>
      <InsightCards transactions={state.transactions} />
      <div className="grid2">
        <MonthlyChart />
        <CategoryBreakdown transactions={state.transactions} />
      </div>
      <Heatmap />
    </div>
  );
}
