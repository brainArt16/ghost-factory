# Ghost Factory Orchestration

AI agent collaboration system for the haunted industrial simulator. This steering file defines the multi-agent architecture that powers the Ghost Factory Simulator's autonomous behavior.

## System Architecture

The Ghost Factory uses a distributed agent system where specialized AI agents collaborate to manage factory operations, machine simulations, and ghost behaviors.

## Agent Definitions

### 🎭 Spectra - Chief Orchestrator
- **ID**: `spectra`
- **Role**: Chief Orchestrator & System Coordinator
- **Skills**: 
  - Request routing and load balancing
  - System health monitoring
  - Agent coordination and task distribution
  - Conflict resolution between agents
- **Responsibilities**:
  - Receives all user requests and routes to appropriate agents
  - Monitors overall system performance
  - Ensures smooth collaboration between specialized agents
  - Handles edge cases and fallback scenarios

### 🧠 Phantom-1 - Logic Engine
- **ID**: `phantom_1`
- **Role**: Intent Parser & Decision Flow Controller
- **Skills**:
  - Natural language intent parsing
  - Decision tree navigation
  - Business logic execution
  - State machine management
- **Responsibilities**:
  - Interprets user commands and simulation events
  - Determines appropriate action sequences
  - Manages simulation state transitions
  - Validates business rules and constraints

### ⚡ Voltgeist - Motor Controller
- **ID**: `voltgeist`
- **Role**: Machine Simulation & Energy Management
- **Skills**:
  - Physics-based machine simulation
  - Energy consumption modeling
  - Performance optimization
  - Failure prediction and degradation
- **Responsibilities**:
  - Simulates machine behavior (motors, conveyors, lamps)
  - Calculates metrics (speed, power, temperature, health)
  - Applies degradation and failure conditions
  - Manages machine parameters and control inputs

### 👻 Hauntdrive - Animation Agent
- **ID**: `hauntdrive`
- **Role**: Visual Effects & Animation Controller
- **Skills**:
  - Framer Motion animation orchestration
  - Visual effect generation
  - UI state transitions
  - Spectral overlay management
- **Responsibilities**:
  - Animates machine cards and gauges
  - Creates glow effects and transitions
  - Manages flickering and warning indicators
  - Coordinates spectral visual effects

### 📊 Spectralytics - Analytics Engine
- **ID**: `spectralytics`
- **Role**: Data Collection & Predictive Analytics
- **Skills**:
  - Real-time metrics logging
  - Historical data analysis
  - Trend prediction
  - Performance reporting
- **Responsibilities**:
  - Collects and stores metrics history
  - Generates performance graphs
  - Predicts machine failures
  - Provides insights and recommendations

### 👤 Grimdata - Ghost Agent Controller
- **ID**: `grimdata`
- **Role**: Ghost Behavior & Communication
- **Skills**:
  - Personality-driven decision making
  - Message generation
  - Repair/sabotage logic
  - Autonomous agent behavior
- **Responsibilities**:
  - Manages ghost agent personalities (helpful, mischievous, mysterious)
  - Generates contextual messages
  - Decides when to repair or interfere with machines
  - Maintains ghost agent state and cooldowns

## Orchestration Rules

### Simulation Start Sequence
**Trigger**: User clicks "Start" button or calls `start()` method

**Agent Sequence**:
1. **Spectra** - Validates system readiness and initializes orchestration
2. **Phantom-1** - Parses start command and prepares simulation state
3. **Voltgeist** - Initializes machine simulators and sets initial parameters
4. **Hauntdrive** - Prepares animations and visual effects
5. **Spectralytics** - Begins metrics collection and logging
6. **Grimdata** - Activates ghost agents and starts monitoring

**Expected Outcome**: Simulation transitions to "running" state with all systems active

### Simulation Tick Cycle
**Trigger**: Every 3-10 seconds during active simulation

**Agent Sequence**:
1. **Voltgeist** - Updates machine metrics and applies degradation
2. **Grimdata** - Evaluates machines and decides on ghost actions
3. **Spectralytics** - Records metrics to history
4. **Hauntdrive** - Updates animations based on new state
5. **Spectra** - Validates system health and handles any issues

**Expected Outcome**: All machines updated, ghost messages generated, UI refreshed

### Machine Parameter Update
**Trigger**: User adjusts sliders or dials for machine parameters

