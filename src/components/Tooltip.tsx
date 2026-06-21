import type { ReactNode } from 'react'

interface TooltipProps {
  label: string
  children: ReactNode
}

export function Tooltip({ label, children }: TooltipProps) {
  return (
    <div className="group relative inline-flex">
      {children}
      <div className="pointer-events-none absolute bottom-full mb-2 hidden w-max rounded-md bg-slate-900 px-2 py-1 text-xs text-white shadow-lg transition-opacity duration-150 group-hover:block">
        {label}
      </div>
    </div>
  )
}
