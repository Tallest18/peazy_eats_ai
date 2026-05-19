import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Local Eats Africa AI',
  description: 'AI powered food ordering assistant'
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}