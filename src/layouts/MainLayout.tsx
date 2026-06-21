import { Suspense, useState, useTransition } from 'react'
import { Outlet, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { MeetingHeader } from '../components/MeetingHeader'
import MeetingRoom from '../pages/MeetingRoom'
import { useDynamicStyles } from '../hooks/useDynamicStyles'

const panelTabs = ['chat', 'people', 'files', 'notes', 'activity', 'settings'] as const

type PanelTab = (typeof panelTabs)[number]

export function MainLayout() {
  const { roomId = '12345' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [unreadCount] = useState(3)
  const [panelOpen, setPanelOpen] = useState(true)
  const [, startTransition] = useTransition()

  useDynamicStyles()

  const handleSearchChange = (value: string) => {
    startTransition(() => {
      setSearchQuery(value)
    })
  }

  const activeTab = (() => {
    const pathSegments = location.pathname.split('/')
    const current = pathSegments[pathSegments.length - 1]
    return panelTabs.includes(current as PanelTab) ? (current as PanelTab) : 'chat'
  })()

  const handleTabSelect = (tab: string) => {
    setPanelOpen(true)
    navigate(`/room/${roomId}/${tab}`)
  }

  const handleLeaveMeeting = () => {
    navigate('/')
  }

  const handleClosePanel = () => setPanelOpen(false)

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <MeetingHeader
        roomId={roomId}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        unreadCount={unreadCount}
        activeTab={activeTab}
        onTabSelect={handleTabSelect}
        onLeaveMeeting={handleLeaveMeeting}
      />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 overflow-hidden p-5 lg:p-6">
          <div className="mx-auto flex min-h-[calc(100vh-88px)] max-w-[1700px] gap-5 xl:flex-row">
            <section className="flex-1 overflow-hidden">
              <MeetingRoom searchQuery={searchQuery} />
            </section>
            <aside className={`${panelOpen ? 'block xl:block' : 'hidden xl:hidden'} w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20`}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Panel</p>
                  <p className="text-lg font-semibold text-white">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</p>
                </div>
                <button
                  type="button"
                  onClick={handleClosePanel}
                  className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
              <Suspense fallback={<div className="rounded-3xl border border-slate-800 bg-slate-950/95 p-6 text-slate-300">Loading panel…</div>}>
                <Outlet />
              </Suspense>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
