# 👻 Ghost Factory Simulator

A haunted virtual factory dashboard where AI ghost agents autonomously manage erratic simulated machines. Experience supernatural industrial management with personality-driven assistance.

## Features

- **Real-time Machine Monitoring**: Track speed, power, temperature, and health metrics with animated gauges
- **Autonomous Ghost Agents**: AI-powered agents with distinct personalities (helpful, mischievous, mysterious)
- **Global AI Chat Assistant**: Floating magic wand button (🪄) accessible from every page with intelligent chat interface for factory insights and recommendations
- **Interactive Simulation Controls**: Adjust machine parameters and watch the factory respond
- **Smart Machine Selection**: Click any machine to select it and automatically reorder it to the first position with smooth animations
- **Performance Analytics**: Live graphs showing metric trends over time
- **Session Management**: Persistent state saved to browser localStorage
- **Settings & Configuration**: Customize simulation parameters, visual preferences, and session data
- **Procedural Sound System**: Web Audio API-powered sound effects for immersive audio feedback
- **Dark Industrial Aesthetic**: Immersive spectral effects with 3D hover animations and smooth transitions

## Pages

- **Login** (`/login`): User authentication with demo accounts
  - Manager account: manager@ghostfactory.com / ghost123
  - Admin account: admin@ghostfactory.com / admin123
  - Operator account: operator@ghostfactory.com / operator123
- **Dashboard** (`/`): Main factory control center with machine list, sticky details panel with scrollable content, and ghost chat
- **AI Lab** (`/ai-lab`): Advanced AI agent monitoring and visual intelligence panels
- **Simulation Room** (`/simulation-room`): Interactive 3D-style machine orb visualization with responsive grid layout
- **Analytics** (`/analytics`): Detailed performance graphs and data analysis
- **Settings** (`/settings`): Application configuration and preferences
  - Simulation parameters (update interval, failure rate, repair rate)
  - Visual preferences (animations, sound effects)
  - Session management (new session, clear data)
  - About information

**Note**: The AI Chat Assistant (🪄) is globally available on all protected pages via the MainLayout component.

## Getting Started

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the haunted factory dashboard.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12
- **Charts**: Recharts 3
- **Package Manager**: pnpm

## Project Structure

```
src/
├── app/                    # Next.js pages
│   ├── page.tsx           # Dashboard
│   ├── ai-lab/            # AI Lab page
│   ├── simulation-room/   # Simulation Room page
│   ├── analytics/         # Analytics page
│   └── settings/          # Settings page
├── components/            # React components
│   ├── ai-chat/          # AI Chat Assistant (global)
│   ├── ghost/            # Ghost agent UI
│   ├── machine/          # Machine components
│   ├── simulation/       # Simulation controls
│   ├── layout/           # Layout components (includes FloatingAIChat)
│   └── ui/               # Reusable UI primitives
├── lib/                   # Core logic
│   ├── context/          # React Context providers (Auth, Factory, Simulation, Sound)
│   ├── simulation/       # Simulation engine
│   └── utils/            # Utility functions
└── types/                 # TypeScript definitions
```

## Architecture

- **Client-side only**: All simulation logic runs in the browser
- **Authentication**: Demo authentication system with localStorage persistence
- **State Management**: React Context API with useReducer
- **Data Persistence**: LocalStorage for session state and user data
- **Audio System**: Web Audio API for procedural sound generation
- **Component Pattern**: Functional components with hooks

## Development

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Linting
pnpm lint
```

## Documentation

- `AUTHENTICATION.md` - Authentication system and login flow documentation
- `LAYOUT_ARCHITECTURE.md` - Layout system and component hierarchy
- `VISUAL_GUIDE.md` - UI/UX design system and component specifications
- `AI_CHAT_ASSISTANT.md` - AI Chat Assistant feature and integration
- `AI_LAB_DOCUMENTATION.md` - AI Lab feature documentation
- `SIMULATION_ROOM_SUMMARY.md` - Simulation Room implementation details
- `ANALYTICS_SUMMARY.md` - Analytics dashboard documentation
- `SETTINGS_DOCUMENTATION.md` - Settings page and configuration guide
- `SOUND_SYSTEM.md` - Audio system and sound effect documentation
- `COLOR_SCHEME.md` - Color palette and theming guide
