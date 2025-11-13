# Design Document

## Overview

Ghost Factory Simulator is a client-side web application built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, and Framer Motion. The application simulates a haunted factory environment where AI ghost agents manage erratic machines. The architecture follows a component-based design with local state management, eliminating the need for a separate backend initially. The simulation engine runs entirely in the browser using JavaScript timers and state management.

### Technology Stack

- **Frontend Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4 with custom dark industrial theme
- **Animations**: Framer Motion 12
- **Language**: TypeScript 5
- **Charts**: Recharts (to be added)
- **State Management**: React Context API + useReducer
- **Data Persistence**: LocalStorage for session state

### Design Principles

1. **Client-Side First**: All simulation logic runs in the browser
2. **Component Composition**: Reusable UI components with clear responsibilities
3. **Type Safety**: Comprehensive TypeScript interfaces for all data structures
4. **Immersive UX**: Dark theme with animations and visual feedback
5. **Real-Time Updates**: Reactive state updates with smooth transitions

## Architecture

### High-Level Architecture

```mermaid
graph TB
    UI[User Interface Layer]
    SIM[Simulation Engine Layer]
    STATE[State Management Layer]
    STORAGE[Local Storage Layer]
    
    UI --> STATE
    SIM --> STATE
    STATE --> STORAGE
    STATE --> UI
```

### Application Structure

```
web/src/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main dashboard page
│   ├── simulations/        # Simulations page
│   ├── insights/           # AI Insights page
│   ├── factory-map/        # Factory Map page
│   └── settings/           # Settings page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── MainLayout.tsx
│   ├── dashboard/
│   │   ├── MachineCard.tsx
│   │   ├── MachineList.tsx
│   │   ├── SimulationControls.tsx
│   │   └── MetricsGraph.tsx
│   ├── ghost/
│   │   ├── GhostChatPanel.tsx
│   │   ├── GhostMessage.tsx
│   │   └── GhostAvatar.tsx
│   ├── machine/
│   │   ├── MachineGauge.tsx
│   │   ├── MachineStatusBadge.tsx
│   │   └── MachineDetailsPanel.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Slider.tsx
│       ├── Dial.tsx
│       └── SpectralOverlay.tsx
├── lib/
│   ├── simulation/
│   │   ├── SimulationEngine.ts
│   │   ├── MachineSimulator.ts
│   │   └── GhostAgent.ts
│   ├── context/
│   │   ├── FactoryContext.tsx
│   │   └── SimulationContext.tsx
│   ├── hooks/
│   │   ├── useSimulation.ts
│   │   ├── useMachine.ts
│   │   └── useGhostAgent.ts
│   └── utils/
│       ├── metrics.ts
│       └── storage.ts
└── types/
    ├── machine.ts
    ├── ghost.ts
    └── simulation.ts
```

## Components and Interfaces

### Core Components

#### 1. MainLayout Component
Wraps all pages with navbar and collapsible sidebar.

**Props**: `{ children: ReactNode }`

**State**: 
- `sidebarCollapsed: boolean`

**Responsibilities**:
- Render navbar and sidebar
- Handle sidebar toggle
- Provide layout structure

#### 2. Navbar Component
Top navigation bar with branding and controls.

**Props**: None (uses context)

**Responsibilities**:
- Display logo and system status
- Show account menu
- Display alert notifications
- Theme toggle (future enhancement)

#### 3. Sidebar Component
Collapsible navigation menu.

**Props**: 
- `collapsed: boolean`
- `onToggle: () => void`

**State**:
- `activeRoute: string`

**Responsibilities**:
- Display navigation items
- Highlight active route
- Handle navigation clicks
- Show machine list with status badges

#### 4. MachineCard Component
Displays individual machine metrics with animated gauges.

**Props**: 
- `machine: Machine`
- `onClick: (id: string) => void`

**Responsibilities**:
- Render machine type icon
- Display animated gauges for metrics
- Show health status with color coding
- Apply flickering effect when health < 50%
- Handle click for selection

#### 5. SimulationControls Component
Control panel for adjusting machine parameters.

**Props**:
- `machineId: string`
- `onUpdate: (params: MachineParams) => void`

**State**:
- `speed: number`
- `power: number`
- `load: number`
- `mode: 'Auto' | 'Manual' | 'AI Assist'`

