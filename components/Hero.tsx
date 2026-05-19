'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold leading-tight"
        >
          Order Food Like You&apos;re
          <span className="text-orange-500"> Texting a Friend</span>
        </motion.h1>

        <p className="mt-6 text-xl text-gray-400">
          Conversational AI food ordering powered by Gemma 4.
        </p>

        <Link
          href="/chat"
          className="inline-block mt-10 bg-orange-500 px-8 py-4 rounded-2xl text-lg font-semibold"
        >
          Start Ordering
        </Link>
      </div>
    </section>
  )
}