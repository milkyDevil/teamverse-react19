import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function JoinRoom() {
  const navigate = useNavigate()
  const [roomId, setRoomId] = useState('12345')
  const [name, setName] = useState('')

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-slate-800 bg-slate-900/90 p-10 shadow-2xl shadow-slate-950/30">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-cyan-500 text-2xl font-bold text-white">TV</div>
          <h1 className="text-4xl font-semibold text-white">Join TeamVerse</h1>
          <p className="text-slate-400">Enter a room ID and name to join a live meeting session with real-time chat and voice controls.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm text-slate-300">
            Room ID
            <input
              value={roomId}
              onChange={(event) => setRoomId(event.target.value)}
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Room ID"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-300">
            Your name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
              placeholder="Your name"
            />
          </label>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">Need a room ID? Use the default or create one for any meeting.</p>
          <button
            type="button"
            onClick={() => navigate(`/room/${roomId || '12345'}/chat`)}
            className="inline-flex items-center justify-center rounded-3xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
          >
            Join room
          </button>
        </div>
      </div>
    </div>
  )
}