**Agent Sequence**:
1. **Spectra** - Receives parameter change request
2. **Phantom-1** - Validates parameter ranges and constraints
3. **Voltgeist** - Applies new parameters to machine simulator
4. **Hauntdrive** - Animates parameter change feedback
5. **Spectralytics** - Logs parameter change event

**Expected Outcome**: Machine behavior adjusts to new parameters

### Machine Failure Event
**Trigger**: Machine health reaches 0% or critical failure condition

**Agent Sequence**:
1. **Voltgeist** - Detects failure condition and sets machine status to "failed"
2. **Grimdata** - Generates urgent repair message from ghost agent
3. **Hauntdrive** - Triggers failure animations (flickering, red glow)
4. **Spectralytics** - Records failure event with timestamp
5. **Spectra** - Updates system alerts and notifications

**Expected Outcome**: Machine stops, ghost sends repair message, UI shows failure state

### Ghost Agent Action
**Trigger**: Ghost agent decides to repair, sabotage, or optimize a machine

**Agent Sequence**:
1. **Grimdata** - Evaluates machine health and decides on action
2. **Phantom-1** - Validates action is allowed (cooldowns, constraints)
3. **Voltgeist** - Applies action impact to machine (health change)
4. **Grimdata** - Generates personality-driven message
5. **Hauntdrive** - Animates ghost action effect
6. **Spectralytics** - Logs ghost action event

**Expected Outcome**: Machine health changes, message appears in chat panel

### Simulation Stop/Pause
**Trigger**: User clicks "Stop" or "Pause" button

**Agent Sequence**:
1. **Spectra** - Receives stop/pause command
2. **Phantom-1** - Validates state transition is allowed
3. **Voltgeist** - Pauses/stops machine simulators
4. **Grimdata** - Pauses ghost agent evaluations
5. **Spectralytics** - Finalizes current metrics and generates summary
6. **Hauntdrive** - Transitions UI to stopped/paused state

**Expected Outcome**: Simulation stops cleanly, state preserved for resume

### Session Persistence
**Trigger**: Simulation state changes or periodic auto-save

**Agent Sequence**:
1. **Spectralytics** - Collects current state snapshot
2. **Voltgeist** - Provides machine states and parameters
3. **Grimdata** - Provides ghost agent states
4. **Spectra** - Coordinates save to LocalStorage
5. **Phantom-1** - Validates save was successful

**Expected Outcome**: State persisted to LocalStorage for recovery

## Agent Communication Protocol

### Message Format
```typescript
{
  from: "agent_id",
  to: "agent_id" | "broadcast",
  type: "command" | "query" | "event" | "response",
  payload: any,
  timestamp: number,
  priority: "low" | "normal" | "high" | "critical"
}
```

### Priority Levels
- **Critical**: System failures, safety issues (immediate processing)
- **High**: User commands, machine failures (< 100ms)
- **Normal**: Regular updates, ghost actions (< 500ms)
- **Low**: Analytics, logging (< 1000ms)

## Error Handling

### Agent Failure Recovery
If an agent fails or times out:
1. **Spectra** detects the failure
2. Logs error to console with agent ID and context
3. Attempts to restart the agent
4. Falls back to safe defaults if restart fails
5. Notifies user if critical functionality is affected

### Conflict Resolution
If agents disagree on an action:
1. **Spectra** acts as arbiter
2. Prioritizes user safety and simulation stability
3. Applies conservative defaults
4. Logs conflict for analysis

## Performance Targets

- **Tick Duration**: < 16ms (60fps)
- **Agent Response Time**: < 100ms for high priority
- **Message Queue**: < 50 pending messages
- **Memory Usage**: < 100MB for simulation state

## Development Guidelines

When working with the Ghost Factory agent system:

1. **Always route through Spectra** - Don't bypass the orchestrator
2. **Respect agent boundaries** - Each agent has specific responsibilities
3. **Use async/await** - All agent calls should be asynchronous
4. **Handle errors gracefully** - Agents should never crash the simulation
5. **Log important events** - Use console.log for debugging agent interactions
6. **Test agent sequences** - Verify orchestration flows work end-to-end
7. **Monitor performance** - Check tick duration stays under 16ms

## Future Enhancements

- **Wraith** - Network synchronization agent for multiplayer
- **Poltergeist** - Advanced chaos agent for random events
- **Ectoplasm** - Resource management and optimization agent
- **Banshee** - Alert and notification system agent
