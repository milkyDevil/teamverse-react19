import { useMemo } from 'react'
import { participants } from '../services/mockData'
import { Avatar } from '../components/Avatar'

export default function PeoplePanel() {
  const online = useMemo(() => participants.filter((participant) => participant.status === 'online'), [])
  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">Members</p>
          <p className="text-2xl font-semibold text-white">{participants.length} people</p>
        </div>
        <span className="rounded-3xl bg-slate-950/95 px-4 py-3 text-sm text-slate-300">{online.length} online</span>
      </div>
      <ul className="space-y-3">
        {participants.map((member) => (
          <li key={member.id} className="flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
            <Avatar alt={member.name} size="sm" status={member.status} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{member.name}</p>
              <p className="text-xs text-slate-400">{member.role}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${member.status === 'online' ? 'bg-emerald-500/15 text-emerald-300' : member.status === 'busy' ? 'bg-rose-500/15 text-rose-300' : 'bg-amber-400/15 text-amber-200'}`}>
              {member.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
