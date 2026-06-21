import { NavLink } from 'react-router-dom'

interface Tab {
  path: string
  label: string
}

const tabs: Tab[] = [
  { path: 'people', label: 'Members' },
  { path: 'chat', label: 'Chat' },
  { path: 'files', label: 'Files' },
  { path: 'notes', label: 'Notes' },
  { path: 'activity', label: 'Activity' },
  { path: 'settings', label: 'Settings' },
]

export function Tabs() {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/90 p-2 text-sm font-semibold text-slate-300">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) =>
              `rounded-2xl px-3 py-2 transition ${
                isActive ? 'bg-slate-200 text-slate-950 shadow-sm' : 'text-slate-300 hover:bg-slate-900/90 hover:text-white'
              }`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </div>
    </div>
  )
}
