# Technology Stack

## Core Technologies

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript 5 (strict mode enabled)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion 12
- **Charts**: Recharts 3
- **Package Manager**: pnpm

## Architecture

- **Client-side only**: All simulation logic runs in the browser
- **State Management**: React Context API with useReducer
- **Data Persistence**: LocalStorage for session state
- **Component Pattern**: Functional components with hooks

## Project Configuration

- **Path Alias**: `@/*` maps to `./src/*`
- **TypeScript**: Strict mode with ES2017 target
- **Module Resolution**: Bundler mode
- **JSX Runtime**: react-jsx

## Common Commands

```bash
# Development
pnpm dev              # Start development server on localhost:3000

# Build
pnpm build            # Create production build

# Production
pnpm start            # Start production server

# Linting
pnpm lint             # Run ESLint
```

## Key Libraries

- **framer-motion**: Component animations and transitions
- **recharts**: Line graphs for metrics visualization
- **next**: Server-side rendering and routing
- **react/react-dom**: UI rendering

## Development Notes

- Use `'use client'` directive for components with interactivity, hooks, or browser APIs
- All simulation logic is client-side (no backend required initially)
- Design supports future WebSocket integration for real-time backend
