# TeamVerse Project Continuation Guide

## Welcome!

This document serves as the entry point for anyone continuing development on TeamVerse, whether you're an AI agent, a new team member, or returning after a break.

## Quick Navigation

1. **New to the project?** → Read [README.md](./README.md) first
2. **Need to run it?** → Follow [SETUP.md](./SETUP.md)
3. **Want to understand the build?** → Check [PHASES.md](./PHASES.md)
4. **Need technical details?** → See [ARCHITECTURE.md](./ARCHITECTURE.md)
5. **Looking for what was built?** → Visit [FEATURES.md](./FEATURES.md)
6. **Stuck on something?** → Try [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
7. **Researching what prompts were used?** → Read [PROMPTS.md](./PROMPTS.md)

---

## Project Status Summary

**Current Phase**: Phase 10 - Build and Validation ✅ Complete

**Current Build Status**: ✅ Successful (npm run build exits with code 0)

**Recent Work**:

- Removed avatar images, using initials only (e.g., "MK" for Milky Khan)
- Implemented smart hover card positioning within container bounds
- Fixed chat speech-to-text integration
- Separated meeting transcribe from chat voice features
- Improved responsive layout handling for 2-column mode
- Removed unnecessary footer control bar

**Tech Stack**:

- React 19 + TypeScript + Vite + Tailwind CSS
- React Router DOM for nested routing
- Web Speech API for voice features
- Context API for global speech state

---

## Current Features

✅ Join room landing page
✅ Live meeting room with participant grid
✅ Participant display with initials-only avatars
✅ Hover profile cards with smart positioning
✅ Right sidebar with 6 tab panels (Chat, People, Files, Notes, Activity, Settings)
✅ Real-time chat panel with message display
✅ Speech-to-text chat input via mic button
✅ Independent meeting transcribe feature
✅ Member search and filtering
✅ Mute/Unmute mic control
✅ Leave meeting functionality
✅ Responsive fullscreen and 2-column layouts

---

## Agent/Assistant Prompt Template

**Use this prompt when handing off to a new agent or session:**

````
You are working on TeamVerse, a React 19 Teams-like live meeting application.

## Project Context
- Tech: React 19 + TypeScript + Vite + Tailwind CSS + React Router DOM
- Purpose: Modern video conferencing UI with voice recognition and chat
- Status: Phase 10 complete, fully functional demo application
- Location: c:\milkys_lair\developments\githubprojects\teamverse-react19

## What's Been Built
- Join room landing page and meeting interface
- Participant grid with initials-only avatars and status indicators
- Hover profile cards with smart positioning (left/right/center based on container bounds)
- Right sidebar with 6 tab-based panels (Chat, People, Files, Notes, Activity, Settings)
- Chat panel with speech-to-text mic input (separate from meeting transcribe)
- Meeting transcribe feature for displaying live transcription
- Mock data for participants and chat messages
- Responsive layout supporting fullscreen and 2-column (sidebar open) modes
- Search/filter functionality for participants

## Recent Fixes
1. Removed all avatar images, using initials (e.g., "MK" for Milky Khan)
2. Fixed hover card overflow by implementing container-aware positioning
3. Separated meeting transcribe and chat voice features (independent speech contexts)
4. Fixed chat mic button text color when recording (stays white instead of black)
5. Maintained 50% overlap of hover card on hovered participant
6. Removed unused ControlBar footer from meeting room

## How to Continue
1. Clone/navigate to: c:\milkys_lair\developments\githubprojects\teamverse-react19
2. Run: npm install && npm run dev
3. Test: Open http://localhost:5173, join a meeting, interact with UI
4. Build: npm run build (should exit with code 0)

## Key Files to Know
- src/App.tsx - Main app wrapper with SpeechProvider
- src/pages/MeetingRoom.tsx - Meeting interface
- src/components/ParticipantCard.tsx - Participant tiles with smart hover positioning
- src/components/HoverProfileCard.tsx - Profile detail popup
- src/contexts/SpeechContext.tsx - Global voice recognition state
- src/routes/index.tsx - Router configuration
- docs/ - All documentation files

## Common Tasks

### Adding a New Feature
1. Create component/page in appropriate folder
2. Add types in src/types/index.ts if needed
3. Update router if it's a page/panel
4. Test in development: npm run dev
5. Build to verify: npm run build

### Debugging
1. Check console for errors (F12 in browser)
2. Review relevant component file
3. Check if types match implementation
4. Verify routing is correct for panels
5. Test with mock data first

### Styling Changes
1. Use Tailwind utility classes (no custom CSS usually needed)
2. Dark theme: bg-slate-950, text-white, emerald for accents
3. Test responsive: Check both fullscreen and 2-column layouts
4. Use hover: prefix for interactive states

## Build Commands
```bash
# Development
npm run dev

# Production build
npm run build

# Preview build locally
npm run preview
````

## Next Phases (If Continuing)

**Phase 11**: Real-time Communication (WebSocket, Socket.io)
**Phase 12**: Video Integration (WebRTC)
**Phase 13**: Backend Integration (API, Authentication)
**Phase 14**: Advanced Features (Recording, Analytics)

See [PHASES.md](./PHASES.md) for detailed phase descriptions.

## Questions?

Refer to:

- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) - Common issues
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical deep dive
- [PROMPTS.md](./PROMPTS.md) - Historical prompts and context

---

## Last Updated

Date: 2026-06-21
Phase: 10 - Build and Validation
Build Status: ✅ Successful
All Features: ✅ Functional
