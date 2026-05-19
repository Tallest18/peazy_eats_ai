type ChatMessageProps = {
  message: {
    role: 'user' | 'assistant' | string
    content: string
  }
}

export default function ChatMessage({ message }: ChatMessageProps) {
  return (
    <div
      className={`mb-6 flex ${
        message.role === 'user'
          ? 'justify-end'
          : 'justify-start'
      }`}
    >
      <div
        className={`max-w-xl p-4 rounded-2xl ${
          message.role === 'user'
            ? 'bg-orange-500'
            : 'bg-zinc-900'
        }`}
      >
        {message.content}
      </div>
    </div>
  )
}