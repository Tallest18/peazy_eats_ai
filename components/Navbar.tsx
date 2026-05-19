import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-6 border-b border-gray-800">
      <h1 className="text-2xl font-bold text-orange-500">
        Local Eats Africa AI
      </h1>

      <Link
        href="/chat"
        className="bg-orange-500 px-5 py-2 rounded-xl"
      >
        Try Demo
      </Link>
    </nav>
  )
}