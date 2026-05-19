import axios from 'axios'

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant'
  content: string
}

type OpenRouterChoice = {
  message: {
    content: string
  }
}

type OpenRouterResponse = {
  choices: OpenRouterChoice[]
}

export async function askGemma(messages: ChatMessage[]) {
  const response = await axios.post<OpenRouterResponse>(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'google/gemma-3-27b-it:free',
      messages,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  )

  return response.data.choices[0].message.content
}