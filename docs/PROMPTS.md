# Development Prompts and Context

This document contains all the key prompts used during development of TeamVerse, organized by phase. Use this as a reference for understanding decision-making processes and troubleshooting patterns.

---

## Phase 1: Project Setup

### Initial Setup Prompt

```
Create a new React 19 project with TypeScript, Vite, and Tailwind CSS.
Setup folder structure for: components, pages, types, utils, services, contexts, routes, layouts, hooks.
Configure ESLint and create basic type definitions.
Setup React Router DOM for nested routing.
```

---

## Phase 2: Core Layout and Navigation

### Main Layout Prompt

```
Create a Teams-style layout with:
1. Top header with tabs (Chat, People, Files, Notes, Activity, Settings)
2. Left sidebar for navigation
3. Main content area in center
4. Right sidebar panel that opens/closes based on active tab

Use React Router nested routes for tab-based navigation.
Implement responsive design for fullscreen and 2-column layouts.
Header tabs should control which right panel is shown.
```

### Header Component Prompt

```
Build MeetingHeader component with:
- TeamVerse branding
- Meeting room ID display
- Search box for filtering
- Notification badge
- Leave meeting button
- Tab buttons for panel selection (Chat, People, Files, Notes, Activity, Settings)

Tab selection should trigger route change and open corresponding panel.
Add smooth transitions between tabs.
```

---

## Phase 3: Join Room and Meeting Page

### Join Room Page Prompt

```
Create JoinRoom landing page with:
- Welcome message
- Meeting room input field
- Join button
- Brief description of features

On join, navigate to /room/:roomId and show MeetingRoom component.
Store roomId in URL for easy sharing.
```

### Meeting Room Prompt

```
Build MeetingRoom component with:
1. Room header showing title and room ID
2. Meeting participants section
3. Participant search/filter
4. Mute/Unmute mic button
5. Participant grid display
6. Leave meeting button

Filtered list should update based on search.
Display participant count.
MIC status should show current state.
```

---

## Phase 4: Participant Display

### Participant Components Prompt

```
Create participant display system:
1. Avatar component - shows initials in circle with status indicator
   - Name: "Milky Khan" → "MK"
   - Status: online (green), away (amber), busy (red)
2. ParticipantCard component - individual participant tile
   - Shows: initials avatar, name, role
   - Displays status badge and speaking status
   - Responsive design
3. ParticipantGrid component - responsive grid layout
   - 1 col (1 participant)
   - 2 cols (2 participants)
   - 2-4 cols responsive (3-4 participants)
   - 2-3 cols lg (5-6+ participants)
   - smooth transitions on hover
```

### Avatar Component Prompt

```
Remove avatar images completely.
Use initials only for display:
- Extract first letter of each word
- Take first 2 letters max (e.g., "MK" for "Milky Khan")
- If single word, take first 2 letters (e.g., "Jo" for "John")
- Display in centered bold text
- Add status indicator dot (bottom-right)
- Support different sizes: sm (w-9), md (w-12), lg (w-16)
```

---

## Phase 5: Hover Profile Cards

### Initial Hover Card Prompt

```
Create HoverProfileCard component showing:
- Avatar (large)
- Name, role, department
- Status
- Join time
- Email
- Action buttons (Message, View profile)

Display on hover of ParticipantCard.
Position to the right side of card.
Add z-index so it appears above other cards.
```

### Smart Positioning Prompt

```
Update HoverProfileCard positioning to:
1. Detect container bounds (the rounded-3xl border grid container)
2. Calculate available space on left and right of hovered card
3. Position intelligently:
   - Right: if space available
   - Left: if right side too close to edge
   - Center: if both sides too tight
4. Maintain 50% overlap on hovered participant card
5. Work in both fullscreen and 2-column layouts
6. Use getBoundingClientRect for calculations
7. Keep popup always inside container bounds
```

### Edge Case Handling Prompt

```
Fix hover card overflow issues:
1. When rightmost card is hovered, card appears on left
2. When leftmost card is hovered, card appears on right
3. For middle cards, appears on right
4. If left/right edge too close, appears centered
5. Always maintains 50% overlap with hovered card
6. Never goes outside the grid container
7. Use left-1/2 positioning for 50% overlap effect
```

---

## Phase 6: Speech Recognition

### Speech Recognition Hook Prompt

```
Create useSpeechRecognition hook:
1. Detect browser support for Web Speech API
2. Handle SpeechRecognition initialization
3. Manage transcript accumulation
4. Implement start/stop listening
5. Handle errors and end events
6. Return: { supported, listening, transcript, startListening, stopListening, resetTranscript }
7. Use continuous mode for ongoing transcription
8. Use interimResults for real-time feedback
9. Set language to en-US
10. Cleanup listeners on unmount
```

### Speech Context Prompt

```
Create SpeechContext for global state:
1. Wrap app with SpeechProvider
2. Use useSpeechRecognition hook inside provider
3. Expose value: { supported, listening, transcript, startListening, stopListening, resetTranscript }
4. Create useSpeechRecognitionContext hook to consume
5. Error handling if context used outside provider
```

