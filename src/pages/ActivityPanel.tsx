import { activity } from '../services/mockData'

export default function ActivityPanel() {
  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div>
        <p className="text-sm text-slate-400">Activity feed</p>
        <p className="text-2xl font-semibold text-white">Recent updates</p>
      </div>
      <div className="space-y-3">
        {activity.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <span className="rounded-full px-3 py-1 text-xs font-semibold text-slate-300">{item.time}</span>
            </div>
            <p className="mt-2 text-sm text-slate-400">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
