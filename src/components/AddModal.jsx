import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/transactions';

export default function AddModal({ onClose, transaction }) {
  const { dispatch } = useApp();
  const isEdit = Boolean(transaction);

  const [form, setForm] = useState({
    description: transaction?.description || '',
    amount:      transaction?.amount      || '',
    category:    transaction?.category    || 'Food & Drink',
    type:        transaction?.type        || 'expense',
    date:        transaction?.date        || new Date().toISOString().split('T')[0],
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleChange = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setError('');
  };

  const handleSave = () => {
    if (!form.description.trim()) { setError('Description is required'); return; }
    const amt = parseFloat(form.amount);
    if (!amt || amt <= 0) { setError('Enter a valid amount'); return; }

    if (isEdit) {
      dispatch({
        type: 'EDIT_TRANSACTION',
        payload: { ...transaction, ...form, amount: amt },
      });
    } else {
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: { ...form, amount: amt, id: Date.now() },
      });
    }
    onClose();
  };

  return (
    <div className="modal-bg" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <h3>{isEdit ? 'Edit transaction' : 'Add transaction'}</h3>

        <div className="form-row">
          <label className="form-label">Description</label>
          <input className="form-input" value={form.description} onChange={handleChange('description')} placeholder="e.g. Coffee shop" />
        </div>

        <div className="form-row">
          <label className="form-label">Amount (₹)</label>
          <input className="form-input" type="number" min="0" value={form.amount} onChange={handleChange('amount')} placeholder="0" />
        </div>

        <div className="form-row">
          <label className="form-label">Category</label>
          <select className="form-input" value={form.category} onChange={handleChange('category')}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>

        <div className="form-row">
          <label className="form-label">Type</label>
          <select className="form-input" value={form.type} onChange={handleChange('type')}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div className="form-row">
          <label className="form-label">Date</label>
          <input className="form-input" type="date" value={form.date} onChange={handleChange('date')} />
        </div>

        {error && <p style={{ color: '#E24B4A', fontSize: 12, marginBottom: 8 }}>{error}</p>}

        <div className="modal-actions">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="save-btn" onClick={handleSave}>{isEdit ? 'Update' : 'Save'}</button>
        </div>
      </div>
    </div>
  );
}
