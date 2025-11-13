# Ghost Factory Simulator - Color Scheme Reference

## 🎨 Updated Color Palette

### Primary Colors
- **Neon Green (Primary)**: `#00FFB2` - Main accent color for interactive elements, borders, and highlights
- **Background Gradient**: `#111111` → `#0B0B0C` - Main content area gradient

### Component-Specific Colors

#### 🧠 Navbar
- **Background**: `#121212`
- **Border**: `#00FFB2` (2px bottom border)
- **Purpose**: Defines app identity and page title with neon accent

#### 📚 Sidebar
- **Background**: `#1C1C1E`
- **Border**: `#00FFB2` with 20% opacity (`#00FFB2/20`)
- **Hover State**: Text color changes to `#00FFB2`
- **Active Item**: Background `#00FFB2/10` with glow effect
- **Purpose**: Navigation zone with icons and ghostly hover effects

#### ⚙️ Main Content
- **Background**: Gradient from `#111111` to `#0B0B0C`
- **Purpose**: Core simulation area with depth

#### 📊 Widgets / Cards
- **Background**: `#2A2A2C` with 80% opacity
- **Border**: `#00FFB2` with 20% opacity (`#00FFB2/20`)
- **Border Radius**: `rounded-2xl` (16px)
- **Purpose**: Visual panels with soft glow effect

Examples:
- Machine Cards
- Machine Details Panel
- Ghost Chat Panel
- Metrics containers

#### 💀 Buttons & Controls
- **Primary Button**: 
  - Background: `#00FFB2`
  - Text: Black (default), White (on hover)
  - Hover: `#00dd99` with text color transition
  - Glow: `0 0 20px rgba(0, 255, 178, 0.5)`

- **Secondary Button**:
  - Background: `#2A2A2C`
  - Border: `#00FFB2`
  - Hover: Text changes to `#00FFB2`

- **Danger Button**:
  - Background: `#ff3366`
  - Hover: `#dd2255`

#### 👁️ HUD Bar / Info Sections
- **Background**: `#141414`
- **Border**: `#00FFB2` with 10% opacity (`#00FFB2/10`)
- **Purpose**: Additional information sections, metrics displays

### Status Colors

#### Machine Status
- **Running**: `#00FFB2` (Neon green)
- **Idle**: `#ffaa00` (Amber)
- **Error**: `#ff6b35` (Orange)
- **Failed**: `#ff3366` (Red)

#### Health Indicators
- **Healthy (≥70%)**: `#00FFB2`
- **Warning (30-70%)**: `#ffaa00`
- **Critical (<30%)**: `#ff3366`

### Glow Effects

#### Primary Glow
- **Light**: `rgba(0, 255, 178, 0.2)`
- **Medium**: `rgba(0, 255, 178, 0.3)`
- **Strong**: `rgba(0, 255, 178, 0.6)`

#### Usage Examples
```css
/* Navbar border */
border-b-2 border-[#00FFB2]

/* Card with glow */
bg-[#2A2A2C] bg-opacity-80 border border-[#00FFB2]/20 rounded-2xl

/* Button hover with glow */
hover:text-[#00FFB2] shadow-[0_0_10px_rgba(0,255,178,0.5)]

/* Active navigation item */
bg-[#00FFB2]/10 text-[#00FFB2] shadow-[0_0_10px_rgba(0,255,178,0.2)]
```

### Text Colors
- **Primary Text**: `#ffffff` (White)
- **Secondary Text**: `#a0a0a0` (Light gray)
- **Muted Text**: `#666666` (Dark gray)

### Background Layers
1. **Base**: `#111111` → `#0B0B0C` (gradient)
2. **Surface**: `#2A2A2C` (cards, panels)
3. **Elevated**: `#1C1C1E` (sidebar)
4. **Navbar**: `#121212` (top bar)
5. **HUD/Info**: `#141414` (nested sections)

## Implementation Notes

### Tailwind Classes
The color scheme uses a mix of:
- Custom hex colors: `bg-[#00FFB2]`
- Opacity modifiers: `border-[#00FFB2]/20`
- Gradient utilities: `bg-gradient-to-b from-[#111111] to-[#0B0B0C]`

### CSS Variables
Global CSS variables are defined in `globals.css`:
```css
--primary: #00FFB2;
--navbar: #121212;
--sidebar: #1C1C1E;
--surface: #2A2A2C;
--surface-light: #141414;
--background: #111111;
--background-dark: #0B0B0C;
```

### Animation & Transitions
All interactive elements use smooth transitions:
- Color transitions: `transition-all`
- Hover effects with glow
- Pulsing animations for active states

## Accessibility
- High contrast between text and backgrounds
- Clear visual hierarchy with color coding
- Status indicators use both color and icons
- Reduced motion support in CSS
