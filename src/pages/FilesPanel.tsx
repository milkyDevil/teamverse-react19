import { files } from '../services/mockData'

export default function FilesPanel() {
  return (
    <div className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
      <div>
        <p className="text-sm text-slate-400">Shared files</p>
        <p className="text-2xl font-semibold text-white">Room documents</p>
      </div>
      <div className="space-y-3">
        {files.map((file) => (
          <div key={file.id} className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-950/95 px-4 py-4">
            <div>
              <p className="text-sm font-semibold text-white">{file.name}</p>
              <p className="text-xs text-slate-500">{file.type} • Updated {file.updated}</p>
            </div>
            <span className="rounded-full bg-slate-800 px-3 py-2 text-xs text-slate-300">{file.size}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
