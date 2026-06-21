import { notes } from '../services/mockData'

export default function NotesPanel() {
  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div>
        <p className="text-sm text-slate-400">Meeting notes</p>
        <p className="text-2xl font-semibold text-white">Live annotations</p>
      </div>
      <div className="space-y-3">
        {notes.map((note) => (
          <div key={note.id} className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-white">{note.title}</p>
              <span className="text-xs text-slate-500">{note.updated}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">{note.content}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
