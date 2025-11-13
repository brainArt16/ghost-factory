# Ghost Factory Simulator - Visual Style Guide

## 🎨 Color-Coded Component Map

### Layout Structure

#### Dashboard Layout
```
┌─────────────────────────────────────────────────────────────┐
│ 🧠 NAVBAR (#121212)                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Neon border (#00FFB2) - 2px                                 │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                   │
│ 📚       │ ⚙️ MAIN CONTENT                                  │
│ SIDEBAR  │ Gradient: #111111 → #0B0B0C                      │
│ #1C1C1E  │                                                   │
│          │ ┌─────────────────────────────────────────────┐  │
│ [Icon]   │ │ 📊 MACHINE CARD                             │  │
│ [Icon]   │ │ #2A2A2C (80% opacity)                       │  │
│ [Icon]   │ │ Border: #00FFB2/20                          │  │
│          │ │ Rounded: 2xl                                │  │
│ Hover:   │ └─────────────────────────────────────────────┘  │
│ #00FFB2  │                                                   │
│          │ ┌─────────────────────────────────────────────┐  │
│          │ │ 📊 DETAILS PANEL                            │  │
│          │ │ #2A2A2C (80% opacity)                       │  │
│          │ │                                             │  │
│          │ │ ┌─────────────────────────────────────────┐ │  │
│          │ │ │ 👁️ INFO SECTION                         │ │  │
│          │ │ │ #141414                                 │ │  │
│          │ │ │ Border: #00FFB2/10                      │ │  │
│          │ │ └─────────────────────────────────────────┘ │  │
│          │ └─────────────────────────────────────────────┘  │
└──────────┴──────────────────────────────────────────────────┘
```

#### Simulation Room Layout
```
┌─────────────────────────────────────────────────────────────┐
│ 🧠 NAVBAR (#121212)                                         │
│ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ Neon border (#00FFB2) - 2px                                 │
├──────────────┬──────────────────────────────────────────────┤
│              │ 🏭 Factory Simulation Map                    │
│ 🎛️ CONTROL  │ ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ │
│ PANEL        │ Border: #00FFB2/10                           │
│ (320-384px)  │                                              │
│              │ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐  │
│ Stats        │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │  │
│ Controls     │ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘  │
│ Activity     │ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐  │
│ Feed         │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │ │ 🔮 │  │
│              │ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘  │
│              │                                              │
│              │ Grid: 2-6 columns (responsive)               │
│              │ Centered with max-width                      │
│              │                                              │
│              │                      ┌──────────────────┐    │
│              │                      │ 🧠 AI Link       │    │
│              │                      │ (Fixed bottom)   │    │
│              │                      └──────────────────┘    │
└──────────────┴──────────────────────────────────────────────┘

Mobile Layout (stacked):
┌─────────────────────┐
│ 🧠 NAVBAR           │
├─────────────────────┤
│ 🎛️ CONTROL PANEL   │
├─────────────────────┤
│ 🏭 Header           │
├─────────────────────┤
│ ┌────┐ ┌────┐      │
│ │ 🔮 │ │ 🔮 │      │
│ └────┘ └────┘      │
│ ┌────┐ ┌────┐      │
│ │ 🔮 │ │ 🔮 │      │
│ └────┘ └────┘      │
│                     │
│ 🧠 AI Link          │
└─────────────────────┘
```

## Component Styling Reference

### 🧠 Navbar
```css
Background: #121212
Border Bottom: 2px solid #00FFB2
Height: 64px (h-16)
Padding: 24px (px-6)

Elements:
- Logo: 👻 + "Ghost Factory"
- Status Indicator: Dot with glow (#00FFB2)
- Alerts: Red badge (#ff3366)
- Account: Card (#2A2A2C)
```

### 📚 Sidebar
```css
Background: #1C1C1E
Border Right: 1px solid #00FFB2/20
Width: 256px (w-64) / 64px (w-16) collapsed

Navigation Items:
- Default: text-[#a0a0a0]
- Hover: bg-[#2A2A2C] text-[#00FFB2]
- Active: bg-[#00FFB2]/10 text-[#00FFB2]
         shadow-[0_0_10px_rgba(0,255,178,0.2)]

Machine List:
- Status dot: #00FFB2 (running)
- Hover: bg-[#2A2A2C] text-[#00FFB2]
```

