# Implementation Plan

- [x] 1. Set up TypeScript types and data models
  - Create type definitions for Machine, GhostAgent, and SimulationState interfaces
  - Define MachineMetrics, MachineParameters, and MetricHistory types
  - Define GhostMessage, GhostAction, and FactoryConfig types
  - _Requirements: 1.1, 2.1, 3.2, 4.1, 5.1, 6.1_

- [x] 2. Configure Tailwind CSS custom theme
  - Add custom color palette for dark industrial theme with neon accents
  - Configure typography with Orbitron for headings and Inter for body text
  - Set up custom animation utilities for Framer Motion integration
  - _Requirements: 1.3, 9.4_

- [x] 3. Implement core simulation engine
- [x] 3.1 Create SimulationEngine class
  - Write SimulationEngine class with start, stop, pause, and resume methods
  - Implement tick loop with configurable interval (3-10 seconds)
  - Add machine initialization logic for motor, conveyor, and lamp types
  - Implement state update callback mechanism
  - _Requirements: 3.2, 3.3, 3.4, 6.1_

- [x] 3.2 Create MachineSimulator class
  - Write MachineSimulator class with update method for metric generation
  - Implement random metric changes for speed, power, temperature, and health
  - Add degradation logic that decreases health by 5-20% randomly
  - Implement repair logic that increases health by 10-30%
  - Add failure condition checks (health reaching 0%)
  - _Requirements: 4.1, 4.3, 6.1, 6.2, 6.3, 6.5_

- [x] 3.3 Create GhostAgent class
  - Write GhostAgent class with evaluate and generateMessage methods
  - Implement health monitoring logic with 30% threshold check
  - Add personality-driven message generation (helpful, mischievous, mysterious)
  - Implement repair action triggering when health < 30%
  - Add ghost interference event generation affecting speed and power
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 5.3, 6.4_

- [x] 4. Create state management with React Context
- [x] 4.1 Implement FactoryContext
  - Create FactoryContext with SimulationState and actions
  - Add selectMachine, addMachine, removeMachine actions
  - Implement updateMachineParameters action
  - _Requirements: 7.3, 7.5, 11.1_

- [x] 4.2 Implement SimulationContext
  - Create SimulationContext with engine lifecycle methods
  - Add start, stop, pause, resume actions
  - Connect SimulationEngine to context state updates
  - _Requirements: 3.1, 3.5, 12.1, 12.2_

- [x] 5. Build base UI components
- [x] 5.1 Create Button component
  - Write reusable Button component with variants (primary, secondary, danger)
  - Add disabled state styling
  - Implement animated glow effect using Framer Motion
  - _Requirements: 12.3, 12.4, 12.5_

- [x] 5.2 Create Slider component
  - Write Slider component for range input (0-100%)
  - Add value display and onChange handler
  - Style with dark theme colors
  - _Requirements: 11.2_

- [x] 5.3 Create Dial component
  - Write circular Dial component for power control
  - Implement drag-to-rotate interaction
  - Display value in kilowatts
  - _Requirements: 11.3_

- [x] 5.4 Create SpectralOverlay component
  - Write SpectralOverlay component with semi-transparent purple overlay
  - Implement continuous pulse and drift animation using Framer Motion
  - Position as absolute overlay on main panel
  - _Requirements: 9.2, 9.6_

- [x] 6. Build layout components
- [x] 6.1 Create Navbar component
  - Write Navbar component with logo, system status indicator, and account menu
  - Display "Ghost Factory" branding with ghost emoji
  - Add alerts notification area
  - Style with dark theme and proper spacing
  - _Requirements: 7.1_

- [x] 6.2 Create Sidebar component
  - Write collapsible Sidebar component with navigation items
  - Add navigation items: Dashboard, Simulations, AI Insights, Factory Map, Settings, Logout
  - Implement collapse/expand toggle functionality
  - Highlight active route based on current path
  - Add machine list section with status badges
  - _Requirements: 7.2, 7.4, 10.1, 10.2, 10.3, 10.4, 10.5_

- [x] 6.3 Create MainLayout component
  - Write MainLayout component wrapping Navbar and Sidebar
  - Manage sidebar collapsed state
  - Provide layout structure with proper grid/flex positioning
  - _Requirements: 7.1, 7.2_

- [x] 7. Build machine-related components
- [x] 7.1 Create MachineStatusBadge component
  - Write MachineStatusBadge component with color-coded status indicators
  - Use green for healthy, red for critical, amber for warning
  - Display status text (running, idle, error, failed)
  - _Requirements: 4.4, 7.4_

