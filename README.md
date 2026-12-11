# GhoGhoslar

Solar plant monitoring portal for simulated inverters and energy assistants. GoodWe-inspired core portal: live power, generation, analytics, alerts, and settings — no real inverter APIs in v1.

## Features

- **Plant overview** — Live inverter list with power (kW), AC output %, temperature, health, and faults
- **Plant map** — Visual live overview of inverters on the plant floor
- **Energy assistant** — Personality-driven assistants that optimize, alert, derate, and monitor
- **Analytics** — Generation and health trends over time
- **Settings** — Simulation interval, fault/recovery rates, visuals, session controls

## Pages

- **Login** (`/login`) — Demo accounts below
- **Workspaces** (`/workspaces`) — Portfolios; each workspace holds multiple sites
- **Overview** (`/`) — Active site control center
- **Plant Map** (`/plant`) — Live inverter map
- **Energy Flow** (`/flow`) — Panel / inverter / battery / grid diagram
- **Energy Assistant** (`/assistant`) — Insights and assistant console
- **Analytics** (`/analytics`) — Performance graphs
- **Settings** (`/settings`) — Configuration

Use the navbar switcher to change workspace and site. Seed data includes Coastal Portfolio and Inland Utility with multiple sites.

Legacy paths `/simulation-room` and `/ai-lab` redirect to `/plant` and `/assistant`.

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Owner | owner@ghoslar.com | solar123 |
| Installer | installer@ghoslar.com | admin123 |
| Operator | operator@ghoslar.com | operator123 |

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
pnpm build
pnpm start
```

## Stack

Next.js, React, Tailwind CSS, Framer Motion, Recharts, TypeScript, pnpm.
