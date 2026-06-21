import type { Participant } from '../types'
import { ParticipantCard } from './ParticipantCard'

interface ParticipantGridProps {
  participants: Participant[]
}

export function ParticipantGrid({ participants }: ParticipantGridProps) {
  const cols = participants.length <= 1 ? 'grid-cols-1' : participants.length === 2 ? 'grid-cols-2' : participants.length <= 4 ? 'grid-cols-2 md:grid-cols-4' : participants.length <= 6 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'

  return (
    <div className={`grid gap-4 ${cols}`}>
      {participants.map((participant) => (
        <ParticipantCard key={participant.id} participant={participant} />
      ))}
    </div>
  )
}
