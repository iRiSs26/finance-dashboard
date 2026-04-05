export const INITIAL_TRANSACTIONS = [
  { id: 1,  date: '2026-03-01', description: 'Monthly salary',    category: 'Salary',         type: 'income',  amount: 85000 },
  { id: 2,  date: '2026-03-02', description: 'Swiggy order',      category: 'Food & Drink',   type: 'expense', amount: 450   },
  { id: 3,  date: '2026-03-04', description: 'Uber ride',          category: 'Transport',      type: 'expense', amount: 280   },
  { id: 4,  date: '2026-03-06', description: 'Amazon order',       category: 'Shopping',       type: 'expense', amount: 2100  },
  { id: 5,  date: '2026-03-08', description: 'Netflix subscription',category: 'Entertainment', type: 'expense', amount: 649   },
  { id: 6,  date: '2026-03-10', description: 'Freelance project',  category: 'Freelance',      type: 'income',  amount: 22000 },
  { id: 7,  date: '2026-03-12', description: 'Electricity bill',   category: 'Utilities',      type: 'expense', amount: 1800  },
  { id: 8,  date: '2026-03-14', description: 'Zomato',             category: 'Food & Drink',   type: 'expense', amount: 320   },
  { id: 9,  date: '2026-03-16', description: 'Gym membership',     category: 'Health',         type: 'expense', amount: 1500  },
  { id: 10, date: '2026-03-18', description: 'Bus pass',           category: 'Transport',      type: 'expense', amount: 500   },
  { id: 11, date: '2026-03-20', description: 'Flipkart',           category: 'Shopping',       type: 'expense', amount: 3200  },
  { id: 12, date: '2026-03-22', description: 'Movie tickets',      category: 'Entertainment',  type: 'expense', amount: 600   },
  { id: 13, date: '2026-03-24', description: 'Grocery store',      category: 'Food & Drink',   type: 'expense', amount: 1200  },
  { id: 14, date: '2026-03-25', description: 'Water bill',         category: 'Utilities',      type: 'expense', amount: 350   },
  { id: 15, date: '2026-03-27', description: 'Freelance bonus',    category: 'Freelance',      type: 'income',  amount: 8000  },
  { id: 16, date: '2026-04-01', description: 'Monthly salary',     category: 'Salary',         type: 'income',  amount: 85000 },
  { id: 17, date: '2026-04-02', description: 'Uber Eats',          category: 'Food & Drink',   type: 'expense', amount: 580   },
  { id: 18, date: '2026-04-03', description: 'Ola cab',            category: 'Transport',      type: 'expense', amount: 340   },
  { id: 19, date: '2026-04-04', description: 'Medical checkup',    category: 'Health',         type: 'expense', amount: 1200  },
  { id: 20, date: '2026-04-05', description: 'Myntra shopping',    category: 'Shopping',       type: 'expense', amount: 1850  },
];

export const CATEGORIES = [
  'Food & Drink', 'Transport', 'Shopping', 'Entertainment',
  'Health', 'Utilities', 'Salary', 'Freelance', 'Other',
];

export const CAT_COLORS = {
  'Food & Drink':  '#1D9E75',
  'Transport':     '#378ADD',
  'Shopping':      '#D85A30',
  'Entertainment': '#D4537E',
  'Health':        '#639922',
  'Utilities':     '#BA7517',
  'Salary':        '#5DCAA5',
  'Freelance':     '#85B7EB',
  'Other':         '#888780',
};

export const CAT_BG = {
  'Food & Drink':  '#E1F5EE',
  'Transport':     '#E6F1FB',
  'Shopping':      '#FAECE7',
  'Entertainment': '#FBEAF0',
  'Health':        '#EAF3DE',
  'Utilities':     '#FAEEDA',
  'Salary':        '#9FE1CB',
  'Freelance':     '#B5D4F4',
  'Other':         '#D3D1C7',
};

export const CAT_EMOJI = {
  'Food & Drink':  '🍜',
  'Transport':     '🚗',
  'Shopping':      '🛍️',
  'Entertainment': '🎬',
  'Health':        '💊',
  'Utilities':     '⚡',
  'Salary':        '💼',
  'Freelance':     '💻',
  'Other':         '📦',
};

export const fmt = (n) =>
  '₹' + Math.abs(n).toLocaleString('en-IN');

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
