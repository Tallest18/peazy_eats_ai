import { NextResponse } from 'next/server'
import { askGemma } from '@/lib/gemma'
import { SYSTEM_PROMPT } from '@/lib/prompt'

export async function POST(req: Request) {
  const body = await req.json()

  const messages = [
    {
      role: 'system',
      content: SYSTEM_PROMPT,
    },
    ...body.messages,
  ]

  const reply = await askGemma(messages)

  return NextResponse.json({ reply })
}