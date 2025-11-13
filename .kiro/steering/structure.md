# Project Structure

## Directory Organization

```
web/src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main dashboard page
│   ├── login/            # Login page
│   │   └── page.tsx      # Authentication UI
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ai-chat/          # AI chat assistant component
│   ├── ghost/            # Ghost agent UI components
│   ├── layout/           # Layout components (Navbar, Sidebar, MainLayout)
│   ├── machine/          # Machine-related components
│   ├── metrics/          # Metrics visualization components
│   ├── simulation/       # Simulation control components
│   └── ui/               # Reusable UI primitives
├── lib/                   # Core logic and utilities
│   ├── context/          # React Context providers (Auth, Factory, Simulation, Sound)
│   └── simulation/       # Simulation engine classes
└── types/                 # TypeScript type definitions
    ├── ghost.ts          # Ghost agent types
    ├── machine.ts        # Machine types
    ├── simulation.ts     # Simulation state types
    └── index.ts          # Central type exports
```

## Component Organization

### Component Naming Convention
- PascalCase for component files (e.g., `MachineCard.tsx`)
- Each component folder includes an `index.ts` for clean exports
- Co-locate related components in feature folders

### Component Categories

**Layout Components** (`components/layout/`)
- Application structure (navbar, sidebar, main layout)
- Navigation and routing

**AI Chat Components** (`components/ai-chat/`)
- Floating AI assistant with chat interface
- Natural language query processing
- Real-time factory insights

**Feature Components** (`components/ghost/`, `components/machine/`, etc.)
- Domain-specific UI components
- Business logic integration

**UI Components** (`components/ui/`)
- Reusable primitives (Button, Slider, Dial)
- No business logic, pure presentation

## Type System

### Type Organization
- All types exported from `types/index.ts` for centralized imports
- Domain-specific types in separate files
- Use `type` for unions and aliases, `interface` for object shapes

### Import Pattern
```typescript
import type { Machine, GhostAgent, SimulationState } from '@/types';
```

## State Management

### Context Providers
- `AuthContext`: User authentication and session management
- `FactoryContext`: Global factory state and machine management
- `SimulationContext`: Simulation lifecycle and engine control
- `SoundContext`: Audio system and sound effects

### Context Usage Pattern
```typescript
// Providers wrap app in layout.tsx in this order:
// AuthProvider > SoundProvider > FactoryProvider > SimulationProvider
// Components use custom hooks: useAuth(), useFactory(), useSimulation(), useSound()
```

## Simulation Engine

### Core Classes
- `SimulationEngine`: Orchestrates simulation loop and state updates
- `MachineSimulator`: Individual machine behavior and metrics
- `GhostAgentSimulator`: Autonomous ghost agent logic

### Architecture Pattern
- Engine runs on browser timers (setInterval)
- Updates pushed to React via context callbacks
- Immutable state updates for React optimization

## Styling Approach

- Tailwind utility classes for styling
- Dark theme with custom color palette
- Framer Motion for animations
- Component-scoped styles when needed

## File Naming Conventions

- Components: PascalCase (e.g., `MachineCard.tsx`)
- Utilities: camelCase (e.g., `metrics.ts`)
- Types: camelCase (e.g., `machine.ts`)
- Constants: UPPER_SNAKE_CASE within files