**Responsibilities**:
- Render speed slider (0-100%)
- Render power dial (kW)
- Render load input (kg)
- Render mode dropdown
- Emit parameter updates

#### 6. GhostChatPanel Component
Chat interface for ghost agent messages.

**Props**:
- `messages: GhostMessage[]`

**Responsibilities**:
- Display scrollable message history
- Render ghost avatars and names
- Show timestamps
- Auto-scroll to new messages
- Display floating text bubble animations

#### 7. MetricsGraph Component
Line chart showing machine performance over time.

**Props**:
- `machineId: string`
- `metrics: MetricHistory[]`

**Responsibilities**:
- Render line graphs for speed, temperature, error count
- Update every 5 seconds
- Show last 60 seconds of data
- Use distinct colors per metric
- Animate data point transitions

#### 8. MachineGauge Component
Animated circular or linear gauge for metrics.

**Props**:
- `value: number`
- `max: number`
- `label: string`
- `unit: string`
- `color: string`

**Responsibilities**:
- Render animated gauge using Framer Motion
- Display current value and unit
- Apply color based on status

## Data Models

### Machine Interface

```typescript
interface Machine {
  id: string;
  name: string;
  type: 'motor' | 'conveyor' | 'lamp';
  status: 'running' | 'idle' | 'error' | 'failed';
  metrics: MachineMetrics;
  parameters: MachineParameters;
  ghostAgentId: string;
  createdAt: number;
  updatedAt: number;
}

interface MachineMetrics {
  speed: number;        // 0-100 (RPM or %)
  power: number;        // kW
  temperature: number;  // Celsius
  health: number;       // 0-100%
  errorCount: number;
}

interface MachineParameters {
  targetSpeed: number;  // 0-100%
  targetPower: number;  // kW
  load: number;         // kg
  mode: 'Auto' | 'Manual' | 'AI Assist';
}

interface MetricHistory {
  timestamp: number;
  speed: number;
  temperature: number;
  errorCount: number;
}
```

### Ghost Agent Interface

```typescript
interface GhostAgent {
  id: string;
  name: string;
  personality: 'helpful' | 'mischievous' | 'mysterious';
  machineId: string;
  active: boolean;
  lastAction: number;
}

interface GhostMessage {
  id: string;
  ghostId: string;
  ghostName: string;
  content: string;
  timestamp: number;
  type: 'info' | 'warning' | 'repair' | 'interference';
}

interface GhostAction {
  type: 'repair' | 'sabotage' | 'monitor' | 'optimize';
  machineId: string;
  impact: number;
  reason: string;
}
```

### Simulation State Interface

```typescript
interface SimulationState {
  sessionId: string;
  status: 'stopped' | 'running' | 'paused';
  machines: Map<string, Machine>;
  ghostAgents: Map<string, GhostAgent>;
  messages: GhostMessage[];
  metricsHistory: Map<string, MetricHistory[]>;
  startTime: number | null;
  elapsedTime: number;
}

interface FactoryConfig {
  initialMachines: number;
  machineTypes: ('motor' | 'conveyor' | 'lamp')[];
  failureRate: number;      // 0-1
  repairRate: number;        // 0-1
  updateInterval: number;    // milliseconds
}
```

## Simulation Engine Design

### SimulationEngine Class

The core simulation engine manages the factory state and orchestrates updates.

**Responsibilities**:
- Initialize machines and ghost agents
- Run simulation loop with configurable interval
- Coordinate machine simulators and ghost agents
- Emit state updates to React context
- Handle start/stop/pause operations

**Key Methods**:
```typescript
class SimulationEngine {
  private config: FactoryConfig;
  private state: SimulationState;
  private intervalId: NodeJS.Timeout | null;
  private updateCallback: (state: SimulationState) => void;

  constructor(config: FactoryConfig, updateCallback: (state: SimulationState) => void);
  
  start(): void;
  stop(): void;
  pause(): void;
  resume(): void;
  
  addMachine(type: MachineType): Machine;
  removeMachine(id: string): void;
  updateMachineParameters(id: string, params: Partial<MachineParameters>): void;
  
  private tick(): void;
  private updateMachines(): void;
  private runGhostAgents(): void;
  private generateInterference(): void;
}
```

### MachineSimulator Class

Simulates individual machine behavior and metric generation.

