import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'

const JoinRoom = lazy(() => import('../pages/JoinRoom'))
const PeoplePanel = lazy(() => import('../pages/PeoplePanel'))
const ChatPanel = lazy(() => import('../pages/ChatPanel'))
const FilesPanel = lazy(() => import('../pages/FilesPanel'))
const NotesPanel = lazy(() => import('../pages/NotesPanel'))
const ActivityPanel = lazy(() => import('../pages/ActivityPanel'))
const SettingsPanel = lazy(() => import('../pages/SettingsPanel'))

export const router = createBrowserRouter([
  {
    path: '/',
    element: <JoinRoom />,
  },
  {
    path: '/room/:roomId',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="chat" replace /> },
      { path: 'chat', element: <ChatPanel /> },
      { path: 'people', element: <PeoplePanel /> },
      { path: 'files', element: <FilesPanel /> },
      { path: 'notes', element: <NotesPanel /> },
      { path: 'activity', element: <ActivityPanel /> },
      { path: 'settings', element: <SettingsPanel /> },
    ],
  },
])
