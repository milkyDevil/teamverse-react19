import { io, Socket } from 'socket.io-client'
import type { ChatMessage } from '../types'

export interface RoomSocket {
  connectRoom: (roomId: string, username: string) => void
  sendMessage: (message: Partial<ChatMessage>) => void
  subscribe: (event: string, callback: (data: any) => void) => void
  disconnect: () => void
}

const socket: Socket = io('', {
  autoConnect: false,
  transports: ['websocket'],
})

export const roomSocket: RoomSocket = {
  connectRoom(roomId, username) {
    if (!socket.connected) {
      socket.auth = { username }
      socket.connect()
    }
    if (roomId) {
      socket.emit('join-room', { roomId, username })
    }
  },
  sendMessage(message) {
    socket.emit('room-message', message)
  },
  subscribe(event, callback) {
    socket.on(event, callback)
  },
  disconnect() {
    socket.disconnect()
  },
}
