import React from 'react';
import { useApp } from '../context/AppContext';

export default function Topbar() {
  const { state, dispatch } = useApp();
  const { role, activeSection } = state;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'insights', label: 'Insights' },
  ];

  return (
    <header className="topbar">
      <div className="logo">
        <span className="logo-dot" />
        Fintrack
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-btn${activeSection === item.id ? ' active' : ''}`}
            onClick={() => dispatch({ type: 'SET_SECTION', payload: item.id })}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="topbar-right">
        <span className={`role-badge ${role}`}>
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </span>
        <select
          className="role-select"
          value={role}
          onChange={(e) => dispatch({ type: 'SET_ROLE', payload: e.target.value })}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>
    </header>
  );
}
