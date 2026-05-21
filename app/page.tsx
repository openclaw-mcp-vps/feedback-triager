export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI-Powered Feedback Routing
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Route Customer Feedback to the{' '}
          <span className="text-[#58a6ff]">Right Team</span>, Instantly
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Feedback Triager uses AI to classify incoming feedback, assign priority scores, and automatically route tickets to the correct team — no manual triage needed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
          >
            Start Free Trial — $18/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-3 rounded-lg transition-colors text-base"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🤖', title: 'AI Classification', desc: 'OpenAI categorizes every piece of feedback by topic, sentiment, and urgency in real time.' },
            { icon: '📡', title: 'Smart Routing', desc: 'Rules engine sends tickets to the right team — support, product, or engineering — automatically.' },
            { icon: '📊', title: 'Priority Scoring', desc: 'Each item gets a priority score so your team always works on what matters most first.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <span className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest">Pro Plan</span>
          <div className="mt-4 mb-2">
            <span className="text-5xl font-bold text-white">$18</span>
            <span className="text-[#8b949e] ml-1">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to triage feedback at scale</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited feedback submissions',
              'AI classification & priority scoring',
              'Up to 10 team routing rules',
              'Webhook integrations (Zendesk, Intercom)',
              'Real-time routing dashboard',
              'Analytics & reporting',
              'Email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-base"
          >
            Get Started
          </a>
          <p className="text-[#8b949e] text-xs mt-4">7-day free trial. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the AI classify feedback?',
              a: 'We use the OpenAI API to analyze each feedback submission and assign a category (bug, feature request, billing, etc.), a sentiment score, and an urgency level. This happens in under a second.',
            },
            {
              q: 'Which platforms can I integrate with?',
              a: 'Feedback Triager supports webhooks for Zendesk, Intercom, Freshdesk, and any custom HTTP endpoint. You can also submit feedback directly via our REST API.',
            },
            {
              q: 'Can I customize the routing rules?',
              a: 'Yes. You can define up to 10 routing rules based on category, priority score, keywords, or any combination. Rules are applied in order and can be updated at any time from the dashboard.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-[#8b949e] text-xs">
        © {new Date().getFullYear()} Feedback Triager. All rights reserved.
      </footer>
    </main>
  )
}
