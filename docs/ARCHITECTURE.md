# Architecture and Technical Stack

## Technology Stack

### Frontend Framework

- **React 19** (Latest version)
  - Functional components with Hooks
  - Suspense for async operations
  - useTransition for non-blocking updates
  - useInsertionEffect for dynamic styles

### Language

- **TypeScript** - For type safety and better developer experience

### Build Tool

- **Vite** - Fast build tool with optimized development experience
- **Hot Module Replacement (HMR)** for instant updates

### Styling

- **Tailwind CSS** - Utility-first CSS framework
- Responsive design with breakpoints
- Dark theme color scheme (slate, emerald, cyan, rose)

### Routing

- **React Router DOM v6**
  - Nested route structure
  - Dynamic route parameters (`:roomId`)
  - Wildcard routes for tab-based navigation (`/*`)

### State Management

- **React Context API** - For global speech recognition state
- **Local Component State** - Using useState for UI state
- **Mock Data** - Static data for demonstration

### APIs

- **Web Speech API** - For speech recognition and transcription
- **Browser APIs** - Window, Document, LocalStorage (if needed)

---

## Project Structure

```
teamverse-react19/
│
├── src/
│   ├── App.tsx                    # Main app wrapper with SpeechProvider
│   ├── main.tsx                   # Vite entry point
│   ├── index.css                  # Global styles
│   │
│   ├── components/                # Reusable UI components
│   │   ├── Avatar.tsx             # Initials-based avatar display
│   │   ├── ParticipantCard.tsx    # Individual participant card with hover
│   │   ├── HoverProfileCard.tsx   # Smart positioned profile popup
│   │   ├── ParticipantGrid.tsx    # Responsive grid layout
│   │   ├── MeetingHeader.tsx      # Top header with tabs and controls
│   │   ├── SearchBox.tsx          # Search input for participant filter
│   │   ├── MessageBubble.tsx      # Chat message display
│   │   ├── NotificationBadge.tsx  # Unread count indicator
│   │   ├── Sidebar.tsx            # Left navigation sidebar
│   │   ├── MembersPanel.tsx       # Members list (right panel)
│   │   └── ControlBar.tsx         # Bottom control bar (deprecated)
│   │
│   ├── contexts/                  # React Context providers
│   │   └── SpeechContext.tsx      # Global speech recognition state
│   │
│   ├── hooks/                     # Custom React hooks
│   │   └── useSpeechRecognition.ts # Speech API integration hook
│   │
│   ├── pages/                     # Page-level/route components
│   │   ├── JoinRoom.tsx           # Landing page - join meeting
│   │   ├── MeetingRoom.tsx        # Main meeting interface
│   │   ├── ChatPanel.tsx          # Chat messages panel
│   │   ├── PeoplePanel.tsx        # Members list panel
│   │   ├── FilesPanel.tsx         # Files sharing panel
│   │   ├── NotesPanel.tsx         # Shared notes panel
│   │   ├── ActivityPanel.tsx      # Activity log panel
│   │   └── SettingsPanel.tsx      # Meeting settings panel
│   │
│   ├── layouts/                   # Layout wrapper components
│   │   └── MainLayout.tsx         # Header + Sidebar + Content + Panel
│   │
│   ├── types/                     # TypeScript type definitions
│   │   └── index.ts               # All shared types
│   │
│   ├── utils/                     # Utility functions
│   │   └── format.ts              # Text formatting helpers
│   │
│   ├── services/                  # External services and mock data
│   │   └── mockData.ts            # Mock participants and messages
│   │
│   ├── routes/                    # Router configuration
│   │   └── index.tsx              # Route definitions
│   │
│   └── assets/                    # Static assets (images, icons)
│
├── docs/                          # Documentation
│   ├── README.md                  # Project overview
│   ├── SETUP.md                   # Installation and setup
│   ├── PHASES.md                  # Development phases
│   ├── START.md                   # Agent continuation guide
│   ├── ARCHITECTURE.md            # This file
│   ├── PROMPTS.md                 # Phase prompts used
│   ├── FEATURES.md                # Feature list and roadmap
│   └── TROUBLESHOOTING.md         # Common issues and fixes
│
├── public/                        # Static files served as-is
│
├── vite.config.ts                 # Vite build configuration
├── tsconfig.json                  # TypeScript configuration
├── tsconfig.app.json              # App-specific TS config
├── tsconfig.node.json             # Node-specific TS config
├── tailwind.config.js             # Tailwind CSS configuration
├── eslint.config.js               # ESLint rules
├── package.json                   # Dependencies and scripts
└── index.html                     # HTML entry point
```

