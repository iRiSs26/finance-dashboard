import React, { useRef, useEffect } from 'react';
import { Chart, registerables } from 'chart.js';
import { useApp } from '../context/AppContext';
import { CAT_COLORS, CAT_BG, CAT_EMOJI, fmt, formatDate } from '../data/transactions';

Chart.register(...registerables);

const isDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;
const getVar = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

function getCatTotals(transactions) {
  const cats = {};
  transactions.filter((t) => t.type === 'expense').forEach((t) => {
    cats[t.category] = (cats[t.category] || 0) + t.amount;
  });
  return Object.fromEntries(Object.entries(cats).sort((a, b) => b[1] - a[1]));
}

function SummaryCards({ transactions }) {
  const income  = transactions.filter((t) => t.type === 'income').reduce((a, b) => a + b.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
  const balance = income - expense;

  return (
    <div className="grid4">
      <div className="metric-card">
        <div className="metric-label">Total balance</div>
        <div className="metric-value">{fmt(balance)}</div>
        <div className="metric-sub up">Active account</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Total income</div>
        <div className="metric-value" style={{ color: 'var(--green)' }}>{fmt(income)}</div>
        <div className="metric-sub up">+{((income / (income + expense)) * 100).toFixed(0)}% of flow</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Total expenses</div>
        <div className="metric-value" style={{ color: 'var(--red)' }}>{fmt(expense)}</div>
        <div className="metric-sub down">{((expense / income) * 100).toFixed(0)}% of income</div>
      </div>
      <div className="metric-card">
        <div className="metric-label">Transactions</div>
        <div className="metric-value">{transactions.length}</div>
        <div className="metric-sub muted">All time</div>
      </div>
    </div>
  );
}

function LineChartCard() {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const dark = isDark();
    const tickColor = dark ? '#9c9a92' : '#888';
    const gridColor = dark ? 'rgba(255,255,255,0.06)' : 'rgba(128,128,128,0.1)';
    const green     = dark ? '#2dc98f' : '#1D9E75';

    chartRef.current = new Chart(canvasRef.current, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr'],
        datasets: [{
          label: 'Balance', data: [24000, 29000, 102851, 181041],
          borderColor: green, backgroundColor: dark ? 'rgba(45,201,143,0.07)' : 'rgba(29,158,117,0.08)',
          tension: 0.4, fill: true, pointBackgroundColor: green, pointRadius: 4,
        }],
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
      <div className="card-title">Balance trend</div>
      <div style={{ position: 'relative', width: '100%', height: 220 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

function DonutCard({ transactions }) {
  const canvasRef = useRef(null);
  const chartRef  = useRef(null);
  const cats      = getCatTotals(transactions);
  const catLabels = Object.keys(cats).slice(0, 6);
  const catData   = catLabels.map((k) => cats[k]);
  const catColors = catLabels.map((k) => CAT_COLORS[k] || '#888');
  const total     = catData.reduce((a, b) => a + b, 0);
  const maxSpend  = Math.max(...catData, 1);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const dark        = isDark();
    const borderColor = dark ? '#1c1c1a' : '#ffffff';
    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: catLabels,
        datasets: [{ data: catData, backgroundColor: catColors, borderWidth: 2, borderColor }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '65%',
        plugins: { legend: { display: false } },
      },
    });
    return () => chartRef.current?.destroy();
  }, [transactions]);

  return (
    <div className="card">
      <div className="card-title">Spending breakdown</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ position: 'relative', width: 130, height: 130, flexShrink: 0 }}>
          <canvas ref={canvasRef} />
        </div>
        <div style={{ flex: 1 }}>
          {catLabels.map((l, i) => (
            <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: 2, background: catColors[i], flexShrink: 0 }} />
              <span style={{ color: 'var(--text-2)', flex: 1, fontSize: 12 }}>{l}</span>
              <span style={{ fontWeight: 500, fontSize: 12 }}>{((catData[i] / total) * 100).toFixed(0)}%</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        {catLabels.map((l, i) => (
          <div key={l} className="bar-container">
            <div className="bar-label"><span>{l}</span><span>{fmt(catData[i])}</span></div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(catData[i] / maxSpend * 100).toFixed(0)}%`, background: catColors[i] }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentTx({ transactions }) {
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  return (
    <div className="card" style={{ marginBottom: 20 }}>
      <div className="card-title">Recent transactions</div>
      {recent.length === 0 && <div className="empty-state">No transactions yet</div>}
      {recent.map((t) => (
        <div key={t.id} className="tx-row">
          <div className="tx-icon" style={{ background: CAT_BG[t.category] || 'var(--surface2)' }}>
            {CAT_EMOJI[t.category] || '💰'}
          </div>
          <div className="tx-info">
            <div className="tx-name">{t.description}</div>
            <div className="tx-meta">{t.category} · {formatDate(t.date)}</div>
          </div>
          <div className={`tx-amount ${t.type}`}>
            {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Dashboard() {
  const { state } = useApp();
  return (
    <div>
      <SummaryCards transactions={state.transactions} />
      <div className="grid2">
        <LineChartCard />
        <DonutCard transactions={state.transactions} />
      </div>
      <RecentTx transactions={state.transactions} />
    </div>
  );
}
