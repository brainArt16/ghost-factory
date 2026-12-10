# Settings Page Documentation

## Overview

The Settings page (`/settings`) provides a comprehensive configuration interface for customizing the Ghost Factory Simulator experience. Users can adjust simulation parameters, visual preferences, manage sessions, and view application information.

## Page Structure

The settings page uses a sidebar navigation pattern with four main categories:

### 1. Simulation Parameters ⚙️

Configure how the factory simulation behaves:

**Update Interval** (1-10 seconds)
- Controls how frequently the simulation updates
- Lower values = faster updates, higher CPU usage
- Higher values = slower updates, better performance
- Default: 5 seconds

**Machine Failure Rate** (0-100%)
- Probability of machines experiencing failures
- 0% = machines never fail naturally
- 100% = maximum failure probability
- Default: 30%

**Ghost Repair Rate** (0-100%)
- Effectiveness of ghost agent repairs
- Higher values = faster machine recovery
- Lower values = more challenging gameplay
- Default: 50%

**Note**: Changes apply to new sessions only. Restart the simulation to see effects.

### 2. Visual Preferences 🎨

Customize the visual experience:

**Enable Animations**
- Toggle smooth transitions and motion effects
- Affects: page transitions, machine card animations, gauge movements
- Disable for better performance on slower devices
- Default: Enabled

**Enable Sound Effects**
- Audio feedback for simulation events using Web Audio API
- Includes: machine start/stop, failures, repairs, ghost messages, button clicks, warnings, success sounds, and ambient background
- Volume control available (0-100%)
- Procedurally generated sounds for authentic industrial atmosphere

**Theme**
- Currently: Dark industrial theme (default)
- Future: Additional theme options planned

### 3. Session Management 💾

Manage simulation sessions and data:

**Current Session Info**
- Session ID: Unique identifier for the current session
- Status: Current simulation state (idle, running, paused, stopped)
- Machines: Number of active machines
- Ghost Agents: Number of active ghost agents
- Messages: Total ghost communication messages

**Session Actions**

**Start New Session** 🆕
- Creates a fresh simulation session
- Generates new session ID
- Resets all machines and ghost agents
- Clears message history
- Preserves settings

**Clear Session Data** 🗑️
- Permanently deletes all session data from localStorage
- Requires confirmation to prevent accidental deletion
- Removes: machines, ghost agents, messages, metrics history
- Does NOT remove: user settings and preferences

**Data Persistence**
- All session data automatically saved to browser localStorage
- Survives page refreshes and browser restarts
- Stored locally - no server synchronization
- Clear browser data to fully reset

### 4. About ℹ️

Application information and credits:

**Version**: 1.0.0

**Description**: A haunted virtual factory dashboard where AI ghost agents autonomously manage erratic simulated machines.

**Technology Stack**:
- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion 12

**Features**:
- Real-time machine monitoring
- Autonomous ghost agent management
- Interactive simulation controls
- Performance analytics & graphs
- Dark industrial aesthetic

## Implementation Details

### State Management

Settings use React hooks for local state:
- `useState` for category selection and setting values
- `useEffect` for localStorage persistence
- `useSimulation` context for session actions
- `useFactory` context for session info

### Data Persistence

Settings are stored in localStorage under the key `ghost-factory-settings`:

```typescript
{
  updateInterval: number,    // 1-10
  failureRate: number,       // 0-100
  repairRate: number,        // 0-100
  animationsEnabled: boolean,
  soundEnabled: boolean,
  soundVolume: number        // 0-1
}
```

### Responsive Design

The settings page adapts to different screen sizes:
- **Mobile**: Single column layout, stacked categories
- **Tablet**: Two column layout with sidebar
- **Desktop**: Four column grid with expanded sidebar

### Animations

Uses Framer Motion for smooth transitions:
- Page entry animations (fade + slide)
- Category switching (instant)
- Toggle switches (transform animations)
- Staggered delays for visual hierarchy

## User Workflows

### Adjusting Simulation Difficulty

1. Navigate to Settings → Simulation
2. Increase Failure Rate for harder gameplay
3. Decrease Repair Rate for more challenge
4. Click "Start New Session" to apply changes

### Improving Performance

1. Navigate to Settings → Visual
2. Disable animations
3. Navigate to Settings → Simulation
4. Increase Update Interval to 8-10 seconds

### Resetting Everything

1. Navigate to Settings → Session
2. Click "Clear Session Data"
3. Confirm deletion
4. Click "Start New Session"
5. Optionally reset settings to defaults manually

## Sound System

The Ghost Factory includes a comprehensive sound system powered by the Web Audio API:

**Available Sound Effects**:
- Machine start (rising tone)
- Machine stop (falling tone)
- Machine failure (harsh buzzing)
- Machine repair (pleasant chime)
- Ghost message (ethereal whisper)
- Button click (short blip)
- Warning alert (beep sequence)
- Success notification (positive chime)
- Ambient background (low industrial hum)

**Technical Implementation**:
- Procedurally generated sounds using oscillators
- No external audio files required
- Real-time synthesis with filters and gain nodes
- Configurable volume control (0-100%)
- Persistent settings via localStorage

## Future Enhancements

Planned features for future versions:

- **Export/Import Settings**: Save and share configuration profiles
- **Advanced Simulation Options**: Custom machine types, ghost personalities
- **Theme Customization**: Light mode, custom color schemes
- **Enhanced Sound Library**: Additional sound effects and audio presets
- **Keyboard Shortcuts**: Quick access to common settings
- **Settings Presets**: Easy, Normal, Hard difficulty presets
- **Cloud Sync**: Save settings across devices (requires backend)

## Technical Notes

### Component Architecture

```typescript
SettingsPage
├── MainLayout (wrapper)
└── Content Container
    ├── Category Sidebar (motion.div)
    │   └── Category Buttons
    └── Settings Panel (motion.div)
        ├── Simulation Settings
        ├── Visual Settings
        ├── Session Management
        └── About Section
```

### Context Dependencies

- `SimulationContext`: Provides `clearSession`, `newSession`, `isRunning`
- `FactoryContext`: Provides `state` with session information
- `SoundContext`: Provides `enabled`, `volume`, `setEnabled`, `setVolume` for audio management

### Styling Approach

- Tailwind utility classes for layout and styling
- Custom color palette: `#00FFB2` (primary), `#1A1A1A` (background)
- Responsive breakpoints: `md:`, `lg:` for tablet and desktop
- Dark theme with subtle borders and glows

### Accessibility

- Semantic HTML structure
- Keyboard navigation support
- ARIA labels for toggle switches
- Clear visual feedback for interactions
- Confirmation dialogs for destructive actions