---

## Data Flow Architecture

### Component Hierarchy

```
App (SpeechProvider)
 └── RouterProvider
     ├── JoinRoom (page)
     └── MainLayout
         ├── MeetingHeader
         ├── Sidebar
         ├── MeetingRoom (main content)
         │   └── ParticipantGrid
         │       └── ParticipantCard (with HoverProfileCard)
         │           ├── Avatar
         │           └── HoverProfileCard
         └── Right Panel (routes)
             ├── ChatPanel
             ├── PeoplePanel
             ├── FilesPanel
             ├── NotesPanel
             ├── ActivityPanel
             └── SettingsPanel
```

### State Management Flow

#### Global Speech State

```
SpeechProvider (useSpeechRecognition hook)
├── listening: boolean
├── transcript: string
├── supported: boolean
├── startListening: () => void
├── stopListening: () => void
└── resetTranscript: () => void
    ↓
Consumed by:
├── MeetingRoom (independent transcribe)
└── ChatPanel (speech-to-text input)
```

#### Local Component State

```
MeetingRoom
├── participants: Participant[]
├── search: string
├── mute: boolean
└── transcribing: boolean

ParticipantCard
├── hovered: boolean
├── popupPosition: 'left' | 'right' | 'center'
└── cardRef: RefObject<HTMLDivElement>

ChatPanel
├── messages: ChatMessage[]
├── draft: string
├── unread: number
└── listening: boolean (from context)
```

---

## Key Design Patterns

### 1. Context for Global State

- **SpeechContext**: Wraps entire app with speech recognition capabilities
- Provides consistent voice API access across components
- Single source of truth for transcription state

### 2. Compound Components

- **ParticipantCard**: Contains HoverProfileCard as child
- Manages hover state and positioning logic
- Self-contained with proper z-index handling

### 3. Smart Positioning

- **HoverProfileCard**: Calculates optimal position within container
- Detects container bounds using getBoundingClientRect
- Adjusts based on available space
- Maintains 50% overlap on hovered element

### 4. Hook-based Logic

- **useSpeechRecognition**: Encapsulates Web Speech API complexity
- Handles browser compatibility
- Manages event listeners and cleanup

### 5. Route-based Panels

- Right sidebar uses nested routes (`/room/:roomId/*`)
- Tab selection triggers route change
- Each panel is its own route

---

## Performance Considerations

### Optimization Techniques

- **useMemo**: For filtered participant lists and status labels
- **useTransition**: For non-blocking participant updates
- **Lazy Routes**: Potential for code-splitting panel components
- **Event Delegation**: Participant grid uses efficient rendering

### Rendering Strategy

- Component re-renders optimized with proper dependencies
- ParticipantGrid uses key props for list efficiency
- Hover effects use CSS transitions, not re-renders
- Speech state updates batched where possible

---

## Browser Compatibility

### Required

- Modern browser with ES2020+ support
- React 19 support

### Speech Recognition

- ✅ Chrome 25+
- ✅ Edge 15+
- ✅ Safari 14.1+
- ⚠️ Firefox (limited/experimental)
- ❌ IE (not supported)

### Tailwind CSS

- Any modern browser supporting CSS Grid and Flexbox

---

## Type System

### Core Types

```typescript
// User/Participant
interface Participant {
  id: string;
  name: string;
  role: string;
  department: string;
  status: ParticipantStatus;
  avatar: string;
  email: string;
  joinTime: string;
  speaking: boolean;
  active: boolean;
}

type ParticipantStatus = "online" | "away" | "busy";

// Chat
interface ChatMessage {
  id: string;
  author: string;
  avatar: string;
  role: string;
  text: string;
  timestamp: string;
  system?: boolean;
  mentioned?: boolean;
}

// Speech
interface SpeechContextValue {
  supported: boolean;
  listening: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}
```

---

## Future Architecture Considerations

### Real-time Communication

- Add Socket.io for WebSocket events
- Implement presence tracking
- Real-time participant status updates

### Video Integration

- WebRTC library (e.g., Agora, Twilio)
- Video stream grid layout
- Screen sharing infrastructure

### State Management Upgrade

- Consider Redux Toolkit for complex state
- Or Zustand for simpler alternative

### API Integration

- Replace mock data with backend API calls
- Add authentication/authorization
- Database for persistent storage

### Performance

- Code-splitting for lazy panel loading
- Service workers for offline support
- Performance monitoring (Sentry, etc.)
