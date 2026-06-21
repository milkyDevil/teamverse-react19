import { useEffect, useMemo, useState } from 'react'

const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition

export function useSpeechRecognition() {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const supported = useMemo(() => Boolean(SpeechRecognition), [])

  useEffect(() => {
    if (!supported || !listening) {
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const text = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join('')
      setTranscript(text.trim())
    }

    recognition.onerror = () => {
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognition.start()
    return () => {
      recognition.stop()
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
    }
  }, [listening, supported])

  return {
    supported,
    listening,
    transcript,
    startListening: () => setListening(true),
    stopListening: () => setListening(false),
    resetTranscript: () => setTranscript(''),
  }
}
