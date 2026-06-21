# Setup and Installation Guide

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- Git
- A modern web browser with Web Speech API support (Chrome, Edge, Safari)

## Clone the Repository

```bash
git clone https://github.com/yourusername/teamverse-react19.git
cd teamverse-react19
```

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Optional Dependencies (if needed)

The project uses `socket.io-client` for future real-time features:

```bash
npm install socket.io-client
```

## Running the Development Server

### Start the Dev Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
teamverse-react19/
├── src/
│   ├── App.tsx                 # Main app component with SpeechProvider
│   ├── main.tsx               # Entry point
│   ├── index.css              # Global styles
│   ├── assets/                # Static assets
│   ├── components/            # Reusable React components
│   │   ├── Avatar.tsx
│   │   ├── ParticipantCard.tsx
│   │   ├── HoverProfileCard.tsx
│   │   ├── ParticipantGrid.tsx
│   │   ├── MeetingHeader.tsx
│   │   ├── SearchBox.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── NotificationBadge.tsx
│   │   ├── Sidebar.tsx
│   │   ├── MembersPanel.tsx
│   │   └── ControlBar.tsx
│   ├── contexts/              # React Context providers
│   │   └── SpeechContext.tsx
│   ├── hooks/                 # Custom React hooks
│   │   └── useSpeechRecognition.ts
│   ├── pages/                 # Page-level components
│   │   ├── MeetingRoom.tsx
│   │   ├── JoinRoom.tsx
│   │   ├── ChatPanel.tsx
│   │   ├── PeoplePanel.tsx
│   │   ├── FilesPanel.tsx
│   │   ├── NotesPanel.tsx
│   │   ├── ActivityPanel.tsx
│   │   └── SettingsPanel.tsx
│   ├── services/              # Mock data and utilities
│   │   └── mockData.ts
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   ├── utils/                 # Utility functions
│   │   └── format.ts
│   ├── layouts/               # Layout components
│   │   └── MainLayout.tsx
│   └── routes/                # Router configuration
│       └── index.tsx
├── docs/                      # Documentation
├── public/                    # Static files
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── eslint.config.js           # ESLint configuration
└── package.json               # Project dependencies
```

## Checking the Installation

### 1. Run Development Server

```bash
npm run dev
```

### 2. Open Browser

Navigate to `http://localhost:5173`

### 3. Test Key Features

- ✅ Join room page loads
- ✅ Click "Join Meeting" to enter the meeting room
- ✅ Participant grid displays with initials
- ✅ Hover over a participant card to see profile details
- ✅ Right sidebar tabs (Chat, People, etc.) work
- ✅ Chat panel shows messages
- ✅ Click mic icon in chat to test speech-to-text
- ✅ Transcribe button in meeting panel works
- ✅ Leave meeting button returns to join screen

### 4. Build Check

```bash
npm run build
```

Should complete without errors and generate `dist/` folder.

## Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
npm run dev -- --port 3000
```

### Node Modules Issues

Clear and reinstall:

```bash
rm -rf node_modules
npm install
```

### Browser Compatibility

- Speech Recognition requires Chrome, Edge, or Safari
- Firefox has limited support
- For full functionality, use a Chromium-based browser

## Environment Variables

Currently, no environment variables are required. Mock data is used for demonstration.

For future production use, you may need:

```
VITE_API_URL=your_api_url
VITE_SOCKET_URL=your_socket_url
```
