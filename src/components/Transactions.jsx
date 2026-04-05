import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CAT_COLORS, CAT_BG, CATEGORIES, fmt, formatDate } from '../data/transactions';
import AddModal from './AddModal';

export default function Transactions() {
  const { state, dispatch } = useApp();
  const { transactions, role, txFilter, search, catFilter, sortKey, sortDir } = state;
  const [showModal, setShowModal] = useState(false);
  const [editTx, setEditTx] = useState(null);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (txFilter !== 'all') list = list.filter((t) => t.type === txFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((t) => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (catFilter) list = list.filter((t) => t.category === catFilter);
    list.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      if (sortKey === 'amount') return sortDir * (av - bv);
      return sortDir * (av > bv ? 1 : -1);
    });
    return list;
  }, [transactions, txFilter, search, catFilter, sortKey, sortDir]);

  const sortIndicator = (key) => {
    if (sortKey !== key) return <span style={{ opacity: 0.3 }}>↕</span>;
    return sortDir === 1 ? '↑' : '↓';
  };

  const handleExport = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filtered.map((t) => [t.date, t.description, t.category, t.type, t.amount]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'fintrack_transactions.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const openEdit = (tx) => { setEditTx(tx); setShowModal(true); };
  const openAdd  = ()   => { setEditTx(null); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditTx(null); };

  return (
    <div>
      <div className="tx-toolbar">
        <div className="filters">
          {['all', 'income', 'expense'].map((f) => (
            <button
              key={f}
              className={`filter-btn${txFilter === f ? ' active' : ''}`}
              onClick={() => dispatch({ type: 'SET_TX_FILTER', payload: f })}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div className="tx-toolbar-right">
          <input
            className="search-box"
            placeholder="Search..."
            value={search}
            onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          />
          <select
            className="role-select"
            value={catFilter}
            onChange={(e) => dispatch({ type: 'SET_CAT_FILTER', payload: e.target.value })}
            style={{ fontSize: 13, padding: '7px 10px' }}
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button className="export-btn" onClick={handleExport} title="Export CSV">↓ CSV</button>
          {role === 'admin' && (
            <button className="add-btn" onClick={openAdd}>+ Add</button>
          )}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflowX: 'auto' }}>
        {filtered.length === 0 ? (
          <div className="empty-state">No transactions match your filters</div>
        ) : (
          <table className="tx-table">
            <thead>
              <tr>
                {[['date','Date'],['description','Description'],['category','Category'],['type','Type'],['amount','Amount']].map(([key, label]) => (
                  <th
                    key={key}
                    className="th"
                    style={key === 'amount' ? { textAlign: 'right' } : {}}
                    onClick={() => dispatch({ type: 'SET_SORT', payload: key })}
                  >
                    {label} {sortIndicator(key)}
                  </th>
                ))}
                {role === 'admin' && <th className="th" style={{ width: 80 }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td className="td">{formatDate(t.date)}</td>
                  <td className="td">{t.description}</td>
                  <td className="td">
                    <span className="td-cat" style={{ background: CAT_BG[t.category] || '#eee', color: CAT_COLORS[t.category] || '#333' }}>
                      {t.category}
                    </span>
                  </td>
                  <td className="td">
                    <span style={{
                      fontSize: 11, padding: '2px 8px', borderRadius: 99,
                      background: t.type === 'income' ? 'var(--green-bg)' : 'var(--red-bg)',
                      color: t.type === 'income' ? 'var(--green-txt)' : 'var(--red-txt)',
                    }}>
                      {t.type}
                    </span>
                  </td>
                  <td className="td" style={{ textAlign: 'right', fontWeight: 500, color: t.type === 'income' ? 'var(--green)' : 'var(--red)' }}>
                    {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td className="td" style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                      <button
                        onClick={() => openEdit(t)}
                        className="icon-btn edit-btn"
                        title="Edit"
                      >✎</button>
                      <button
                        onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: t.id })}
                        className="icon-btn delete-btn"
                        title="Delete"
                      >✕</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 8 }}>
        Showing {filtered.length} of {transactions.length} transactions
      </p>

      {showModal && <AddModal onClose={closeModal} transaction={editTx} />}
    </div>
  );
}
