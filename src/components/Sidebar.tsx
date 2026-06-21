import { NavLink, useParams } from 'react-router-dom'
import { Tooltip } from './Tooltip'

const menu = [
  { key: 'activity', label: 'Activity', emoji: '📊' },
  { key: 'chat', label: 'Chat', emoji: '💬' },
  { key: 'people', label: 'People', emoji: '👥' },
  { key: 'files', label: 'Files', emoji: '📁' },
  { key: 'notes', label: 'Notes', emoji: '📝' },
  { key: 'settings', label: 'Settings', emoji: '⚙️' },
]

export function Sidebar() {
  const { roomId } = useParams()

  return (
    <aside className="flex h-screen w-20 flex-col justify-between border-r border-slate-800 bg-slate-950/95 py-5 px-2 text-slate-400 shadow-lg shadow-slate-950/20">
      <div className="space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-500 text-xl text-white shadow-lg shadow-cyan-500/20">TV</div>
        {menu.map((item) => (
          <Tooltip key={item.key} label={item.label}>
            <NavLink
              to={roomId ? `/room/${roomId}/${item.key}` : '/'}
              className={({ isActive }) =>
                `flex h-12 w-12 items-center justify-center rounded-3xl text-lg transition ${
                  isActive ? 'bg-slate-200 text-slate-950 shadow-sm' : 'hover:bg-slate-800/90 hover:text-white'
                }`
              }
            >
              <span>{item.emoji}</span>
            </NavLink>
          </Tooltip>
        ))}
      </div>
      <div className="text-[10px] uppercase tracking-[0.24em] text-slate-500">TeamVerse</div>
    </aside>
  )
}