- [x] 7.2 Create MachineGauge component
  - Write animated MachineGauge component using Framer Motion
  - Implement circular gauge visualization
  - Display value, label, and unit
  - Apply color based on status (green/amber/red)
  - Add spring animation for value changes
  - _Requirements: 1.1, 4.1, 4.5, 9.1, 9.5_

- [x] 7.3 Create MachineCard component
  - Write MachineCard component displaying machine type and metrics
  - Render 4 MachineGauge components for speed, power, temperature, health
  - Implement flickering effect when health < 50% using CSS animation
  - Add onClick handler for machine selection
  - Apply visual transitions for status changes using Framer Motion
  - _Requirements: 1.1, 1.2, 1.4, 1.5, 4.1, 4.2, 9.3_

- [x] 7.4 Create MachineList component
  - Write MachineList component rendering all machines
  - Map over machines array and render MachineCard for each
  - Handle machine selection and pass to parent
  - _Requirements: 1.1, 7.2_

- [x] 7.5 Create MachineDetailsPanel component
  - Write MachineDetailsPanel showing detailed metrics for selected machine
  - Display machine name, type, and status
  - Show all metric values with labels
  - Include SimulationControls and MetricsGraph as children
  - _Requirements: 4.1, 7.3_

- [x] 8. Build simulation control components
- [x] 8.1 Create SimulationControls component
  - Write SimulationControls component with parameter adjustment controls
  - Add Slider for speed (0-100%)
  - Add Dial for power (kW)
  - Add numeric input for load (kg)
  - Add dropdown for mode (Auto, Manual, AI Assist)
  - Implement onChange handlers that call updateMachineParameters
  - _Requirements: 11.1, 11.2, 11.3, 11.4, 11.5_

- [x] 8.2 Create start/stop control buttons
  - Add Start and Stop buttons to dashboard
  - Connect to SimulationContext start/stop actions
  - Implement disabled states (start disabled when running, stop when stopped)
  - Add animated glow effect to start button when simulation is running
  - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5_

- [x] 9. Build ghost agent UI components
- [x] 9.1 Create GhostAvatar component
  - Write GhostAvatar component displaying ghost icon or emoji
  - Add personality-based styling (colors for helpful, mischievous, mysterious)
  - _Requirements: 5.4_

- [x] 9.2 Create GhostMessage component
  - Write GhostMessage component displaying individual message
  - Show ghost name, avatar, message content, and timestamp
  - Implement floating text bubble styling with dark theme
  - Add slide-in animation using Framer Motion
  - _Requirements: 5.2, 5.4_

- [x] 9.3 Create GhostChatPanel component
  - Write GhostChatPanel component with scrollable message list
  - Render GhostMessage components for each message
  - Implement auto-scroll to bottom when new messages arrive
  - Limit display to 50 most recent messages
  - _Requirements: 5.1, 5.2, 5.5_

- [x] 10. Build metrics visualization
- [x] 10.1 Install and configure Recharts library
  - Add recharts package to dependencies
  - Create wrapper components for consistent styling
  - _Requirements: 8.1_

- [x] 10.2 Create MetricsGraph component
  - Write MetricsGraph component using Recharts LineChart
  - Display 3 lines for speed, temperature, and error count
  - Use distinct colors for each metric line (green, orange, red)
  - Show last 60 seconds of data (12 data points at 5s intervals)
  - Implement animated transitions for new data points
  - Update graph data every 5 seconds from metricsHistory
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

- [x] 11. Implement utility functions
- [x] 11.1 Create metrics utility functions
  - Write functions to calculate derived metrics
  - Add metric validation and clamping functions
  - Implement metric history management (add, prune old data)
  - _Requirements: 4.1, 6.1, 8.4_

- [x] 11.2 Create storage utility functions
  - Write functions to save/load simulation state to LocalStorage
  - Implement serialization for Map objects
  - Add error handling for quota exceeded
  - _Requirements: 3.5_

- [x] 12. Build main dashboard page
- [x] 12.1 Create dashboard page layout
  - Update app/page.tsx with MainLayout wrapper
  - Add SpectralOverlay component
  - Create grid layout for machine list and details panel
  - Position GhostChatPanel in sidebar or floating panel
  - _Requirements: 1.1, 1.3, 7.1, 7.2, 7.3, 9.2_

- [x] 12.2 Connect dashboard to contexts
  - Wrap page with FactoryContext and SimulationContext providers
  - Connect MachineList to factory state
  - Connect MachineDetailsPanel to selected machine
  - Connect GhostChatPanel to messages from state
  - _Requirements: 1.2, 4.2, 5.1, 7.3_