### Separate Speech Flows Prompt

```
Ensure independent speech features:
1. Meeting transcribe: uses local useSpeechRecognition hook (not global context)
2. Chat voice input: uses global SpeechContext
3. Separate start/stop controls
4. Don't share state between the two
5. Meeting shows transcribe status
6. Chat populates draft with transcript
7. Both can run independently
```

---

## Phase 7: Chat Panel

### Chat Panel Prompt

```
Build ChatPanel component:
1. Header: "Meeting chat" and "Live conversation"
2. Message list: display last 6 messages
3. Each message shows: avatar, author, role, text, timestamp
4. Message form with:
   - Text input field
   - Mic button for voice input
   - Send button
5. Unread message counter badge
6. System messages for user join/leave
7. Mock message data for demo
```

### Chat Mic Button Prompt

```
Implement chat mic button with:
1. Toggle between record/stop on click
2. Use global speech context
3. Update draft with transcript
4. Show emoji: 🎤 when idle, 🔴 when recording
5. Button text: "Mic" when idle, "Stop" when recording
6. Button color: emerald background when recording
7. Text color white when recording (not black)
8. On send, clear draft and reset transcript
```

### Transcribe vs Chat Voice Prompt

```
Fix speech feature confusion:
1. Meeting page:
   - Show "Transcribe" status indicator
   - Display transcribe button (Start/Stop)
   - Show transcription result below
   - Uses independent useSpeechRecognition
   - Not connected to chat

2. Chat page:
   - Mic button in message input
   - Populates text field with speech
   - Uses global SpeechContext
   - Independent from meeting transcribe
   - Sends message when done
```

---

## Phase 8: Right Sidebar Panels

### Sidebar Panels Prompt

```
Create placeholder components for right sidebar:
1. PeoplePanel - members list with status
2. ChatPanel - chat messages
3. FilesPanel - file sharing (placeholder)
4. NotesPanel - shared notes (placeholder)
5. ActivityPanel - activity log (placeholder)
6. SettingsPanel - meeting settings (placeholder)

Each panel:
- Has consistent header layout
- Displays mock data
- Responsive to container width
- Accessible via tab routing
```

### Tab Routing Prompt

```
Setup tab-based routing:
1. Use nested routes: /room/:roomId/*
2. Default tab: people
3. Route structure:
   - /room/:roomId/chat
   - /room/:roomId/people (default)
   - /room/:roomId/files
   - /room/:roomId/notes
   - /room/:roomId/activity
   - /room/:roomId/settings
4. Tab click updates route
5. Route change updates active tab
6. Smooth transitions between panels
```

---

## Phase 9: UI/UX Refinements

### Text Truncation Prompt

```
Implement proper text truncation:
1. Participant names: truncate with ellipsis if too long
2. Chat author names: truncate in message display
3. Use Tailwind "truncate" class
4. Use "max-w-full" to prevent overflow
5. Email in hover card: truncate with max-w-32.5
6. Ensure names never break layout
```

### Remove Unused Components Prompt

```
Clean up after features:
1. Remove VoiceButton from ControlBar
2. Remove ControlBar from MeetingRoom (no longer needed)
3. Remove unused imports
4. Keep transcribe functionality in MeetingRoom
5. Keep mic in ChatPanel
```

---

## Phase 10: Build and Validation

### Type Checking Prompt

```
Ensure all TypeScript types are correct:
1. No 'any' types without justification
2. All imports have correct paths
3. Component props properly typed
4. Return types specified
5. Unused variables removed
6. Check for circular dependencies
```

### Build Validation Prompt

```
Validate production build:
1. Run: npm run build
2. Check for errors and warnings
3. Verify output in dist/
4. Fix TypeScript compilation errors
5. Remove unused imports
6. Ensure no console errors
7. Check responsive layouts
8. Test all routes
```

---

## Common Debugging Prompts

### Speech Not Working Prompt

```
Debug speech recognition issues:
1. Check browser support (Chrome/Edge preferred)
2. Verify microphone permissions granted
3. Check if listening flag updates
4. Verify transcript is collecting text
5. Check for errors in console
6. Ensure SpeechProvider wraps affected components
7. Test in development first
```

### Hover Card Overflow Prompt

```
Fix hover card appearing off-screen:
1. Verify container detection (closest('.rounded-3xl.border'))
2. Check getBoundingClientRect calculations
3. Ensure z-index is high enough (z-50)
4. Test in 2-column layout (sidebar open)
5. Verify position classes (left-1/2, right-1/2)
6. Check margin/offset values (ml-4, mr-4)
7. Ensure 50% overlap math is correct
```

### Responsive Layout Prompt

```
Fix layout issues:
1. Test fullscreen (no sidebar)
2. Test with sidebar open (2-column)
3. Check grid column classes
4. Verify flex layouts
5. Ensure text wrapping works
6. Check padding/margins at breakpoints
7. Test on mobile if needed
```

---

## References

- [Phase breakdown](./PHASES.md)
- [Architecture details](./ARCHITECTURE.md)
- [Feature list](./FEATURES.md)
- [Troubleshooting](./TROUBLESHOOTING.md)
