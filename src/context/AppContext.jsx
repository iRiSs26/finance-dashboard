import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/transactions';

const AppContext = createContext(null);

const STORAGE_KEY = 'fintrack_transactions';

function loadTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  } catch {
    return INITIAL_TRANSACTIONS;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_SECTION':
      return { ...state, activeSection: action.payload };
    case 'SET_TX_FILTER':
      return { ...state, txFilter: action.payload };
    case 'SET_SEARCH':
      return { ...state, search: action.payload };
    case 'SET_CAT_FILTER':
      return { ...state, catFilter: action.payload };
    case 'SET_SORT':
      return {
        ...state,
        sortKey: action.payload,
        sortDir: state.sortKey === action.payload ? state.sortDir * -1 : 1,
      };
    case 'ADD_TRANSACTION': {
      const updated = [action.payload, ...state.transactions];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'DELETE_TRANSACTION': {
      const updated = state.transactions.filter((t) => t.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'EDIT_TRANSACTION': {
      const updated = state.transactions.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload } : t
      );
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case 'RESET_TRANSACTIONS':
      localStorage.removeItem(STORAGE_KEY);
      return { ...state, transactions: INITIAL_TRANSACTIONS };
    default:
      return state;
  }
}

const initialState = {
  transactions: loadTransactions(),
  role: 'admin',
  activeSection: 'dashboard',
  txFilter: 'all',
  search: '',
  catFilter: '',
  sortKey: 'date',
  sortDir: -1,
};

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
