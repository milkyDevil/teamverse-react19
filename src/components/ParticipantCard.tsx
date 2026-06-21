import { useMemo, useRef, useState, useEffect } from 'react'
import type { Participant } from '../types'
import { Avatar } from './Avatar'
import { HoverProfileCard } from './HoverProfileCard'
import { truncateText } from '../utils/format'

interface ParticipantCardProps {
  participant: Participant
}

export function ParticipantCard({ participant }: ParticipantCardProps) {
  const [hovered, setHovered] = useState(false)
  const [popupPosition, setPopupPosition] = useState<'left' | 'right' | 'center'>('right')
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hovered || !cardRef.current) return

    // Find the nearest container with rounded-3xl border
    let container = cardRef.current.closest('.rounded-3xl.border')
    if (!container) {
      setPopupPosition('right')
      return
    }

    const cardRect = cardRef.current.getBoundingClientRect()
    const containerRect = container.getBoundingClientRect()
    const popupWidth = 280
    const overlapOffset = 140 // 50% of popup width

    // Calculate space available within container
    const cardRelativeLeft = cardRect.left - containerRect.left
    const cardRelativeRight = containerRect.right - cardRect.right

    // Check if popup would fit to the right of the card (with 50% overlap)
    const spaceNeededRight = popupWidth - overlapOffset
    if (cardRelativeRight >= spaceNeededRight) {
      setPopupPosition('right')
      return
    }

    // Check if popup would fit to the left of the card (with 50% overlap)
    const spaceNeededLeft = popupWidth - overlapOffset
    if (cardRelativeLeft >= spaceNeededLeft) {
      setPopupPosition('left')
      return
    }

    // If neither fits, center it
    setPopupPosition('center')
  }, [hovered])

  const statusLabel = useMemo(() => {
    if (participant.status === 'busy') return 'Busy'
    if (participant.status === 'away') return 'Away'
    return 'Online'
  }, [participant.status])

  return (
    <div
      ref={cardRef}
      className={`group relative z-0 overflow-visible rounded-3xl border border-slate-200 bg-slate-950/90 text-white shadow-xl transition hover:z-50 hover:-translate-y-0.5 hover:shadow-2xl ${
        participant.active ? 'ring-2 ring-cyan-400/60' : ''
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-4/3 bg-linear-to-br from-slate-900 via-slate-800 to-slate-950">
        <div className="absolute inset-0 flex items-center justify-center px-4 text-5xl font-semibold uppercase tracking-[0.15em] text-slate-200/85">
          {participant.name
            .split(' ')
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase())
            .join('')}
        </div>
        <div className="absolute inset-x-4 top-4 flex items-center justify-between">
          <span className="rounded-full bg-slate-900/75 px-2.5 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-100/80">
            {statusLabel}
          </span>
          {participant.speaking ? (
            <span className="rounded-full bg-emerald-500/95 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              speaking
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex items-center gap-3 px-4 py-3">
        <Avatar alt={participant.name} size="sm" status={participant.status} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white max-w-full">{participant.name}</p>
          <p className="truncate text-[13px] text-slate-400 max-w-full">{participant.role}</p>
        </div>
      </div>
      {hovered ? <HoverProfileCard participant={participant} position={popupPosition} /> : null}
    </div>
  )
}
