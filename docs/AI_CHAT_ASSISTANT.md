# AI Chat Assistant

## Overview

An animated floating ghost emoji button that opens an AI-powered chat interface for real-time factory insights, machine status queries, and intelligent suggestions.

## Features

### 1. Floating Magic Wand Button ✨

**Visual Design**:
- Animated magic wand emoji (🪄)
- Gradient background (cyan to teal)
- Pulsing glow effect
- Floating animation (up/down)
- Gentle rotation
- Hover scale effect

**Position**:
- Fixed bottom-right corner
- 24px from bottom and right edges
- Always visible above other content
- Z-index: 40

**Animations**:
- Vertical float: 2s loop
- Rotation: 3s loop
- Glow pulse: 2s loop
- Hover scale: 1.1x
- Tap scale: 0.95x

### 2. Chat Interface 💬

**Layout**:
- Width: 384px (96 units)
- Height: 500px
- Responsive: Adapts to mobile screens
- Position: Above floating button
- Dark theme with cyan accents

**Components**:
1. **Header**
   - Genie emoji (🧞) with rotation animation
   - Title: "AI Ghost Assistant"
   - Subtitle: "Always watching your factory"
   - Close button

2. **Message Area**
   - Scrollable message list
   - User messages (right-aligned, cyan)
   - AI messages (left-aligned, dark)
   - Timestamps
   - Auto-scroll to latest message

3. **Typing Indicator**
   - Three animated dots
   - Bouncing animation
   - Shows when AI is "thinking"

4. **Input Area**
   - Text input field
   - Send button
   - Enter key support
   - Helpful prompt text

### 3. AI Intelligence 🤖

The AI assistant can answer questions about:

#### Machine Status
**Queries**: "status", "how are machines"
**Response**: 
- Total machine count
- Running machines
- Failed machines
- Average health percentage
- Overall assessment

#### Health Monitoring
**Queries**: "health", "condition"
**Response**:
- List of machines with low health
- Specific health percentages
- Maintenance recommendations

#### Performance Metrics
**Queries**: "performance", "efficiency"
**Response**:
- Average power consumption
- Average temperature
- Temperature warnings
- Optimization suggestions

#### Failure Detection
**Queries**: "fail", "broken", "error"
**Response**:
- List of failed/error machines
- Machine names and status
- Repair recommendations

#### Suggestions
**Queries**: "suggest", "recommend", "advice"
**Response**:
- Prioritized action items
- Repair recommendations
- Maintenance suggestions
- Cooling recommendations
- Priority level (High/Medium/Low)

#### Help
**Queries**: "help", "what can you do"
**Response**:
- List of capabilities
- Example questions
- Usage guidance

### 4. Smart Features

**Context-Aware Responses**:
- Analyzes real-time factory data
- Provides specific machine names
- Calculates metrics on-the-fly
- Prioritizes critical issues

**Natural Language**:
- Understands various phrasings
- Case-insensitive matching
- Keyword-based detection
- Friendly, conversational tone

**Visual Feedback**:
- Sound effects on send/receive
- Typing indicator
- Smooth animations
- Message timestamps

## Usage Examples

### Example Conversations

**User**: "What's the status?"
**AI**: 
```
📊 Factory Status:
• 5 total machines
• 4 running smoothly
• 1 need attention
• Average health: 72%

⚠️ Some machines need monitoring.
```

**User**: "Any suggestions?"
**AI**:
```
💡 Recommendations:
1. 🔧 Repair 1 failed machine(s)
2. 💊 Perform maintenance on 2 machine(s)

Priority: High
```

**User**: "Which machines are failing?"
**AI**:
```
🚨 1 machine(s) need attention:
• Motor-3 (failed)

Action: Check machine details and perform repairs.
```

**User**: "How's the performance?"
**AI**:
```
⚡ Performance Metrics:
• Average power: 65 kW
• Average temperature: 58°C

⚠️ Temperatures are elevated but manageable.
```

## Technical Implementation

### Component Structure
```tsx
<FloatingAIChat>
  <FloatingButton />
  <ChatPanel>
    <Header />
    <MessageList>
      <Message />
      <TypingIndicator />
    </MessageList>
    <InputArea />
  </ChatPanel>
</FloatingAIChat>
```