**Responsibilities**:
- Generate realistic metric changes
- Apply parameter adjustments
- Simulate degradation and failures
- Calculate health based on conditions

**Key Methods**:
```typescript
class MachineSimulator {
  private machine: Machine;
  
  constructor(machine: Machine);
  
  update(deltaTime: number): Machine;
  applyParameters(params: MachineParameters): void;
  applyDamage(amount: number): void;
  applyRepair(amount: number): void;
  
  private calculateMetrics(): MachineMetrics;
  private simulateDegradation(): void;
  private checkFailureConditions(): void;
}
```

### GhostAgent Class

Implements autonomous ghost agent behavior.

**Responsibilities**:
- Monitor assigned machine health
- Generate personality-driven messages
- Decide on repair or interference actions
- Trigger actions based on thresholds

**Key Methods**:
```typescript
class GhostAgent {
  private agent: GhostAgent;
  private personality: GhostPersonality;
  
  constructor(agent: GhostAgent);
  
  evaluate(machine: Machine): GhostAction | null;
  generateMessage(action: GhostAction, machine: Machine): GhostMessage;
  
  private shouldRepair(machine: Machine): boolean;
  private shouldInterfere(machine: Machine): boolean;
  private getPersonalityResponse(situation: string): string;
}
```

## State Management

### Context Architecture

The application uses React Context API for global state management.

#### FactoryContext

Provides factory-wide state and actions.

```typescript
interface FactoryContextValue {
  state: SimulationState;
  selectedMachineId: string | null;
  selectMachine: (id: string) => void;
  addMachine: (type: MachineType) => void;
  removeMachine: (id: string) => void;
  updateMachineParameters: (id: string, params: Partial<MachineParameters>) => void;
}
```

#### SimulationContext

Manages simulation lifecycle and engine.

```typescript
interface SimulationContextValue {
  engine: SimulationEngine | null;
  isRunning: boolean;
  start: () => void;
  stop: () => void;
  pause: () => void;
  resume: () => void;
}
```

### State Update Flow

```mermaid
sequenceDiagram
    participant User
    participant Component
    participant Context
    participant Engine
    participant Simulator
    
    User->>Component: Click Start
    Component->>Context: start()
    Context->>Engine: start()
    Engine->>Engine: Initialize tick loop
    loop Every 3-10 seconds
        Engine->>Simulator: update()
        Simulator->>Engine: Updated metrics
        Engine->>Context: updateCallback(state)
        Context->>Component: Re-render
        Component->>User: Display updates
    end
```

## UI Theme and Styling

### Color Palette

```typescript
// Tailwind CSS custom theme configuration
const theme = {
  colors: {
    // Base colors
    background: '#0a0a0a',      // Matte black
    surface: '#1a1a1a',         // Dark gray
    surfaceLight: '#2a2a2a',    // Lighter gray
    
    // Accent colors
    primary: '#00ff88',         // Neon green
    secondary: '#ff6b35',       // Neon orange
    danger: '#ff3366',          // Red
    warning: '#ffaa00',         // Amber
    success: '#00ff88',         // Green
    
    // Ghost/spectral
    spectral: '#8b5cf6',        // Purple
    spectralGlow: 'rgba(139, 92, 246, 0.3)',
    
    // Text
    textPrimary: '#ffffff',
    textSecondary: '#a0a0a0',
    textMuted: '#666666',
  }
}
```

### Typography

- **Headings**: Orbitron (tech/industrial feel)
- **Body**: Inter (clean, readable)
- **Monospace**: JetBrains Mono (for metrics)

### Animation Patterns

Using Framer Motion for consistent animations:

1. **Page Transitions**: Fade + slide
2. **Component Entry**: Stagger children with fade-up
3. **Gauge Updates**: Spring animation with bounce
4. **Status Changes**: Color transition with glow pulse
5. **Ghost Messages**: Slide-in from bottom with fade
6. **Spectral Overlay**: Continuous subtle pulse and drift

## Error Handling

### Error Categories

1. **Simulation Errors**: Machine calculation failures, invalid state transitions
2. **User Input Errors**: Invalid parameter values, out-of-range inputs
3. **Storage Errors**: LocalStorage quota exceeded, serialization failures
4. **Rendering Errors**: Component crashes, animation failures

### Error Handling Strategy

