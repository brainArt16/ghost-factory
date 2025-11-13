# Sound System Documentation

## Overview

Ghost Factory includes a procedural sound system using Web Audio API. All sounds are generated in real-time—no audio files required.

## SoundContext API

**State**:
- `enabled`: Boolean for sound on/off
- `volume`: Number (0-1) for master volume

**Methods**:
- `playMachineStart()`: Rising tone for startup
- `playMachineStop()`: Falling tone for shutdown
- `playMachineFailure()`: Harsh buzzing for failures
- `playMachineRepair()`: Pleasant chime for repairs
- `playGhostMessage()`: Ethereal whisper
- `playButtonClick()`: Short blip for UI
- `playWarning()`: Alert beep sequence
- `playSuccess()`: Positive chime
- `playAmbient()`: Start background hum
- `stopAmbient()`: Stop background

## Sound Design

| Sound | Waveform | Frequency | Duration | Use Case |
|-------|----------|-----------|----------|----------|
| Machine Start | Sine | 200→400Hz | 300ms | Machine startup |
| Machine Stop | Sine | 400→200Hz | 300ms | Machine shutdown |
| Machine Failure | Sawtooth | 100→50Hz | 500ms | Machine fails |
| Machine Repair | Sine | C5-E5-G5 chord | 400ms | Ghost repairs |
| Ghost Message | Sine + Filter | 800→400Hz | 200ms | Chat message |
| Button Click | Sine | 800Hz | 50ms | UI interaction |
| Warning | Square | 600Hz × 2 | 100ms | Alert |
| Success | Sine | C5-E5 | 300ms | Success action |
| Ambient | Sine + Filter | 60Hz | Loop | Background |

## Usage

```typescript
import { useSound } from '@/lib/context/SoundContext';

function MyComponent() {
  const { playButtonClick } = useSound();
  
  return <button onClick={playButtonClick}>Click</button>;
}
```

## Settings

Configure in `/settings` → Visual Preferences:
- Enable/disable toggle
- Volume slider (0-100%)
- Test buttons for preview

Settings persist to localStorage.

## Technical Notes

- AudioContext created on initialization
- Oscillators generated per sound
- Minimal memory footprint
- No network requests
- Browser must support Web Audio API
