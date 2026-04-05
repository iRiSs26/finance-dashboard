# Fintrack — Finance Dashboard

A clean, interactive finance dashboard built with React. Track income, expenses, and spending patterns with role-based UI controls.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm start

# Build for production
npm run build
```

The app opens at **http://localhost:3000**

---

## Features

### Dashboard
- Summary cards — Total Balance, Income, Expenses, Transaction count
- Balance trend line chart (monthly)
- Spending breakdown — donut chart + category bars
- Recent transactions list

### Transactions
- Full sortable table (click any column header)
- Filter by type: All / Income / Expense
- Search by description or category
- Filter by specific category
- **Admin only:** Add new transactions via modal, delete existing ones
- Export filtered transactions to CSV

### Insights
- 6 key insight cards: top spending category, savings rate, month-over-month comparison, net savings, avg transaction, income sources
- Monthly income vs expenses bar chart
- Category breakdown with percentage bars
- Spending heatmap by weekday

### Role-Based UI
Switch roles via the dropdown in the top-right corner:

| Feature             | Admin | Viewer |
|---------------------|-------|--------|
| View all data       | ✅    | ✅     |
| Add transactions    | ✅    | ❌     |
| Edit transactions   | ✅    | ❌     |
| Delete transactions | ✅    | ❌     |
| Export CSV          | ✅    | ✅     |

---

## Optional enhancements implemented

- **Dark mode** — full dark theme via CSS variables, auto-detects system preference (`prefers-color-scheme`)
- **Data persistence** — transactions saved to `localStorage`, survive page refresh
- **Export CSV** — exports currently filtered transactions to a `.csv` file

| Layer         | Choice                        |
|---------------|-------------------------------|
| Framework     | React 18                      |
| State         | useReducer + Context API      |
| Charts        | Chart.js + react-chartjs-2    |
| Styling       | Plain CSS (no framework)      |
| Persistence   | localStorage                  |
| Data          | Static mock data              |

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx      # Global state (useReducer)
├── components/
│   ├── Topbar.jsx          # Navigation + role switcher
│   ├── Dashboard.jsx       # Summary cards + charts
│   ├── Transactions.jsx    # Table + filters + export
│   ├── Insights.jsx        # Charts + insight cards
│   └── AddModal.jsx        # Add transaction form
├── data/
│   └── transactions.js     # Mock data + constants
├── App.jsx                 # Root component + routing
├── App.css                 # All styles
└── index.js               # Entry point
```

---

## State Management

All state lives in a single `useReducer` store provided via React Context:

```
{
  transactions  — full list (persisted to localStorage)
  role          — 'admin' | 'viewer'
  activeSection — 'dashboard' | 'transactions' | 'insights'
  txFilter      — 'all' | 'income' | 'expense'
  search        — string
  catFilter     — string
  sortKey       — column key
  sortDir       — 1 | -1
}
```

Dispatched actions: `SET_ROLE`, `SET_SECTION`, `SET_TX_FILTER`, `SET_SEARCH`, `SET_CAT_FILTER`, `SET_SORT`, `ADD_TRANSACTION`, `EDIT_TRANSACTION`, `DELETE_TRANSACTION`, `RESET_TRANSACTIONS`

---

## Assumptions

- Currency is INR (₹). Change `fmt()` in `data/transactions.js` to adapt.
- Monthly trend chart uses representative static data; live data would replace this.
- No backend — all data is in-memory with localStorage persistence.