### State Management
- `isOpen`: Chat panel visibility
- `messages`: Message history
- `input`: Current input text
- `isTyping`: AI typing state

### Data Integration
- Reads from `FactoryContext`
- Accesses machine data in real-time
- Calculates metrics dynamically
- No backend required (client-side AI)

### Animations
- Framer Motion for all animations
- Spring physics for natural feel
- Staggered message entrance
- Smooth transitions

## Integration

### Global Availability

**The AI Chat Assistant is now globally available on all protected pages through the MainLayout component.**

The FloatingAIChat is automatically included in the MainLayout wrapper, which means it appears on:
1. **Dashboard** (`/`)
2. **AI Lab** (`/ai-lab`)
3. **Simulation Room** (`/simulation-room`)
4. **Analytics** (`/analytics`)
5. **Settings** (`/settings`)

**No manual integration required** - any page using `<MainLayout>` automatically includes the AI Chat Assistant.

### Implementation Details
```tsx
// web/src/components/layout/MainLayout.tsx
export function MainLayout({ children }: MainLayoutProps) {
  return (
    <ProtectedRoute>
      <div className="h-screen flex flex-col bg-[#0a0a0a]">
        <Navbar />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar collapsed={sidebarCollapsed} onToggle={handleToggleSidebar} />
          <main className="flex-1 overflow-auto relative">
            {children}
          </main>
        </div>
        
        {/* Floating AI Chat - Available on all pages */}
        <FloatingAIChat />
      </div>
    </ProtectedRoute>
  );
}
```

### Benefits of Global Integration
- **Consistent UX**: AI assistant available everywhere users need help
- **Context-aware**: Provides relevant insights regardless of current page
- **Single source of truth**: One component instance across the application
- **Simplified maintenance**: Update once, applies everywhere

## Customization

### Changing Position
```tsx
// In FloatingAIChat.tsx
className="fixed bottom-6 right-6"  // Adjust values
```

### Changing Colors
```tsx
// Button gradient
from-[#00FFB2] to-[#5CE1E6]

// Message colors
bg-[#00FFB2]/20  // User messages
bg-[#0F0F0F]     // AI messages
```

### Adding New Queries
```tsx
// In generateAIResponse function
if (lowerMessage.includes('your-keyword')) {
  return 'Your custom response';
}
```

## Accessibility

- Keyboard navigation (Enter to send)
- Clear focus states
- Readable text sizes
- Sufficient color contrast
- Screen reader friendly
- Touch-friendly button size

## Performance

- Lightweight component
- No external API calls
- Client-side processing
- Efficient re-renders
- Smooth 60fps animations

## Future Enhancements

- [ ] Voice input support
- [ ] Multi-language support
- [ ] Chat history persistence
- [ ] Export chat transcript
- [ ] Suggested questions
- [ ] Quick action buttons
- [ ] Machine-specific deep dives
- [ ] Predictive maintenance alerts
- [ ] Integration with real AI models (GPT, Claude)
- [ ] Custom ghost personalities
- [ ] Emoji reactions
- [ ] File attachments (logs, reports)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS/Android)

## Files

- `web/src/components/ai-chat/FloatingAIChat.tsx` - Main component
- `web/src/components/ai-chat/index.ts` - Exports
- `web/src/components/layout/MainLayout.tsx` - Global integration point

## Sound Effects

- Ghost message sound on AI responses
- Success sound on user message send
- Integrated with SoundContext

## Tips for Users

1. **Be specific**: "Which machines have low health?" vs "status"
2. **Use keywords**: "suggest", "health", "performance", "fail"
3. **Ask follow-ups**: The AI remembers context within the session
4. **Try variations**: Multiple ways to ask the same question
5. **Check regularly**: AI provides real-time data

## Known Limitations

- Client-side only (no learning/memory between sessions)
- Keyword-based (not true NLP)
- English only
- Limited to factory data queries
- No external data sources

## Credits

- Design: Ghost Factory Team
- Icons: Emoji
- Animations: Framer Motion
- Sound: Web Audio API
