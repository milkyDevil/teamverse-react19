# TeamVerse - Live Meeting Application

## Project Overview

TeamVerse is a modern, Microsoft Teams-style live meeting application built with React 19, TypeScript, and Tailwind CSS. It provides a real-time communication platform with voice recognition, transcription, and participant management features.

## What It Does

### Core Features

- **Live Meeting Room**: Join and participate in real-time video/voice meetings
- **Participant Grid**: View all meeting participants with their status (online, away, busy)
- **Voice Transcription**: Real-time speech-to-text conversion with independent meeting transcribe and chat mic functionality
- **Chat Integration**: Live chat messaging with speech-to-text input support
- **Right Sidebar Panels**: Route-based navigation for:
  - Chat panel
  - Members/People list
  - Files sharing
  - Notes
  - Activity log
  - Settings
- **Hover Profile Cards**: Detailed participant information on hover (status, join time, email, action buttons)
- **Responsive Layout**: Works in fullscreen and 2-column layouts when sidebar is active
- **Join Room Flow**: Landing page to enter meeting rooms
- **Leave Meeting**: Graceful exit with navigation back to join screen

## Key Characteristics

- **Initials-Only Avatars**: Participants display as initials (e.g., "MK" for Milky Khan) with status indicators
- **Smart Hover Positioning**: Profile cards automatically position within container bounds
- **Speech Recognition**: Independent transcribe feature separate from chat voice input
- **Global Speech Context**: Centralized speech recognition state management
- **Mock Data**: Pre-populated participant and chat data for demonstration

## Tech Stack

- **Frontend Framework**: React 19 with Hooks (Suspense, useTransition, useInsertionEffect)
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM (nested routes)
- **State Management**: React Context (Speech), Local State
- **APIs**: Web Speech API (SpeechRecognition)

## Project Status

✅ Completed:

- Core meeting UI with participant grid
- Join room flow
- Leave meeting functionality
- Right sidebar with tab navigation
- Chat panel with message display
- Voice transcription feature
- Speech-to-text chat input
- Hover profile cards with smart positioning
- Initials-only avatar display
- Responsive layout handling

## Getting Started

See [SETUP.md](./SETUP.md) for installation and running instructions.

See [START.md](./START.md) for continuation guidelines and agent prompts.
