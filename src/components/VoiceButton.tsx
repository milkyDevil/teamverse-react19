interface VoiceButtonProps {
  active: boolean
  onClick: () => void
}

export function VoiceButton({ active, onClick }: VoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
        active ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'
      }`}
    >
      <span className={`inline-flex h-2.5 w-2.5 rounded-full ${active ? 'bg-white' : 'bg-emerald-400'}`} />
      {active ? 'Listening' : 'Voice input'}
    </button>
  )
}
