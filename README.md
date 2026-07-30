# Diesel Ops — Shop & Fleet Management Platform

A shop-floor operations and fleet intelligence platform for independent diesel
repair shops, with fleet account support (estimates, invoicing, work orders,
parts inventory, customer/fleet profiles, mobile mechanic mode, downtime &
cost dashboard).

## Project structure

```
diesel-ops/
├── frontend/          Vite + React app (UI, dashboard, mobile mechanic mode)
├── backend/           Node/Express API + Postgres data layer
├── CHANGELOG.md
└── README.md
```

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env      # fill in your Postgres connection string
npm install
npm run db:migrate        # creates tables
npm run dev                # starts API on http://localhost:4000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                 # starts app on http://localhost:5173
```

The frontend expects the API at `VITE_API_URL` (see `frontend/.env.example`).

## Tech choices (and why)

- **Postgres** — work orders, estimates, invoices, customers, fleets, and
  parts are all genuinely relational (a fleet has many vehicles, a vehicle
  has many work orders, a work order has many parts/labor lines). A
  relational DB makes the cost-per-mile and downtime rollups straightforward
  SQL instead of application-level joins.
- **Express** — minimal, unopinionated, easy to hand off or extend.
- **Vite + React** — fast dev loop, matches the prototype code directly.

## Suggested workflow

- `main` branch stays deployable.
- One feature branch per module (`feature/work-orders`, `feature/mobile-mode`).
- Tag milestones: `git tag v0.1.0` once work orders + estimates work end to end.
- Log changes in `CHANGELOG.md` as you go — cheap now, useful once you have
  real users filing bugs.

## Status

Early scaffold. Frontend currently renders with mock data matching the
backend schema shape, so swapping in real API calls is a drop-in change
(see `frontend/src/lib/api.js`).
