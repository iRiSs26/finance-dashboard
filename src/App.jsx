import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import Insights from './components/Insights';
import './App.css';

function AppShell() {
  const { state, dispatch } = useApp();
  const { activeSection } = state;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'transactions', label: 'Transactions' },
    { id: 'insights', label: 'Insights' },
  ];

  return (
    <div className="app">
      <Topbar />
      <main className="main">
        {/* Mobile nav */}
        <div className="mobile-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-btn${activeSection === item.id ? ' active' : ''}`}
              onClick={() => dispatch({ type: 'SET_SECTION', payload: item.id })}
            >
              {item.label}
            </button>
          ))}
        </div>

        {activeSection === 'dashboard'    && <Dashboard />}
        {activeSection === 'transactions' && <Transactions />}
        {activeSection === 'insights'     && <Insights />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
