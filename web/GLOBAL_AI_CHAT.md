# Global AI Chat Assistant

## Overview

The FloatingAIChat component is now globally available across all pages by integrating it into the MainLayout component, ensuring consistent access to AI assistance throughout the application.

## Implementation

### Location
**File**: `web/src/components/layout/MainLayout.tsx`

### Integration
```tsx
<ProtectedRoute>
  <div className="h-screen flex flex-col bg-[#0a0a0a]">
    <Navbar />
    <div className="flex-1 flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-auto relative">
        {children}
      </main>
    </div>
    
    {/* Floating AI Chat - Available on all pages */}
    <FloatingAIChat />
  </div>
</ProtectedRoute>
```

## Pages with AI Chat

All pages using MainLayout now have the FloatingAIChat:

1. ✅ **Dashboard** (`/`)
2. ✅ **AI Lab** (`/ai-lab`)
3. ✅ **Simulation Room** (`/simulation-room`)
4. ✅ **Analytics** (`/analytics`)
5. ✅ **Settings** (`/settings`)

## Benefits

### Before
- ❌ Manually added to each page
- ❌ Inconsistent availability
- ❌ Easy to forget on new pages
- ❌ Duplicate code

### After
- ✅ Automatically available everywhere
- ✅ Consistent user experience
- ✅ Single source of truth
- ✅ DRY (Don't Repeat Yourself)
- ✅ Easy maintenance
- ✅ New pages get it automatically

## Positioning

### Fixed Position
- Bottom-right corner
- 24px from bottom and right
- Z-index: 40 (above content, below modals)
- Always visible and accessible

### Responsive
- Adapts to mobile screens
- Chat panel adjusts width
- Touch-friendly on mobile
- Maintains functionality

## Context Awareness

The AI assistant has access to:
- Factory state (via FactoryContext)
- Machine data
- Real-time metrics
- Simulation status

Works consistently across all pages because:
- Context providers in root layout
- Global state management
- No page-specific dependencies

## User Experience

### Consistency
- Same position on all pages
- Same behavior everywhere
- Familiar interaction pattern
- No learning curve

### Accessibility
- Always one click away
- No need to navigate to specific page
- Context-aware responses
- Persistent across navigation

## Technical Details

### Component Hierarchy
```
RootLayout
└── AuthProvider
    └── SoundProvider
        └── FactoryProvider
            └── SimulationProvider
                └── MainLayout
                    ├── Navbar
                    ├── Sidebar
                    ├── Main Content (pages)
                    └── FloatingAIChat ← Global
```

### State Management
- Uses React Context
- Accesses FactoryContext
- Accesses SoundContext
- No props drilling needed

### Performance
- Single instance across app
- Memoized responses
- Efficient re-renders
- Minimal overhead

## Excluded Pages

Pages that DON'T use MainLayout (and don't have chat):
- `/login` - Public page
- `/logout` - Transition page

This is intentional as these are authentication pages.

## Adding to New Pages

New pages automatically get the FloatingAIChat by using MainLayout:

```tsx
import { MainLayout } from '@/components/layout/MainLayout';

export default function NewPage() {
  return (
    <MainLayout>
      {/* Your page content */}
      {/* FloatingAIChat is automatically included */}
    </MainLayout>
  );
}
```

## Customization

### Disable on Specific Pages
If needed, you can hide the chat on specific pages:

```tsx
// In FloatingAIChat.tsx
const pathname = usePathname();
if (pathname === '/specific-page') return null;
```

### Page-Specific Behavior
The chat can adapt based on current page:

```tsx
const pathname = usePathname();
const greeting = pathname === '/analytics' 
  ? 'Ask me about analytics!'
  : 'How can I help?';
```

## Maintenance

### Single Point of Update
- Update MainLayout to affect all pages
- Change position globally
- Modify behavior once
- Fix bugs in one place

### Version Control
- Easy to track changes
- Clear git history
- Simple code reviews
- Reduced merge conflicts

## Testing

### Test Coverage
- [x] Appears on all main pages
- [x] Maintains position across navigation
- [x] Context access works everywhere
- [x] Responsive on all pages
- [x] No duplicate instances
- [x] Performance acceptable

### Browser Testing
- [x] Chrome/Edge
- [x] Firefox
- [x] Safari
- [x] Mobile browsers

## Future Enhancements

- [ ] Page-specific AI personalities
- [ ] Context-aware suggestions
- [ ] Quick actions per page
- [ ] Page-specific help topics
- [ ] Analytics integration
- [ ] User preferences (position, size)
- [ ] Keyboard shortcut to open
- [ ] Notification badges

## Files Modified

1. `web/src/components/layout/MainLayout.tsx` - Added FloatingAIChat
2. `web/src/app/page.tsx` - Removed duplicate
3. `web/src/app/simulation-room/page.tsx` - Removed duplicate

## Dependencies

- MainLayout component
- FloatingAIChat component
- FactoryContext
- SoundContext
- React Router (usePathname)

## Migration Notes

### Before (Per-Page)
```tsx
// In each page
import { FloatingAIChat } from '@/components/ai-chat';

export default function Page() {
  return (
    <MainLayout>
      {/* content */}
      <FloatingAIChat />
    </MainLayout>
  );
}
```

### After (Global)
```tsx
// In MainLayout only
export function MainLayout({ children }) {
  return (
    <div>
      {/* layout */}
      <FloatingAIChat />
    </div>
  );
}

// In pages - no import needed
export default function Page() {
  return (
    <MainLayout>
      {/* content */}
      {/* FloatingAIChat automatically available */}
    </MainLayout>
  );
}
```

## Best Practices

1. ✅ Keep in MainLayout for global access
2. ✅ Use context for state management
3. ✅ Maintain single instance
4. ✅ Test on all pages after changes
5. ✅ Document any page-specific behavior
6. ✅ Consider mobile experience
7. ✅ Ensure accessibility

## Troubleshooting

### Chat Not Appearing
- Check MainLayout import
- Verify page uses MainLayout
- Check z-index conflicts
- Inspect console for errors

### Context Not Working
- Verify providers in root layout
- Check context import paths
- Ensure proper nesting

### Performance Issues
- Check for multiple instances
- Verify memoization
- Profile component renders
