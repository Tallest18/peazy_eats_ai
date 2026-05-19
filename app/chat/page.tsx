'use client'

import { useState } from 'react'
import ChatInput from '@/components/ChatInput'
import ChatMessage from '@/components/ChatMessage'
import TypingLoader from '@/components/TypingLoader'

type Message = {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)

  const sendMessage = async (message: string) => {
    const userMessage: Message = {
      role: 'user',
      content: message,
    }

    setMessages((prev) => [...prev, userMessage])

    setLoading(true)

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [...messages, userMessage],
      }),
    })

    const data = await res.json()
    const assistantMessage: Message = {
      role: 'assistant',
      content: data.reply,
    }

    setMessages((prev) => [
      ...prev,
      assistantMessage,
    ])

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <div className="flex-1 overflow-y-auto p-6 max-w-4xl mx-auto w-full">
        {messages.map((message, index) => (
          <ChatMessage key={index} message={message} />
        ))}

        {loading && <TypingLoader />}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  )
}