#### Simulation Errors
- Catch errors in simulation tick loop
- Log error details to console
- Reset affected machine to safe state
- Display ghost message explaining the issue
- Continue simulation with other machines

#### User Input Errors
- Validate inputs before applying
- Show inline validation messages
- Prevent invalid state updates
- Provide helpful error messages

#### Storage Errors
- Gracefully degrade to in-memory only
- Notify user of storage limitations
- Offer option to clear old data

#### Rendering Errors
- Use React Error Boundaries
- Display fallback UI for crashed components
- Log error to console
- Allow user to reset component state

### Error Boundary Implementation

```typescript
class SimulationErrorBoundary extends React.Component {
  state = { hasError: false, error: null };
  
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Simulation error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback onReset={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
```

## Testing Strategy

### Unit Testing

**Target**: Core simulation logic and utilities

**Tools**: Jest + React Testing Library

**Coverage Areas**:
- MachineSimulator metric calculations
- GhostAgent decision logic
- Utility functions (metrics, storage)
- Data model validation

**Example Tests**:
```typescript
describe('MachineSimulator', () => {
  it('should decrease health when temperature exceeds threshold', () => {
    const machine = createMockMachine({ temperature: 90 });
    const simulator = new MachineSimulator(machine);
    const updated = simulator.update(1000);
    expect(updated.metrics.health).toBeLessThan(machine.metrics.health);
  });
});
```

### Component Testing

**Target**: React components in isolation

**Tools**: React Testing Library + Jest

**Coverage Areas**:
- Component rendering with various props
- User interactions (clicks, inputs)
- State updates and re-renders
- Animation triggers

**Example Tests**:
```typescript
describe('MachineCard', () => {
  it('should display flickering effect when health below 50%', () => {
    const machine = createMockMachine({ health: 40 });
    render(<MachineCard machine={machine} onClick={jest.fn()} />);
    const card = screen.getByTestId('machine-card');
    expect(card).toHaveClass('flickering');
  });
});
```

### Integration Testing

**Target**: Component interactions and state flow

**Coverage Areas**:
- Simulation start/stop flow
- Machine selection and detail display
- Parameter updates affecting simulation
- Ghost message generation and display

### Performance Testing

**Target**: Simulation performance and rendering efficiency

**Metrics**:
- Simulation tick execution time (< 16ms target)
- Component re-render count
- Memory usage over time
- Animation frame rate (60fps target)

**Tools**:
- React DevTools Profiler
- Chrome Performance tab
- Custom performance markers

## Performance Considerations

### Optimization Strategies

1. **Memoization**
   - Use `React.memo` for expensive components
   - Use `useMemo` for computed values
   - Use `useCallback` for event handlers

2. **Virtual Scrolling**
   - Implement for ghost message history
   - Render only visible messages

3. **Throttling/Debouncing**
   - Throttle simulation updates to 60fps max
   - Debounce user input handlers

4. **Lazy Loading**
   - Code-split routes with Next.js dynamic imports
   - Lazy load chart library

5. **State Updates**
   - Batch state updates in simulation tick
   - Use immutable update patterns
   - Avoid unnecessary re-renders

### Memory Management

- Limit metrics history to 60 seconds (12 data points at 5s intervals)
- Cap ghost message history at 50 messages
- Clean up timers and intervals on unmount
- Use WeakMap for component-specific data

## Deployment Considerations

### Build Configuration

- Enable Next.js static export for client-only app
- Configure Tailwind CSS purging for production
- Enable TypeScript strict mode
- Optimize bundle size with tree-shaking

### Browser Compatibility

- Target modern browsers (Chrome 90+, Firefox 88+, Safari 14+)
- Use CSS feature detection for animations
- Provide fallbacks for unsupported features

### Future Backend Integration

The design allows for future backend integration:

1. Replace SimulationEngine with WebSocket connection
2. Move ghost agent logic to server-side
3. Add authentication and multi-user support
4. Persist simulation state to database
5. Add real-time collaboration features

**API Design Preview**:
```typescript
// Future REST API endpoints
GET    /api/sessions          // List user sessions
POST   /api/sessions          // Create session
GET    /api/sessions/:id      // Get session details
DELETE /api/sessions/:id      // Delete session
WS     /api/sessions/:id/live // WebSocket for real-time updates
```
