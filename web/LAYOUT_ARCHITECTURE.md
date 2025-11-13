# Layout Architecture Documentation

## Overview

The Ghost Factory Simulator uses a hierarchical layout system with the MainLayout component serving as the primary wrapper for all protected pages.

## Component Hierarchy

```
App Root (layout.tsx)
├── AuthProvider
│   ├── SoundProvider
│   │   ├── FactoryProvider
│   │   │   └── SimulationProvider
│   │   │       └── Page Content
│   │   │           └── MainLayout (for protected pages)
│   │   │               ├── ProtectedRoute
│   │   │               │   ├── Navbar
│   │   │               │   ├── Sidebar
│   │   │               │   ├── Main Content Area
│   │   │               │   └── FloatingAIChat (Global)
```

## MainLayout Component

**Location**: `src/components/layout/MainLayout.tsx`

The MainLayout component provides the standard application structure for all authenticated pages.

### Structure

```typescript
<ProtectedRoute>
  <div className="h-screen flex flex-col">
    {/* Top Navigation */}
    <Navbar />
    
    {/* Main Content Area */}
    <div className="flex-1 flex overflow-hidden">
      {/* Collapsible Sidebar */}
      <Sidebar collapsed={sidebarCollapsed} onToggle={handleToggleSidebar} />
      
      {/* Page Content */}
      <main className="flex-1 overflow-auto relative">
        {children}
      </main>
    </div>
    
    {/* Global AI Chat Assistant */}
    <FloatingAIChat />
  </div>
</ProtectedRoute>
```

### Key Features

1. **Authentication Protection**: Wraps all content in ProtectedRoute
2. **Responsive Sidebar**: Collapsible navigation with machine list
3. **Fixed Navbar**: Always visible top navigation with user menu
4. **Scrollable Content**: Main content area with independent scrolling
5. **Global AI Chat**: FloatingAIChat available on all pages

## Global Components

### FloatingAIChat

**Integration Point**: MainLayout component
**Availability**: All protected pages automatically
**Position**: Fixed bottom-right corner (z-index: 40)

The AI Chat Assistant is globally integrated into MainLayout, making it accessible from:
- Dashboard (`/`)
- AI Lab (`/ai-lab`)
- Simulation Room (`/simulation-room`)
- Analytics (`/analytics`)
- Settings (`/settings`)

**Benefits**:
- Single component instance across application
- Consistent positioning and behavior
- No manual integration required per page
- State preserved during navigation
- Simplified codebase maintenance

### Navbar

**Location**: `src/components/layout/Navbar.tsx`
**Height**: 64px (h-16)
**Features**:
- Ghost Factory branding
- System status indicator
- Alert notifications
- User account menu with logout

### Sidebar

**Location**: `src/components/layout/Sidebar.tsx`
**Width**: 256px (expanded) / 64px (collapsed)
**Features**:
- Navigation menu with icons
- Machine list with status indicators
- Collapsible toggle button
- Logout button

## Page Integration

### Using MainLayout

All protected pages should use MainLayout as their wrapper:

```typescript
import { MainLayout } from '@/components/layout/MainLayout';

export default function MyPage() {
  return (
    <MainLayout>
      {/* Your page content */}
    </MainLayout>
  );
}
```

### Pages Using MainLayout

1. **Dashboard** (`src/app/page.tsx`)
2. **AI Lab** (`src/app/ai-lab/page.tsx`)
3. **Simulation Room** (`src/app/simulation-room/page.tsx`)
4. **Analytics** (`src/app/analytics/page.tsx`)
5. **Settings** (`src/app/settings/page.tsx`)

### Public Pages (No MainLayout)

- **Login** (`src/app/login/page.tsx`) - Custom layout
- **Logout** (`src/app/logout/page.tsx`) - Minimal layout

## Responsive Behavior

### Mobile (< 768px)
- Sidebar can be collapsed to save space
- Navbar remains fixed at top
- Main content takes full width when sidebar collapsed
- FloatingAIChat remains in bottom-right

### Tablet (768px - 1024px)
- Sidebar typically expanded
- Comfortable spacing for all elements
- FloatingAIChat positioned appropriately

### Desktop (> 1024px)
- Full layout with expanded sidebar
- Optimal spacing and readability
- All components visible simultaneously

## Layout State Management

### Sidebar State
- Managed locally in MainLayout component
- `sidebarCollapsed`: boolean state
- `handleToggleSidebar`: toggle function
- State not persisted (resets on page refresh)

### Authentication State
- Managed by AuthContext
- ProtectedRoute checks authentication
- Redirects to `/login` if not authenticated

## Styling

### Container
```css
height: 100vh (h-screen)
display: flex
flex-direction: column
background: #0a0a0a
```

### Content Area
```css
flex: 1
display: flex
overflow: hidden
```

### Main Content
```css
flex: 1
overflow: auto
position: relative
```

## Z-Index Hierarchy

1. **FloatingAIChat**: z-40 (button), z-50 (panel)
2. **Navbar Dropdown**: z-50
3. **Sidebar**: z-10
4. **Main Content**: z-0

## Performance Considerations

- MainLayout renders once per navigation
- Sidebar state changes don't trigger full re-render
- FloatingAIChat state isolated from page content
- Efficient component memoization where appropriate

## Future Enhancements

- [ ] Persist sidebar collapsed state to localStorage
- [ ] Add breadcrumb navigation
- [ ] Implement page transition animations
- [ ] Add keyboard shortcuts for navigation
- [ ] Support for multiple layout variants
- [ ] Theme switcher integration

## Related Documentation

- `AUTHENTICATION.md` - Authentication system details
- `AI_CHAT_ASSISTANT.md` - FloatingAIChat component documentation
- `VISUAL_GUIDE.md` - Visual design and styling guidelines
- `README.md` - Project overview and setup

