export default function Page() {
  const faqs = [
    {
      q: 'Which review platforms do you monitor?',
      a: 'Google, Yelp, Facebook, TripAdvisor, and dozens of industry-specific sites — all in one dashboard.'
    },
    {
      q: 'How does the AI response suggestion work?',
      a: 'Our AI analyzes each review\'s sentiment and context, then generates a professional, personalized reply you can send with one click.'
    },
    {
      q: 'Can I manage multiple business locations?',
      a: 'Yes. Add unlimited locations under one account — perfect for franchises and marketing agencies managing multiple clients.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Review Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Never Miss a Review<br />
          <span className="text-[#58a6ff]">Across Every Platform</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          ReviewRadar aggregates Google, Yelp, Facebook and more into one dashboard — with sentiment analysis and AI-generated response suggestions delivered in real time.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $12/mo
        </a>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[['10+', 'Platforms tracked'], ['Real-time', 'Notifications'], ['AI', 'Response drafts']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-extrabold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-xs font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">All-Inclusive Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$12<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay on top of your reputation.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Monitor Google, Yelp, Facebook & more',
              'Real-time email & SMS alerts',
              'Sentiment analysis on every review',
              'AI-powered response suggestions',
              'Unlimited business locations',
              'Monthly reputation reports'
            ].map(f => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} ReviewRadar. All rights reserved.
      </footer>
    </main>
  )
}
