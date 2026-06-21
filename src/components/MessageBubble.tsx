import type { ChatMessage } from '../types'
import { Avatar } from './Avatar'

interface MessageBubbleProps {
  message: ChatMessage
}

export function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <li className={`rounded-3xl border border-slate-800 p-4 shadow-sm transition ${
      message.system ? 'bg-rose-600/10 text-rose-100' : 'bg-slate-900/90 text-slate-100'
    } ${message.mentioned ? 'mention-glow border-rose-500/50' : ''}`}>
      <div className="flex items-start gap-3">
        <Avatar alt={message.author} size="sm" status={message.system ? undefined : 'online'} />
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-4 text-sm">
            <p className={`font-semibold ${message.system ? 'text-rose-100' : 'text-white'}`}>{message.author}</p>
            <span className="text-xs text-slate-400">{message.timestamp}</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{message.text}</p>
          {message.role ? <p className="mt-2 text-xs uppercase tracking-[0.18em] text-slate-500">{message.role}</p> : null}
        </div>
      </div>
    </li>
  )
}
