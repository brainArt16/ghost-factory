# 🧠 AI Lab - Visual Component Guide

## Page Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│ 🧠 Ghost Brain Control Room                                         │
│ AI-powered simulation intelligence and real-time analytics          │
├──────────────────┬──────────────────────┬──────────────────────────┤
│                  │                      │                          │
│  ⚙️ SIMULATION   │   👻 GHOST BRAIN    │   📊 VISUAL INTEL       │
│     FEED         │      CONSOLE        │                          │
│                  │                      │                          │
│ ┌──────────────┐ │ ┌────────────────┐  │ ┌──────────────────────┐ │
│ │ Avg Speed    │ │ │ 👻 Ask Ghost   │  │ │   Neural Network     │ │
│ │ 72 RPM       │ │ │                │  │ │                      │ │
│ │              │ │ │ [Chat History] │  │ │    [Predict]         │ │
│ │ Avg Power    │ │ │                │  │ │       |              │ │
│ │ 65 kW        │ │ │ User: Check    │  │ │  [Speed] [Power]     │ │
│ │              │ │ │ health         │  │ │      \ | /           │ │
│ │ Avg Temp     │ │ │                │  │ │      [Core]          │ │
│ │ 45 °C        │ │ │ Ghost: All     │  │ │      / | \           │ │
│ │              │ │ │ systems OK!    │  │ │  [Temp] [Health]     │ │
│ │ Avg Health   │ │ │                │  │ │       |              │ │
│ │ 85 %         │ │ │ [Thinking...]  │  │ │   [Optimize]         │ │
│ │              │ │ │                │  │ │                      │ │
│ │ Total Errors │ │ └────────────────┘  │ └──────────────────────┘ │
│ │ 3            │ │                      │                          │
│ └──────────────┘ │ ┌────────────────┐  │ ┌──────────────────────┐ │
│                  │ │ [Input field]  │  │ │ Energy Balance: 92%  │ │
│ ┌──────────────┐ │ │ [Ask] button   │  │ │ ████████████░░░░░░   │ │
│ │ Mode: Auto   │ │ └────────────────┘  │ └──────────────────────┘ │
│ └──────────────┘ │                      │                          │
│                  │ Quick Actions:       │ ┌──────────────────────┐ │
│ ┌──────────────┐ │ [Check health]       │ │ 🔮 Ghost Brain       │ │
│ │ ▶️ Start     │ │ [Optimize]           │ │ predicts 87% chance  │ │
│ │   Simulation │ │ [Predict failures]   │ │ of overload in 5min  │ │
│ └──────────────┘ │                      │ │                      │ │
│                  │                      │ │ Confidence: 87%      │ │
│ 3 machines active│                      │ └──────────────────────┘ │
│                  │                      │                          │
│                  │                      │ 🧠 Neural network active │
│                  │                      │ Learning rate: 0.0025    │
└──────────────────┴──────────────────────┴──────────────────────────┘
├─────────────────────────────────────────────────────────────────────┤
│ ⬛ FACTORY MOOD BAR                                                 │
│                                                                     │
│ Factory mood: [✨ Optimal] All systems performing excellently       │
│ Sync: 45ms | 📊 Data Points: 127 | 🧠 AI: Active | 👻 Agents: Online│
└─────────────────────────────────────────────────────────────────────┘
```

## Component Breakdown

### 1. Simulation Feed Panel (Left)

```
┌─────────────────────────┐
│ ⚙️ Simulation Feed      │
├─────────────────────────┤
│                         │
│ ┌─────────────────────┐ │
│ │ Avg Speed:   72 RPM │ │ ← Color: #00FFB2
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Avg Power:   65 kW  │ │ ← Color: #00FFB2
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Avg Temp:    45 °C  │ │ ← Color: #00FFB2
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Avg Health:  85 %   │ │ ← Color: #00FFB2
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Total Errors: 3     │ │ ← Color: #666666
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ Mode: Auto          │ │
│ └─────────────────────┘ │
│                         │
│ ┌─────────────────────┐ │
│ │ ▶️ Start Simulation │ │ ← Glowing button
│ └─────────────────────┘ │
│                         │
│ 3 machines active       │
└─────────────────────────┘
```

**Animations**:
- Slide in from left (x: -30 → 0)
- Metric values pulse on update
- Button glows when active

---

### 2. Ghost Brain Console (Center)

```
┌──────────────────────────────┐
│ 👻 Ask the Ghost Brain       │
├──────────────────────────────┤
│                              │
│ ┌──────────────────────────┐ │
│ │ 👻 Ghost Brain           │ │
│ │ initialized. Ask me...   │ │
│ │ [00:01:32]               │ │
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │ Check health             │ │ ← User message
│ │ [00:01:35]               │ │   (green border)
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │ 👻 All systems running   │ │ ← Ghost response
│ │ smoothly! Average health │ │   (purple border)
│ │ is 85.3%. Spirits are    │ │
│ │ pleased.                 │ │
│ │ [00:01:37]               │ │
│ └──────────────────────────┘ │
│                              │
│ ┌──────────────────────────┐ │
│ │ ● Ghost is thinking...   │ │ ← Pulsing indicator
│ └──────────────────────────┘ │
│                              │
├──────────────────────────────┤
│ [Input: Ask about factory...] │
│ [Ask] button                 │
├──────────────────────────────┤
│ Quick Actions:               │
│ [Check health] [Optimize]    │
│ [Predict failures]           │
└──────────────────────────────┘
```

**Animations**:
- Scale in from center (scale: 0.95 → 1)
- Messages slide up + fade in
- Thinking indicator pulses
- Scroll auto-follows new messages

---

### 3. Visual Intelligence Panel (Right)

```
┌────────────────────────────────┐
│ 📊 Visual Intelligence         │
├────────────────────────────────┤
│                                │
│    Neural Network Graph        │
│                                │
│         [Predict]              │
│            |                   │
│      [Speed] [Power]           │
│          \ | /                 │
│          [Core] ← Pulsing glow │
│          / | \                 │
│      [Temp] [Health]           │
│            |                   │
│        [Optimize]              │
│                                │
│    GHOST BRAIN CORE            │
│    SpecterNet v3.1             │
│                                │
├────────────────────────────────┤
│ Energy Balance                 │
│ ████████████░░░░░░░░ 92%       │
├────────────────────────────────┤
│ 🔮 Ghost Brain Prediction      │
│                                │
│ All systems operating within   │
│ normal parameters              │
│                                │
│ Confidence: 95%                │
├────────────────────────────────┤
│ 🧠 Neural network active       │
│ Learning rate: 0.0025          │
└────────────────────────────────┘
```

**Animations**:
- Slide in from right (x: 30 → 0)
- Core pulses continuously
- Connection lines draw on load
- Nodes scale on hover
- Energy bar animates width

---

### 4. Factory Mood Bar (Bottom)

```
┌─────────────────────────────────────────────────────────────┐
│ Factory Mood: [✨ Optimal] All systems performing excellently│
│                                                             │
│ ● Sync: 45ms | 📊 Data: 127 | 🧠 AI: Active | 👻 Agents: OK│
└─────────────────────────────────────────────────────────────┘
```

**Mood States**:
```
✨ Optimal   → Green (#00FFB2)   → Health > 80%
🟢 Stable    → Cyan (#5CE1E6)    → Health > 50%
⚠️ Unstable  → Amber (#ffaa00)   → Health < 50%
🔥 Chaotic   → Orange (#ff6b35)  → Errors > 33%
🚨 Critical  → Red (#ff3366)     → Failures > 50%
💤 Dormant   → Gray (#666666)    → Not running
```

**Animations**:
- Slide up from bottom (y: 20 → 0)
- Mood badge pulses with glow
- Status indicators blink
- Recovery bar animates for critical states

---

## Color Reference

### Panel Backgrounds
```css
bg-[#2A2A2C] bg-opacity-80  /* Main panels */
bg-[#141414]                 /* Nested sections */
bg-black/50                  /* Chat console */
```

### Borders
```css
border-[#00FFB2]/30  /* Primary panels */
border-[#9b5de5]/30  /* Ghost console */
border-[#00FFB2]/20  /* Mood bar */
border-[#00FFB2]/10  /* Nested elements */
```

### Text Colors
```css
text-[#00FFB2]  /* Headings, primary */
text-[#5CE1E6]  /* Secondary accents */
text-[#9b5de5]  /* Ghost theme */
text-gray-200   /* Body text */
text-gray-400   /* Labels */
text-gray-600   /* Muted */
```

### Status Colors
```css
#00FFB2  /* Healthy/Success */
#ffaa00  /* Warning */
#ff6b35  /* Error */
#ff3366  /* Critical */
#666666  /* Neutral/Inactive */
```

---

## Responsive Breakpoints

### Mobile (< 768px)
```
┌─────────────────┐
│ Simulation Feed │
├─────────────────┤
│ Ghost Console   │
├─────────────────┤
│ Visual Intel    │
├─────────────────┤
│ Mood Bar        │
└─────────────────┘
```

### Tablet (768px - 1024px)
```
┌──────────────┬──────────────┐
│ Simulation   │ Ghost        │
│ Feed         │ Console      │
├──────────────┴──────────────┤
│ Visual Intelligence         │
├─────────────────────────────┤
│ Mood Bar                    │
└─────────────────────────────┘
```

### Desktop (> 1024px)
```
┌──────┬──────────┬──────┐
│ Feed │ Console  │ Intel│
├──────┴──────────┴──────┤
│ Mood Bar               │
└────────────────────────┘
```

---

## Animation Timeline

```
0ms    → Page loads
100ms  → Header fades in
200ms  → Left panel slides in
300ms  → Center panel scales in
400ms  → Right panel slides in
500ms  → Mood bar slides up
600ms  → Neural graph draws
1000ms → All animations complete
```

---

## Interaction States

### Hover Effects
- Panels: Subtle lift (translateY: -2px)
- Buttons: Glow intensifies
- Neural nodes: Scale up + show label
- Quick actions: Border color change

### Active States
- Running simulation: Pulsing glow on controls
- Thinking AI: Animated dot pulse
- Critical mood: Flashing border
- Active metrics: Scale pulse

### Focus States
- Input field: Border color #00FFB2
- Buttons: Outline with offset
- Links: Underline + color change

---

## Typography

### Headings
```css
font-family: 'Orbitron'
font-size: text-lg md:text-xl
color: #00FFB2
font-weight: semibold
```

### Body Text
```css
font-family: 'Inter'
font-size: text-sm
color: #e0e0e0
line-height: relaxed
```

### Monospace (Metrics)
```css
font-family: 'JetBrains Mono'
font-size: text-lg
font-weight: bold
```

---

## Accessibility

### ARIA Labels
- Buttons: Descriptive labels
- Inputs: Placeholder + label
- Status: Live regions for updates

### Keyboard Navigation
- Tab: Navigate between panels
- Enter: Submit chat message
- Escape: Close modals
- Arrow keys: Navigate quick actions

### Screen Reader Support
- Semantic HTML structure
- Alt text for icons
- Status announcements
- Error messages

---

**Visual Guide Version**: 1.0.0  
**Last Updated**: 2025-01-13
