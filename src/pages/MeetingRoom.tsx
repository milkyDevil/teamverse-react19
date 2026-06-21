import { useEffect, useMemo, useState, useTransition } from 'react'
import { useParams } from 'react-router-dom'
import { ParticipantGrid } from '../components/ParticipantGrid'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { participants as defaultParticipants } from '../services/mockData'
import type { Participant } from '../types'

interface MeetingRoomProps {
  searchQuery: string
}

export default function MeetingRoom({ searchQuery }: MeetingRoomProps) {
  const { roomId } = useParams()
  const [participants, setParticipants] = useState<Participant[]>(defaultParticipants)
  const [isPending, startTransition] = useTransition()
  const [search, setSearch] = useState(searchQuery)
  const {
    listening: transcribing,
    transcript: transcribeText,
    supported: transcribeSupported,
    startListening: startTranscribing,
    stopListening: stopTranscribing,
  } = useSpeechRecognition()
  const [mute, setMute] = useState(false)

  useEffect(() => {
    startTransition(() => {
      setSearch(searchQuery)
    })
  }, [searchQuery, startTransition])

  const filteredParticipants = useMemo(() => {
    if (!search) return participants
    return participants.filter((participant) => participant.name.toLowerCase().includes(search.toLowerCase()) || participant.role.toLowerCase().includes(search.toLowerCase()))
  }, [participants, search])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setParticipants((current) =>
        current.map((participant, index) => ({
          ...participant,
          speaking: index === Math.floor(Math.random() * current.length),
          active: index === 0,
        })),
      )
    }, 5000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="space-y-5">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live meeting room</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">TeamVerse Live Session</h1>
          </div>
          <div className="rounded-3xl bg-slate-950/95 px-4 py-3 text-sm text-slate-300">Room ID: {roomId || '12345'}</div>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/20">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">Meeting participants</p>
            <p className="text-2xl font-semibold text-white">{filteredParticipants.length} people in session</p>
          </div>
          <button
            onClick={() => {
              setMute((state) => !state)
            }}
            className="rounded-3xl bg-slate-950/95 px-4 py-3 text-sm text-slate-200 transition hover:bg-slate-800"
          >
            {mute ? 'Unmute' : 'Mute'} mic
          </button>
        </div>
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-3xl bg-slate-800 px-4 py-3 text-sm text-slate-100">Transcribe</span>
          <span className={`rounded-3xl px-4 py-3 text-sm ${transcribing ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-200'}`}>
            {transcribing ? 'Transcribing…' : 'Ready to transcribe'}
          </span>
          <button
            type="button"
            onClick={() => (transcribing ? stopTranscribing() : startTranscribing())}
            className="rounded-3xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
          >
            {transcribing ? 'Stop transcribe' : 'Start transcribe'}
          </button>
          <span className="rounded-3xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">{transcribeSupported ? 'Speech recognition enabled' : 'Speech recognition unavailable'}</span>
        </div>
        <div className="mb-5 rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          {transcribing ? transcribeText || 'Transcribing speech…' : 'Use the chat mic to speak and send text generated from voice.'}
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4">
          {isPending ? <p className="text-sm text-slate-400">Updating participants…</p> : null}
          <ParticipantGrid participants={filteredParticipants} />
        </div>
      </div>
    </div>
  )
}
