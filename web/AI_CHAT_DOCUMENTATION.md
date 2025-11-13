# AI Chat Assistant Documentation

## Overview

The AI Chat Assistant is a floating ghost button that provides an intelligent chat interface for factory insights, machine status queries, and operational recommendations. It analyzes real-time factory data to answer user questions and provide actionable suggestions.

## Component Location

**File**: `src/components/ai-chat/FloatingAIChat.tsx`

## Features

### Floating Magic Wand Button
- Always visible in the bottom-right corner
- Magic wand emoji (🪄) for mystical AI assistance
- Animated floating and rotation effects
- Pulsing glow effect for attention
- Click to open/close chat panel

### Intelligent Chat Interface
- Natural language query processing
- Real-time factory data analysis
- Contextual responses based on machine states
- Typing indicator for AI responses
- Message history with timestamps

### Query Capabilities

The AI assistant can respond to various types of queries:

#### 1. Status Queries
**Triggers**: "status", "how are"

**Response includes**:
- Total machine count
- Running machines count
- Failed machines count
- Average health percentage
- Overall factory assessment

**Example**:
```
User: "What's the status?"
AI: "📊 Factory Status:
• 12 total machines
• 10 running smoothly
• 2 need attention
• Average health: 75%

⚠️ Some machines need monitoring."
```

#### 2. Health Queries
**Triggers**: "health", "condition"

**Response includes**:
- List of machines with low health (<50%)
- Individual machine health percentages
- Maintenance recommendations

**Example**:
```
User: "Check machine health"
AI: "⚠️ 2 machine(s) have low health:
• Motor-1: 35%
• Conveyor-3: 42%

Recommendation: Reduce load or perform maintenance."
```

#### 3. Performance Queries
**Triggers**: "performance", "efficiency"

**Response includes**:
- Average power consumption
- Average temperature
- Temperature assessment and warnings

**Example**:
```
User: "How's performance?"
AI: "⚡ Performance Metrics:
• Average power: 65 kW
• Average temperature: 72°C

⚠️ Temperatures are elevated but manageable."
```

#### 4. Suggestion Queries
**Triggers**: "suggest", "recommend", "advice"

**Response includes**:
- Prioritized action items
- Failed machine repairs
- Maintenance recommendations
- Cooling suggestions
- Priority level (High/Medium/Low)

**Example**:
```
User: "Any suggestions?"
AI: "💡 Recommendations:
1. 🔧 Repair 1 failed machine(s)
2. 💊 Perform maintenance on 2 machine(s)
3. ❄️ Cool down 1 overheating machine(s)

Priority: High"
```

#### 5. Failure Queries
**Triggers**: "fail", "broken", "error"

**Response includes**:
- List of failed/error machines
- Machine names and status
- Action recommendations

**Example**:
```
User: "Any failures?"
AI: "🚨 2 machine(s) need attention:
• Motor-5 (failed)
• Lamp-2 (error)

Action: Check machine details and perform repairs."
```

#### 6. Help Queries
**Triggers**: "help", "what can"

**Response includes**:
- List of available query types
- Usage instructions

**Example**:
```
User: "Help"
AI: "🤖 I can help you with:

• Machine status and health
• Performance metrics
• Failure detection
• Optimization suggestions
• Factory insights

Just ask me anything about your factory!"
```

## User Interface

