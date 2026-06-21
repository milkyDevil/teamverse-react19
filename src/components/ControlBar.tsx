import type { ReactNode } from 'react'

interface ControlBarProps {
  children: ReactNode
}

export function ControlBar({ children }: ControlBarProps) {
  return (
    <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-700 bg-slate-950/95 px-4 py-3 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
      {children}
    </div>
  )
}
