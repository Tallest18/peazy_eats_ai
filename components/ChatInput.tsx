'use client'

import { useState } from 'react'

interface SpeechRecognitionResultList {
  [index: number]: {
    [index: number]: {
      transcript: string
    }
  }
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionInstance {
  lang: string
  start: () => void
  onresult: ((event: SpeechRecognitionEvent) => void) | null
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionInstance
}

declare global {
  interface Window {
    webkitSpeechRecognition?: SpeechRecognitionConstructor
    SpeechRecognition?: SpeechRecognitionConstructor
  }
}

export default function ChatInput({
  onSend,
}: {
  onSend: (message: string) => void
}) {
  const [message, setMessage] = useState('')

  const startVoiceInput = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser.')
      return
    }

    const recognition = new SpeechRecognition()

    recognition.lang = 'en-US'

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      setMessage(event.results[0][0].transcript)
    }

    recognition.start()
  }

  return (
    <div className="p-6 border-t border-zinc-800">
      <div className="max-w-4xl mx-auto flex gap-4">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="I want spicy chicken under ₦5,000"
          className="flex-1 bg-zinc-900 rounded-2xl px-5 py-4 outline-none"
        />

        <button
          onClick={startVoiceInput}
          className="bg-zinc-800 px-5 rounded-2xl"
        >
          🎤
        </button>

        <button
          onClick={() => {
            if (!message.trim()) return

            onSend(message)
            setMessage('')
          }}
          className="bg-orange-500 px-6 rounded-2xl"
        >
          Send
        </button>
      </div>
    </div>
  )
}