### 📊 Machine Card
```css
Background: #2A2A2C
Opacity: 80%
Border: 2px solid (dynamic)
Border Radius: 16px (rounded-2xl)
Padding: 16px (p-4)
Transform Style: preserve-3d
Perspective: 1000px

States:
- Default: Subtle border glow
- Hover: scale(1.08) + 3D tilt effect
  * rotateY: 5deg
  * rotateX: -5deg
  * z: 50px
  * Spring animation (stiffness: 300, damping: 20)
- Selected: border-[#00FFB2]
  * Automatically moves to first position in grid
  * Smooth layout animation (spring: stiffness 350, damping 30)
- Low Health: Pulsing red indicator dot

Gauges:
- Healthy (≥70%): #00FFB2
- Warning (30-70%): #ffaa00
- Critical (<30%): #ff3366

Interactions:
- Click to select/deselect machine
- Selected machine reorders to top-left position
- Layout transitions use Framer Motion's layout prop
```

### 📊 Details Panel
```css
Background: #2A2A2C
Opacity: 80%
Border: 1px solid #00FFB2/20
Border Radius: 16px (rounded-2xl)
Padding: 24px (p-6)

Layout:
- Sticky header with backdrop blur
- Scrollable content area (max-height: 600px)
- Custom scrollbar styling
- Fade-in animation on appearance

Header (Sticky):
- Position: sticky top-0 z-10
- Background: #111111/95 (semi-transparent)
- Backdrop Filter: blur(sm)
- Padding Bottom: 12px md:16px

Content Area:
- Max Height: 600px
- Overflow: auto (vertical scroll)
- Padding Right: 8px (for scrollbar)
- Custom scrollbar class

Sections:
- Header: border-b border-[#00FFB2]/20
- Metrics Grid: 2x2 or 4 columns
- Info Section: bg-[#141414] border-[#00FFB2]/10

Metric Cards:
- Background: #141414
- Border: #00FFB2/10
- Value Color: Dynamic (#00FFB2, #ffaa00, #ff3366)

Animation:
- initial: { opacity: 0, y: 20 }
- animate: { opacity: 1, y: 0 }
- duration: 0.3s
```

### 💀 Buttons
```css
Primary Button:
- Background: #00FFB2
- Text: Black → White (on hover)
- Hover: bg-[#00dd99]
- Glow: 0 0 20px rgba(0, 255, 178, 0.5)
- Animation: Pulsing glow when active

Secondary Button:
- Background: #2A2A2C
- Border: 1px solid #00FFB2
- Text: White → #00FFB2 (on hover)
- Hover: bg-[#3a3a3a]

Danger Button:
- Background: #ff3366
- Text: White
- Hover: bg-[#dd2255]
```

### 👻 Ghost Chat Panel
```css
Background: #2A2A2C
Opacity: 80%
Border: 1px solid #00FFB2/20
Border Radius: 16px (rounded-2xl)

Header:
- Border Bottom: #00FFB2/20
- Icon: 👻
- Message Count: text-gray-500

Messages:
- Slide-in animation
- Type-based colors:
  * Info: border-blue-500/30
  * Warning: border-amber-500/30
  * Repair: border-green-500/30
  * Interference: border-purple-500/30
```

### 🏭 Simulation Room Components

#### Factory Control Panel (Sidebar)
```css
Width: 320px (lg), 384px (xl)
Flex: flex-shrink-0
Background: Inherits from component
Responsive: Stacks on top on mobile

Layout:
- flex-col lg:flex-row (responsive direction)
- overflow-hidden for proper scrolling
```

#### Machine Orb Grid
```css
Container:
- flex-1 (takes remaining space)
- overflow-auto (scrollable)
- padding: 24px (p-6)

Grid:
- max-width: 1280px (max-w-7xl)
- margin: auto (centered)
- grid-cols-2 sm:grid-cols-3 md:grid-cols-4
  lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6
- gap: 24px md:32px (gap-6 md:gap-8)

Empty State:
- Background: #1A1A1A
- Border: 1px solid #00FFB2/20
- Border Radius: 8px (rounded-lg)
- Padding: 48px (p-12)
- Centered with flex
```

#### Page Header
```css
Padding: 24px 24px 16px (p-6 pb-4)
Border Bottom: 1px solid #00FFB2/10
Background: Transparent

Title:
- text-2xl md:text-3xl
- font-bold
- color: #00FFB2
- font-family: Orbitron
```

#### AI Link Indicator
```css
Position: absolute bottom-6 right-6
Fixed positioning within container
Visible on all screen sizes
```

#### Background Gradient
```css
from-[#050608] via-[#0a0a0f] to-[#0d0d12]
Direction: gradient-to-br (bottom-right)
Creates depth and atmosphere
```

### 📈 Metrics Graph
```css
Container:
- Background: #141414
- Border: 1px solid #00FFB2/10
- Border Radius: 8px (rounded-lg)
- Padding: 16px (p-4)

Chart Lines:
- Speed: #00FFB2 (2px stroke)
- Temperature: #ffaa00 (2px stroke)
- Errors: #ff3366 (2px stroke)

Grid:
- Stroke: #2a2a2a
- Dash: 3 3
```

