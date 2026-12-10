# 🧠 AI Lab - Ghost Brain Control Room

## Overview

The AI Lab is an advanced interface for interacting with the Ghost Factory's artificial intelligence system. It provides real-time visualization, predictive analytics, and direct communication with the "Ghost Brain" - the AI orchestrator managing the factory simulation.

## Page Structure

```
┌────────────────────────────────────────────────────────────┐
│  🧠 Ghost Brain Control Room                               │
├────────────────────────────────────────────────────────────┤
│  ⚙️ Simulation Feed  │  👻 Ghost Brain  │  📊 Visual Intel │
│  • Live Metrics      │  • AI Chat       │  • Neural Graph  │
│  • Mode Indicator    │  • Predictions   │  • Energy Balance│
│  • Control Buttons   │  • Quick Actions │  • Insights      │
├────────────────────────────────────────────────────────────┤
│  ⬛ Factory Mood Bar - Status & System Stats               │
└────────────────────────────────────────────────────────────┘
```

## Components

### 1. SimulationFeedPanel (Left Panel)

**Purpose**: Real-time monitoring of aggregate factory metrics

**Features**:
- **Aggregate Metrics Display**:
  - Average Speed (RPM)
  - Average Power (kW)
  - Average Temperature (°C)
  - Average Health (%)
  - Total Error Count

- **Mode Indicator**: Shows current simulation mode (Manual/Auto/Paused)

- **Control Buttons**:
  - Start Simulation
  - Pause/Resume
  - Stop Simulation

- **Machine Counter**: Displays number of active machines

**Color Coding**:
- Healthy metrics: `#00FFB2` (neon green)
- Warning metrics: `#ffaa00` (amber)
- Critical metrics: `#ff3366` (red)

**File**: `web/src/components/ai-lab/SimulationFeedPanel.tsx`

---

### 2. GhostBrainConsole (Center Panel)

**Purpose**: Interactive AI chat interface for querying the Ghost Brain

**Features**:
- **AI Chat Terminal**:
  - Scrollable message history
  - User messages (right-aligned, green border)
  - Ghost responses (left-aligned, purple border)
  - Timestamps for each message

- **Thinking Indicator**: Animated pulsing dot when AI is processing

- **Context-Aware Responses**:
  - Health status queries
  - Optimization suggestions
  - Failure predictions
  - Ghost agent insights
  - Help commands

- **Quick Action Buttons**:
  - "Check health"
  - "Optimize"
  - "Predict failures"

**Sample Queries**:
```
User: "Check health"
Ghost: "👻 All systems are running smoothly! Average health is 85.3%. The spirits are pleased."

User: "Optimize"
Ghost: "👻 Analyzing... I recommend: 1) Repair machines below 30% health, 2) Reduce load on overheating units..."

User: "Predict failures"
Ghost: "👻 The spirits foresee 2 machine(s) will fail within the next 60 seconds unless repaired."
```

**File**: `web/src/components/ai-lab/GhostBrainConsole.tsx`

---

### 3. VisualIntelligencePanel (Right Panel)

**Purpose**: Neural network visualization and predictive analytics

**Features**:
- **Ghost Brain Core Visualizer**:
  - Interactive neural network graph
  - 7 nodes: Core, Speed, Power, Temp, Health, Predict, Optimize
  - Animated connection lines
  - Pulsing central core with glow effect
  - Hover to reveal node labels

- **Energy Balance Widget**:
  - Circular progress indicator
  - Real-time power consumption percentage
  - Color-coded (green → amber → red)
  - Animated progress bar

- **AI Insights Console**:
  - Predictive analysis card
  - Confidence percentage
  - Real-time recommendations
  - Status indicators (optimal/warning/critical)

- **Learning Status**: Shows neural network activity and learning rate

**Neural Network Structure**:
```
       [Predict]
          |
    [Speed] [Power]
         \ | /
         [Core]
         / | \
    [Temp] [Health]
          |
      [Optimize]
```

**File**: `web/src/components/ai-lab/VisualIntelligencePanel.tsx`

---

### 4. FactoryMoodBar (Bottom Status Bar)

**Purpose**: System-wide status monitoring and factory mood indicator

**Features**:
- **Factory Mood States**:
  - ✨ **Optimal**: All systems performing excellently (green)
  - 🟢 **Stable**: Normal operations (cyan)
  - ⚠️ **Unstable**: Some machines need attention (amber)
  - 🔥 **Chaotic**: Multiple issues detected (orange)
  - 🚨 **Critical**: Immediate action required (red)
  - 💤 **Dormant**: Simulation not running (gray)

