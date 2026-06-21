export default function SettingsPanel() {
  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div>
        <p className="text-sm text-slate-400">Meeting settings</p>
        <p className="text-2xl font-semibold text-white">Room controls</p>
      </div>
      <div className="grid gap-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
          <p className="text-sm text-slate-400">Audio mode</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-100 hover:bg-slate-700">Noise suppression</button>
            <button className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-100 hover:bg-slate-700">Auto gain</button>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
          <p className="text-sm text-slate-400">Notifications</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-100 hover:bg-slate-700">Meeting alerts</button>
            <button className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-100 hover:bg-slate-700">Chat badges</button>
          </div>
        </div>
      </div>
    </div>
  )
}