### Chat Panel Design
- **Size**: 384px wide × 500px tall
- **Position**: Bottom-right, above floating button
- **Background**: Dark theme (#1A1A1A)
- **Border**: Neon green (#00FFB2) with glow effect
- **Animation**: Spring-based entrance/exit

### Message Bubbles
- **User messages**: Right-aligned, green tint
- **AI messages**: Left-aligned, dark background
- **Timestamps**: Small gray text below each message
- **Multi-line support**: Preserves line breaks

### Input Area
- **Text input**: Full-width with focus effects
- **Send button**: Disabled when empty
- **Keyboard support**: Enter to send, Shift+Enter for new line
- **Placeholder**: "Ask about your factory..."
- **Helper text**: Example queries shown below input

## Sound Integration

The chat assistant integrates with the sound system:
- **Message sent**: Success sound
- **AI response**: Ghost message sound
- **Initial greeting**: Ghost message sound

Sounds respect global sound settings (enabled/disabled, volume).

## Technical Implementation

### State Management
```typescript
interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: number;
}
```

### Key Functions

**generateAIResponse(userMessage: string): string**
- Analyzes user input using keyword matching
- Queries factory state from FactoryContext
- Calculates relevant metrics
- Returns formatted response string

**handleSend()**
- Adds user message to history
- Triggers typing indicator
- Generates AI response after 1-2 second delay
- Plays appropriate sounds

### Context Dependencies
- `FactoryContext`: Access to machine states and metrics
- `SoundContext`: Audio feedback for interactions

### Animation Details
- **Button float**: 2-second vertical oscillation
- **Button rotation**: 3-second rotation cycle
- **Glow pulse**: 2-second shadow animation
- **Panel entrance**: Spring animation (damping: 25, stiffness: 300)
- **Typing dots**: Staggered bounce animation

## Usage in Application

**The FloatingAIChat component is globally integrated into the MainLayout component**, making it automatically available on all protected pages without manual integration.

### Global Integration

The AI Chat Assistant is included in `MainLayout.tsx`:

```typescript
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

### Pages with AI Chat Access

All pages using MainLayout automatically include the AI Chat Assistant:
- Dashboard (`/`)
- AI Lab (`/ai-lab`)
- Simulation Room (`/simulation-room`)
- Analytics (`/analytics`)
- Settings (`/settings`)

### Architecture Benefits

- **Single instance**: One FloatingAIChat component shared across all pages
- **Consistent positioning**: Always in bottom-right corner
- **State preservation**: Chat state maintained during page navigation
- **Simplified codebase**: No need to import on individual pages

## Responsive Design

- **Desktop**: Full 384px width
- **Mobile**: Adapts to screen width with 3rem margins
- **Height**: Fixed 500px with internal scrolling

## Accessibility

- **Keyboard navigation**: Full support for input and send
- **Focus management**: Proper focus states on input
- **Screen readers**: Semantic HTML structure
- **Color contrast**: WCAG AA compliant

## Future Enhancements

Planned improvements for the AI chat assistant:

- **Natural Language Processing**: More sophisticated query understanding
- **Machine Learning**: Learn from user interactions
- **Predictive Analytics**: Proactive alerts and suggestions
- **Voice Input**: Speech-to-text for hands-free operation
- **Export Chat**: Save conversation history
- **Custom Queries**: User-defined query templates
- **Multi-language**: Support for multiple languages
- **Backend Integration**: Connect to real AI service (GPT, Claude, etc.)
- **Context Awareness**: Remember previous conversation context
- **Rich Media**: Support for charts and images in responses

## Performance Considerations

- **Message limit**: Consider limiting history to last 50 messages
- **Response delay**: 1-2 second artificial delay for natural feel
- **Auto-scroll**: Smooth scroll to latest message
- **Memory usage**: Messages stored in component state (not persisted)

## Testing

To test the AI chat assistant:

1. Click the floating ghost button in bottom-right
2. Try various query types:
   - "What's the status?"
   - "Check machine health"
   - "Any suggestions?"
   - "Show performance"
   - "Any failures?"
   - "Help"
3. Verify responses match current factory state
4. Test keyboard shortcuts (Enter to send)
5. Verify sound effects play correctly
6. Test on mobile devices for responsive layout

## Visual Design Notes

The floating button uses a magic wand emoji (🪄) to represent the AI assistant's mystical, intelligent capabilities. The chat panel header features a genie emoji (🧞) with rotation animation to represent the AI's wish-granting, intelligent assistance while maintaining the supernatural factory theme.

## Troubleshooting

**Issue**: Chat panel doesn't open
- **Solution**: Check z-index conflicts with other components

**Issue**: AI responses are generic
- **Solution**: Verify FactoryContext is providing machine data

**Issue**: Sounds don't play
- **Solution**: Check sound settings in Settings page

**Issue**: Messages don't scroll
- **Solution**: Verify messagesEndRef is properly attached

**Issue**: Typing indicator stuck
- **Solution**: Check isTyping state is properly reset after response