- **System Stats**:
  - Sync latency (ms)
  - Data points collected
  - AI status (Active/Standby)
  - Ghost agents status

- **Recovery Progress**: Shows for critical/chaotic states

**Mood Calculation Logic**:
```typescript
if (failedCount > machines.length / 2) → critical
if (errorCount > machines.length / 3) → chaotic
if (avgHealth > 80) → optimal
if (avgHealth > 50) → stable
else → unstable
```

**File**: `web/src/components/ai-lab/FactoryMoodBar.tsx`

---

## Color Scheme

### Primary Colors
- **Neon Green**: `#00FFB2` - Primary accent, AI presence
- **Phantom Violet**: `#9b5de5` - Secondary accent, neural pathways
- **Aqua Cyan**: `#5CE1E6` - Data pulse, connections
- **Ghost Black**: `#0B0C10` - Deep background

### Status Colors
- **Success**: `#00FFB2`
- **Warning**: `#ffaa00`
- **Error**: `#ff6b35`
- **Critical**: `#ff3366`
- **Neutral**: `#666666`

## Animations

### Framer Motion Effects

1. **Page Entry**:
   - Header: Fade in + slide down
   - Panels: Staggered fade in with slide (left/center/right)
   - Status bar: Fade in + slide up

2. **Neural Network**:
   - Connection lines: Path drawing animation
   - Nodes: Scale pulse on hover
   - Core: Continuous glow pulse

3. **Ghost Brain Console**:
   - Messages: Fade in + slide up
   - Thinking indicator: Scale + opacity pulse

4. **Metrics**:
   - Values: Scale pulse on update
   - Progress bars: Smooth width transition

## Integration with Ghost Factory

### Context Usage

```typescript
// Factory state
const { state } = useFactory();
const machines = Array.from(state.machines.values());
const ghostAgents = state.ghostAgents;
const messages = state.messages;

// Simulation control
const { isRunning, isPaused, start, stop, pause, resume } = useSimulation();
```

### Real-time Updates

The AI Lab automatically updates when:
- Machine metrics change
- Ghost agents send messages
- Simulation status changes
- Failures occur

## Navigation

Access the AI Lab via:
1. Sidebar navigation: Click "🧠 AI Lab"
2. Direct URL: `/ai-lab`

## Responsive Design

### Breakpoints
- **Mobile** (< 768px): Single column, stacked panels
- **Tablet** (768px - 1024px): 2-column layout
- **Desktop** (> 1024px): 3-column layout

### Mobile Optimizations
- Reduced padding and margins
- Smaller font sizes
- Collapsible panels
- Touch-optimized buttons

## Performance Considerations

### Optimizations
- React.memo for expensive components
- useMemo for computed values
- Debounced scroll events
- Lazy loading for neural graph

### Target Metrics
- Initial load: < 2s
- Interaction response: < 100ms
- Animation frame rate: 60fps
- Memory usage: < 50MB

## Future Enhancements

### Planned Features
1. **Model Training Interface**:
   - Upload training data
   - Configure hyperparameters
   - Monitor training progress

2. **Advanced Visualizations**:
   - 3D neural network graph
   - Real-time heatmaps
   - Anomaly detection overlay

3. **AI Agent Management**:
   - Create custom ghost agents
   - Configure agent personalities
   - Agent performance metrics

4. **Export & Reporting**:
   - Download AI insights as PDF
   - Export training data
   - Generate performance reports

5. **Multi-Model Support**:
   - Switch between AI models
   - Compare model performance
   - A/B testing interface

## API Integration (Future)

```typescript
// Example API endpoints
POST /api/ai/train - Train new model
POST /api/ai/predict - Run prediction
GET /api/ai/models - List available models
GET /api/ai/insights - Get AI insights
```

## Troubleshooting

### Common Issues

**Issue**: Ghost Brain not responding
- **Solution**: Check simulation is running, refresh page

**Issue**: Neural graph not rendering
- **Solution**: Check browser supports SVG, clear cache

**Issue**: Metrics not updating
- **Solution**: Verify WebSocket connection, check console for errors

## Development

### Adding New Features

1. Create component in `web/src/components/ai-lab/`
2. Import in `ai-lab/index.ts`
3. Add to page layout in `web/src/app/ai-lab/page.tsx`
4. Update documentation

### Testing

```bash
# Run development server
pnpm dev

# Navigate to AI Lab
http://localhost:3000/ai-lab

# Test features
- Start simulation
- Ask Ghost Brain questions
- Monitor metrics
- Check mood changes
```

## Credits

Designed and implemented for the Ghost Factory Simulator project.
Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-13  
**Status**: ✅ Production Ready