- [x] 12.3 Implement machine selection flow
  - Handle machine click in MachineList
  - Update selectedMachineId in FactoryContext
  - Display selected machine details in MachineDetailsPanel
  - _Requirements: 7.3_

- [x] 13. Create additional pages
- [x] 13.1 Create simulations page
  - Create app/simulations/page.tsx with placeholder content
  - Add MainLayout wrapper
  - Display "Simulations" heading
  - _Requirements: 10.2_

- [x] 13.2 Create AI insights page
  - Create app/insights/page.tsx with placeholder content
  - Add MainLayout wrapper
  - Display "AI Insights" heading
  - _Requirements: 10.2_

- [x] 13.3 Create factory map page
  - Create app/factory-map/page.tsx with placeholder content
  - Add MainLayout wrapper
  - Display "Factory Map" heading
  - _Requirements: 10.2_

- [x] 13.4 Create settings page
  - Create app/settings/page.tsx with placeholder content
  - Add MainLayout wrapper
  - Display "Settings" heading
  - _Requirements: 10.2_

- [x] 14. Implement simulation initialization
- [x] 14.1 Create initial factory setup
  - Initialize 3 default machines (1 motor, 1 conveyor, 1 lamp) on app load
  - Assign a GhostAgent to each machine with random personality
  - Generate unique IDs and names for machines and agents
  - _Requirements: 3.2, 3.3_

- [x] 14.2 Connect simulation engine to UI
  - Initialize SimulationEngine in SimulationContext
  - Set up state update callback to trigger React re-renders
  - Ensure simulation starts within 1 second when start button clicked
  - _Requirements: 3.4, 12.1_

- [x] 15. Add animations and visual effects
- [x] 15.1 Implement page transition animations
  - Add Framer Motion AnimatePresence to layout
  - Configure fade + slide transitions between routes
  - _Requirements: 9.1_

- [x] 15.2 Implement component entry animations
  - Add stagger animation to MachineList children
  - Add fade-up animation to MachineCard on mount
  - _Requirements: 9.1_

- [x] 15.3 Add status change animations
  - Implement color transition with glow pulse when machine status changes
  - Use Framer Motion animate prop with spring transition
  - _Requirements: 9.3_

- [x] 16. Implement error handling
- [x] 16.1 Create SimulationErrorBoundary component
  - Write error boundary class component
  - Add error state and getDerivedStateFromError
  - Create ErrorFallback component with reset button
  - Wrap simulation components with error boundary
  - _Requirements: All (error handling for simulation failures)_

- [x] 16.2 Add input validation
  - Validate speed slider values (0-100)
  - Validate power dial values (positive numbers)
  - Validate load input values (positive numbers)
  - Display inline error messages for invalid inputs
  - _Requirements: 11.2, 11.3, 11.4_

- [x] 17. Add LocalStorage persistence
- [x] 17.1 Implement state persistence
  - Save simulation state to LocalStorage on state updates
  - Load saved state on app initialization
  - Handle storage errors gracefully
  - _Requirements: 3.5_

- [x] 17.2 Add session management
  - Generate unique session ID on creation
  - Store session metadata (start time, elapsed time)
  - Allow clearing old session data
  - _Requirements: 3.1, 3.5_

- [ ]* 18. Add testing
- [ ]* 18.1 Write unit tests for simulation engine
  - Test MachineSimulator metric calculations
  - Test GhostAgent decision logic
  - Test utility functions
  - _Requirements: 6.1, 6.2, 6.3_

- [ ]* 18.2 Write component tests
  - Test MachineCard rendering and flickering effect
  - Test SimulationControls parameter updates
  - Test GhostChatPanel message display
  - _Requirements: 1.4, 11.1, 5.1_

- [x] 19. Final integration and polish
- [x] 19.1 Test complete simulation flow
  - Verify start/stop functionality works correctly
  - Verify machines update metrics every 3-10 seconds
  - Verify ghost agents send messages when health < 30%
  - Verify at least one failure occurs every 60 seconds
  - _Requirements: 3.1, 3.4, 6.1, 6.5, 2.2_

- [x] 19.2 Optimize performance
  - Add React.memo to expensive components
  - Add useMemo for computed values
  - Verify simulation tick executes in < 16ms
  - _Requirements: All (performance optimization)_

- [x] 19.3 Polish UI and animations
  - Verify all animations are smooth (60fps)
  - Ensure dark theme is consistent across all components
  - Test responsive layout on different screen sizes
  - _Requirements: 1.3, 9.1, 9.4_
