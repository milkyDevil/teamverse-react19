import { SearchBox } from './SearchBox'
import { NotificationBadge } from './NotificationBadge'
import { Avatar } from './Avatar'

interface MeetingHeaderProps {
  roomId: string
  searchQuery: string
  onSearchChange: (value: string) => void
  unreadCount: number
  activeTab: string
  onTabSelect: (tab: string) => void
  onLeaveMeeting: () => void
}

const tabs = [
  { key: 'people', label: 'Members' },
  { key: 'chat', label: 'Chat' },
  { key: 'files', label: 'Files' },
  { key: 'notes', label: 'Notes' },
  { key: 'activity', label: 'Activity' },
  { key: 'settings', label: 'Settings' },
]

export function MeetingHeader({ roomId, searchQuery, onSearchChange, unreadCount, activeTab, onTabSelect, onLeaveMeeting }: MeetingHeaderProps) {
  return (
    <header className="border-b border-slate-900/80 bg-slate-950/95 px-6 py-4 shadow-sm shadow-slate-950/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="rounded-3xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20">TeamVerse</div>
          <div className="rounded-3xl bg-slate-900/90 px-4 py-3 text-sm text-slate-300 shadow-sm shadow-slate-950/10">
            Meeting room: <span className="font-semibold text-white">{roomId}</span>
          </div>
        </div>
        <div className="flex flex-1 min-w-55 max-w-xl items-center gap-4">
          <SearchBox query={searchQuery} onChange={onSearchChange} />
        </div>
        <div className="flex items-center gap-3">
          <button className="relative rounded-2xl bg-slate-900/90 px-4 py-3 text-slate-200 transition hover:bg-slate-800">
            🔔
            <span className="absolute -right-2 -top-2"><NotificationBadge count={unreadCount} /></span>
          </button>
          <button onClick={onLeaveMeeting} className="rounded-3xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-500">
            Leave meeting
          </button>
          <div className="flex items-center gap-3 rounded-3xl bg-slate-900/90 px-3 py-2 text-sm text-slate-200 shadow-sm shadow-slate-950/20">
            <Avatar alt="Host" size="sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">You</p>
              <p className="truncate text-[12px] text-slate-400">Host</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => onTabSelect(tab.key)}
            className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === tab.key ? 'bg-slate-100 text-slate-950 shadow-sm' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </header>
  )
}
