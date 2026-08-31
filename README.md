# Finance Dashboard

A clean, interactive personal finance dashboard built with React and Vite. Track your financial activity, explore transactions, understand spending patterns, and switch between Admin and Viewer roles — all powered by live-computed state from mock transaction data.

---

## Setup Instructions

Prerequisites: Node.js 18+ and npm installed.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

The app will be running at `http://localhost:5173`.

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx                  # Global state: role, dateFilter, transactions CRUD
├── layouts/
│   └── AppLayout.jsx                   # Shell layout with header + router outlet
├── components/
│   ├── Header/
│   │   └── DashboardHeader.jsx         # Nav, date range picker, role switcher
│   ├── Dashboard/
│   │   ├── Dashboard.jsx               # Overview page — cards, charts, insights
│   │   ├── DashboardSummaryCard.jsx    # Reusable 2-stat summary card with trend colours
│   │   ├── BalanceTrendChart.jsx       # Line chart — balance over time (live computed)
│   │   └── SpendingBreakdownChart.jsx  # Donut chart — spending by category (live computed)
│   ├── Insights/
│   │   └── InsightsPanel.jsx           # Top category, savings rate, monthly comparison
│   └── Transactions/
│       └── TransactionsPage.jsx        # Table with search, filter, sort, add/edit/delete
├── data/
│   └── mockData.js                     # Seed transactions and insights data
├── css/
│   ├── global.css                      # CSS variables, resets, base styles
│   ├── DashboardHeader.module.css
│   ├── Dashboard.module.css
│   ├── Transactions.module.css
│   ├── Insights.module.css
│   └── AppLayout.module.css
└── main.jsx                            # Entry point — routes, providers
```

---

## Features

### Dashboard Overview

- Four summary cards: Total Balance, Monthly Income, Monthly Expenses, Savings
- All card values are computed live from the transactions array — adding or deleting a transaction updates the cards instantly
- Total Balance uses a base starting balance plus the net of all transactions
- Trend indicators on each card: green/red colouring reflects whether the change is positive or negative (for expenses, spending less = green)
- Balance Trend line chart with This Week / This Month / This Year filter — computed from live transaction data
- Spending Breakdown donut chart with category breakdown — computed from live transaction data, grouped and sorted by spend amount

### Transactions

- Full transaction table with Date, Description, Category, Type, Amount columns
- Search by description or category
- Filter by type (Income / Expense) and by category
- Sort by date (newest/oldest) or amount (high/low)
- Pagination at 10 records per page
- Admin can add new transactions via the Add Transaction button or the Quick Add button on the Overview page
- Admin can edit any transaction via an inline edit modal
- Admin can delete transactions via an inline confirm/cancel flow — no page refresh needed, updates instantly
- Empty state handled gracefully

### Role-Based UI

Switch roles using the dropdown in the header. The role badge shows an edit icon for Admin and an eye icon for Viewer, with a tooltip explaining access level. A banner appears in the header when Viewer mode is active.

| Feature | Admin | Viewer |
|---|---|---|
| View dashboard & charts | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Edit transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Quick Add from Overview | ✅ | ❌ |

No backend or auth required — role state lives in `AppContext` and drives conditional rendering throughout the app.

### Insights

- Highest spending category with annual total
- Savings rate as a percentage of income
- Key observation callout card
- Monthly Income vs Expenses bar comparison for the last 3 months

### State Management

All application state is managed via React Context (`AppContext`):

- `transactions` — seeded from `mockData.js` on load, source of truth for all computed values across the app. Supports `addTransaction`, `editTransaction`, `deleteTransaction`.
- `role` — drives all role-based UI behavior across pages
- `dateFilter` — date range state accessible across pages

All dashboard values — cards, charts — are derived from the `transactions` array via `useMemo`. This means any transaction change reflects immediately everywhere on the page with no extra wiring needed.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| React Router 7 | Client-side routing |
| Ant Design 5 | UI components (Table, Modal, Form, Dropdown, DatePicker) |
| Recharts | Line chart and Donut chart |
| Day.js | Date formatting and manipulation |
| CSS Modules | Scoped component styling |

---

## Design Decisions

- **CSS Modules over CSS-in-JS** — keeps styles scoped and co-located without runtime overhead.
- **Live computation over static mock data** — charts and cards derive all values from the live `transactions` array using `useMemo`. The mock transactions in `mockData.js` serve as the seed state, ensuring the dashboard always has meaningful data on load. Any additions or deletions during a session reflect instantly across all components.
- **Inline delete confirmation over Modal.confirm** — Ant Design's `Modal.confirm` is a static method rendered outside the React tree, which causes stale closure issues with context state. The inline confirm/cancel pattern keeps everything inside the component tree and reads live from context correctly.
- **Context over Redux** — the state surface is small (role, dateFilter, transactions). Context with co-located helpers is the right fit without Redux boilerplate.
- **Role switcher in the header** — keeps role selection visible and first-class, not buried in settings. The visual difference between roles is clear: Admin sees action buttons and edit/delete controls, Viewer sees a read-only badge and a header banner.
- **Base balance constant** — rather than computing total balance as a raw net sum of transactions (which produces a confusing negative number), a `BASE_BALANCE` starting value is added to the net. This models a realistic account balance and can be adjusted to any starting figure.