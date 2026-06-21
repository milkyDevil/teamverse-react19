import type { Participant } from '../types'
import { Avatar } from './Avatar'

interface HoverProfileCardProps {
  participant: Participant
  position?: 'left' | 'right' | 'center'
}

export function HoverProfileCard({ participant, position = 'right' }: HoverProfileCardProps) {
  const positionClasses = {
    right: 'left-1/2 ml-4',
    left: 'right-1/2 mr-4',
    center: 'left-1/2 -translate-x-1/2',
  }

  return (
    <div className={`absolute top-4 z-50 ${positionClasses[position]} w-70 rounded-3xl border border-slate-700 bg-slate-950/95 p-4 shadow-2xl`}>
      <div className="flex items-center gap-3">
        <Avatar alt={participant.name} size="lg" status={participant.status} />
        <div>
          <p className="text-sm font-semibold text-white">{participant.name}</p>
          <p className="text-[13px] text-slate-400">{participant.role} • {participant.department}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2 rounded-3xl bg-slate-900/80 p-3 text-sm text-slate-300">
        <div className="flex items-center justify-between text-slate-400">
          <span>Status</span>
          <span className="font-semibold text-white capitalize">{participant.status}</span>
        </div>
        <div className="flex items-center justify-between text-slate-400">
          <span>Joined</span>
          <span className="font-semibold text-white">{participant.joinTime}</span>
        </div>
        <div className="flex items-center justify-between text-slate-400">
          <span>Email</span>
          <span className="max-w-32.5 truncate font-semibold text-white">{participant.email}</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="rounded-2xl bg-slate-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-slate-700">
          Message
        </button>
        <button className="rounded-2xl border border-slate-700 bg-transparent px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500">
          View profile
        </button>
      </div>
    </div>
  )
}
