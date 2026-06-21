export type PresenceStatus = 'online' | 'busy' | 'away'

export interface Participant {
  id: string
  name: string
  role: string
  department: string
  email: string
  status: PresenceStatus
  avatar: string
  joinTime: string
  active: boolean
  speaking: boolean
}

export interface ChatMessage {
  id: string
  author: string
  avatar: string
  role: string
  text: string
  timestamp: string
  system?: boolean
  mentioned?: boolean
}

export interface FileItem {
  id: string
  name: string
  type: string
  updated: string
  size: string
}

export interface NoteItem {
  id: string
  title: string
  content: string
  updated: string
}

export interface ActivityItem {
  id: string
  title: string
  description: string
  time: string
  severity: 'info' | 'warning' | 'critical'
}
