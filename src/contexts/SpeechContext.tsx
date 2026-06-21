import { createContext, useContext } from 'react'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'

interface SpeechContextValue {
  supported: boolean
  listening: boolean
  transcript: string
  startListening: () => void
  stopListening: () => void
  resetTranscript: () => void
}

const SpeechContext = createContext<SpeechContextValue | null>(null)

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const recognition = useSpeechRecognition()

  return <SpeechContext.Provider value={recognition}>{children}</SpeechContext.Provider>
}

export function useSpeechRecognitionContext() {
  const context = useContext(SpeechContext)
  if (!context) {
    throw new Error('useSpeechRecognitionContext must be used within a SpeechProvider')
  }
  return context
}
