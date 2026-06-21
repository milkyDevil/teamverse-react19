import { useEffect, useMemo, useState } from 'react'
import type { ChatMessage } from '../types'
import { useSpeechRecognitionContext } from '../contexts/SpeechContext'
import { initialMessages } from '../services/mockData'
import { MessageBubble } from '../components/MessageBubble'
import { NotificationBadge } from '../components/NotificationBadge'

export default function ChatPanel() {
  const { listening, transcript, supported, startListening, stopListening, resetTranscript } = useSpeechRecognitionContext()
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [draft, setDraft] = useState('')
  const [unread, setUnread] = useState(3)

  useEffect(() => {
    if (transcript) {
      setDraft(transcript)
    }
  }, [transcript])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${prev.length + 1}`,
          author: 'System',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          role: 'System',
          text: 'Sara left the room',
          timestamp: '09:28 AM',
          system: true,
        },
      ])
      setUnread((count) => count + 1)
    }, 12000)
    return () => window.clearTimeout(timer)
  }, [])

  const recentMessages = useMemo(() => [...messages].slice(-6), [messages])

  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">Meeting chat</p>
          <p className="text-2xl font-semibold text-white">Live conversation</p>
        </div>
        <NotificationBadge count={unread} />
      </div>
      <ul className="space-y-3">
        {recentMessages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </ul>
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!draft.trim()) return
          setMessages((prev) => [
            ...prev,
            {
              id: `m-${prev.length + 1}`,
              author: 'You',
              avatar: 'https://images.unsplash.com/photo-1502767089025-6572583495d8?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
              role: 'Host',
              text: draft.trim(),
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ])
          setDraft('')
          setUnread(0)
        }}
        className="mt-4 rounded-3xl border border-slate-800 bg-slate-950/95 p-4"
      >
        <label className="sr-only" htmlFor="chat-message">
          Send a chat message
        </label>
        <div className="flex gap-2">
          <input
            id="chat-message"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="flex-1 rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
            placeholder="Type message…"
          />
          <button
            type="button"
            onClick={() => {
              if (listening) {
                stopListening()
              } else if (supported) {
                resetTranscript()
                startListening()
              }
            }}
            className={`inline-flex items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800 ${
              listening ? 'bg-emerald-500 text-white hover:bg-emerald-400' : ''
            }`}
          >
            <span className="mr-2">{listening ? '🔴' : '🎤'}</span>
            {listening ? 'Stop' : 'Mic'}
          </button>
          <button className="rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
            Send
          </button>
        </div>
      </form>
    </div>
  )
}
