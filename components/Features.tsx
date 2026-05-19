export default function Features() {
  const features = [
    'Conversational Ordering',
    'Voice Ordering',
    'AI Recommendations',
    'Context Memory',
  ]

  return (
    <section className="py-20 px-6">
      <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature}
            className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800"
          >
            <h3 className="text-2xl font-bold text-orange-500">
              {feature}
            </h3>
          </div>
        ))}
      </div>
    </section>
  )
}