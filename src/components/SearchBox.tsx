import type { ChangeEvent } from 'react'

interface SearchBoxProps {
  query: string
  onChange: (value: string) => void
}

export function SearchBox({ query, onChange }: SearchBoxProps) {
  return (
    <div className="relative flex w-full items-center rounded-2xl border border-slate-300 bg-white/90 px-3 py-2 shadow-sm shadow-slate-200/50 backdrop-blur-sm">
      <input
        value={query}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        placeholder="Search in TeamVerse"
      />
    </div>
  )
}