## Glow Effects

### Primary Glow (Interactive Elements)
```css
/* Subtle */
box-shadow: 0 0 10px rgba(0, 255, 178, 0.2)

/* Medium */
box-shadow: 0 0 20px rgba(0, 255, 178, 0.3)

/* Strong */
box-shadow: 0 0 30px rgba(0, 255, 178, 0.6)

/* Pulsing Animation */
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 178, 0.4) }
  50% { box-shadow: 0 0 30px rgba(0, 255, 178, 0.6) }
}
```

### Status Glows
```css
/* Running */
shadow-[0_0_10px_rgba(0,255,178,0.5)]

/* Warning */
shadow-[0_0_10px_rgba(255,170,0,0.5)]

/* Error */
shadow-[0_0_10px_rgba(255,51,102,0.5)]
```

## Typography

### Headings
```css
Font Family: 'Orbitron' (--font-heading)
Color: #ffffff
Sizes:
- h1: text-2xl md:text-3xl (24px → 30px)
- h2: text-lg md:text-xl (18px → 20px)
- h3: text-base md:text-lg (16px → 18px)
```

### Body Text
```css
Font Family: 'Inter' (--font-body)
Colors:
- Primary: #ffffff
- Secondary: #a0a0a0
- Muted: #666666
```

### Monospace (Metrics)
```css
Font Family: 'JetBrains Mono' (--font-mono)
Usage: Numeric values, metrics, codes
```

## Spacing & Layout

### Container Padding
```css
Mobile: p-4 (16px)
Tablet: p-6 (24px)
Desktop: p-6 (24px)
```

### Grid Gaps
```css
Mobile: gap-4 (16px)
Desktop: gap-6 (24px)
```

### Border Radius
```css
Cards: rounded-2xl (16px)
Buttons: rounded-lg (8px)
Small Elements: rounded-md (6px)
```

### Scrollbars
```css
/* Custom scrollbar for details panel */
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: #0F0F0F;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #00FFB2;
  border-radius: 4px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #00dd99;
}
```

## Responsive Breakpoints

```css
sm: 640px   /* Small tablets */
md: 768px   /* Tablets */
lg: 1024px  /* Small desktops */
xl: 1280px  /* Large desktops */
```

### Layout Changes

#### Dashboard
- **Mobile**: Single column, stacked layout
- **Tablet (md)**: 2-column machine grid
- **Desktop (lg)**: 3-column layout with sidebar
- **Large (xl)**: Full 3-column dashboard

#### Simulation Room
- **Mobile (default)**: 2-column grid, stacked control panel
- **Small (sm)**: 3-column grid
- **Medium (md)**: 4-column grid
- **Large (lg)**: 4-column grid, sidebar appears (320px)
- **XL**: 5-column grid, wider sidebar (384px)
- **2XL**: 6-column grid for maximum density

## Animation Guidelines

### Transitions
```css
/* Standard */
transition-all duration-200

/* Smooth */
transition-all duration-300

/* Slow */
transition-all duration-500
```

### Hover Effects
```css
/* Scale */
hover:scale-1.02

/* 3D Scale with Tilt (Machine Cards) */
hover:scale-1.08 + rotateY(5deg) + rotateX(-5deg)
transform-style: preserve-3d
perspective: 1000px

/* Glow */
hover:shadow-[0_0_20px_rgba(0,255,178,0.5)]

/* Color */
hover:text-[#00FFB2]
hover:bg-[#2A2A2C]
```

### Entrance Animations
```css
/* Fade In */
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}

/* Slide Up */
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}

/* Scale */
initial={{ scale: 0.95 }}
animate={{ scale: 1 }}
```

### Layout Animations
```css
/* Machine Grid Reordering */
layout (Framer Motion)
transition={{
  layout: {
    type: 'spring',
    stiffness: 350,
    damping: 30,
  }
}}

/* Use Case: When a machine is selected, it smoothly animates
   to the first position in the grid while other machines
   shift to accommodate the change */
```

## Accessibility

### Contrast Ratios
- White on #121212: 15.3:1 ✓
- #00FFB2 on #121212: 11.2:1 ✓
- #a0a0a0 on #121212: 7.8:1 ✓

### Focus States
```css
focus:outline-2
focus:outline-[#00FFB2]
focus:outline-offset-2
```

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

**Note**: All colors use the ghostly neon green (#00FFB2) as the primary accent, creating a cohesive haunted factory atmosphere while maintaining excellent readability and visual hierarchy.
