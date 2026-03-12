'use client'

import { useState } from 'react'
import Link from 'next/link'
import { matchGrants, calculateOpportunity, ALL_STATES, INDUSTRIES, type BusinessProfile } from '@/lib/grants-engine'

function GrantCalculator() {
  const [state, setState] = useState('CA')
  const [industry, setIndustry] = useState('technology')
  const [employees, setEmployees] = useState(10)
  const [isWomanOwned, setIsWomanOwned] = useState(false)
  const [isVeteranOwned, setIsVeteranOwned] = useState(false)
  const [hasRD, setHasRD] = useState(false)
  const [isRural, setIsRural] = useState(false)
  const [calculated, setCalculated] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof calculateOpportunity> | null>(null)

  const calculate = () => {
    const profile: BusinessProfile = {
      industry,
      state,
      employees,
      revenue: 500000,
      yearFounded: 2022,
      isWomanOwned,
      isMinorityOwned: false,
      isVeteranOwned,
      isRural,
      hasRD,
      isExporting: false,
      isManufacturing: industry === 'manufacturing',
    }
    const grants = matchGrants(profile)
    const opp = calculateOpportunity(grants)
    setResult(opp)
    setCalculated(true)
  }

  return (
    <div className="card max-w-2xl mx-auto">
      <h3 className="text-xl font-bold mb-1">🔍 Free Grant Discovery Calculator</h3>
      <p className="text-sm text-slate-400 mb-6">See how much grant funding your business could qualify for</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">State</label>
          <select value={state} onChange={e => setState(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white">
            {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Industry</label>
          <select value={industry} onChange={e => setIndustry(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white">
            {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm text-slate-400 mb-1">Employees: {employees}</label>
        <input type="range" min="1" max="200" value={employees} onChange={e => setEmployees(Number(e.target.value))} className="w-full accent-emerald-500" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Woman-Owned', checked: isWomanOwned, set: setIsWomanOwned },
          { label: 'Veteran-Owned', checked: isVeteranOwned, set: setIsVeteranOwned },
          { label: 'R&D Activity', checked: hasRD, set: setHasRD },
          { label: 'Rural Location', checked: isRural, set: setIsRural },
        ].map(item => (
          <label key={item.label} className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" checked={item.checked} onChange={e => item.set(e.target.checked)} className="accent-emerald-500 w-4 h-4" />
            {item.label}
          </label>
        ))}
      </div>

      <button onClick={calculate} className="btn-primary w-full text-lg">
        Discover My Grants →
      </button>

      {calculated && result && (
        <div className="mt-6 p-4 bg-emerald-900/30 border border-emerald-700/50 rounded-lg text-center">
          <p className="text-sm text-emerald-400 mb-1">Your business could qualify for</p>
          <p className="text-4xl font-bold gradient-text mb-1">
            {result.grantCount} Grants
          </p>
          <p className="text-2xl font-semibold text-white mb-2">
            ${(result.totalMin / 1000).toFixed(0)}K – ${(result.totalMax / 1000000).toFixed(1)}M+ in potential funding
          </p>
          <p className="text-sm text-slate-400 mb-4">
            Top category: {result.topCategory} • Avg match score: {result.avgMatchScore}%
          </p>
          <Link href="/demo" className="btn-primary inline-block">
            See Full Grant Matches →
          </Link>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-slate-800 px-6 py-4 no-print">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔭</span>
            <span className="text-xl font-bold">GrantScout</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/demo" className="text-sm text-slate-400 hover:text-white transition">Demo</Link>
            <Link href="/discover" className="text-sm text-slate-400 hover:text-white transition">Discover</Link>
            <Link href="/login" className="text-sm text-slate-400 hover:text-white transition">Log In</Link>
            <Link href="/signup" className="btn-primary text-sm !py-2 !px-4">Start Free</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block px-4 py-1 rounded-full bg-emerald-900/30 border border-emerald-700/50 text-sm text-emerald-400 mb-6">
            $billions in small business grants go unclaimed every year
          </div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Free Money Your Business<br />
            <span className="gradient-text">Never Knew Existed</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            GrantScout matches your business to federal and state grants worth <strong className="text-white">$10K–$500K+</strong>. 
            Real programs. Real agencies. Real deadlines. Not a directory — an intelligence engine.
          </p>
          <div className="flex items-center justify-center gap-4 mb-4">
            <Link href="/signup" className="btn-primary text-lg !py-3 !px-8">Find My Grants Free →</Link>
            <Link href="/demo" className="btn-secondary text-lg !py-3 !px-8">See Demo</Link>
          </div>
          <p className="text-sm text-slate-500">No credit card required • 3 free grant matches • Pro unlocks everything</p>
        </div>
      </section>

      {/* Calculator */}
      <section className="px-6 py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <GrantCalculator />
        </div>
      </section>

      {/* Problem Section */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">The Grant Gap Is Massive</h2>
          <p className="text-lg text-slate-400 text-center max-w-2xl mx-auto mb-12">
            Small businesses leave billions in grant funding unclaimed because finding and applying is overwhelming. 
            GrantScout fixes that.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { stat: '$150B+', label: 'in federal grants issued annually', sub: 'SBA, USDA, DOE, EDA, NIST...' },
              { stat: '90%', label: 'of small businesses never apply', sub: 'Most don\'t know grants exist for them' },
              { stat: '$47K', label: 'average small grant award', sub: 'Enough to hire, expand, or launch' },
            ].map(item => (
              <div key={item.stat} className="card text-center">
                <p className="text-4xl font-bold gradient-text mb-2">{item.stat}</p>
                <p className="text-white font-medium mb-1">{item.label}</p>
                <p className="text-sm text-slate-500">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How GrantScout Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Tell Us About You', desc: 'Industry, state, size, and demographics. Takes 60 seconds.' },
              { step: '2', title: 'Get Matched', desc: 'Our engine scans 30+ federal and state grants for your specific profile.' },
              { step: '3', title: 'See Your Opportunities', desc: 'Ranked by match score with award ranges, deadlines, and eligibility details.' },
              { step: '4', title: 'Apply With Confidence', desc: 'Direct links to applications, eligibility checklists, and deadline reminders.' },
            ].map(item => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-900/50 border border-emerald-700 flex items-center justify-center text-emerald-400 font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why GrantScout Over the Alternatives?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3 px-4 text-slate-400">Feature</th>
                  <th className="text-center py-3 px-4 text-emerald-400">GrantScout ($19/mo)</th>
                  <th className="text-center py-3 px-4 text-slate-400">GrantWatch ($199/yr)</th>
                  <th className="text-center py-3 px-4 text-slate-400">Instrumentl ($179/mo)</th>
                  <th className="text-center py-3 px-4 text-slate-400">Grant Consultant ($150/hr)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Auto-matching to your profile', gs: '✅', gw: '❌', inst: '✅', gc: '✅' },
                  { feature: 'Federal + State grants', gs: '✅', gw: '✅', inst: '✅', gc: '✅' },
                  { feature: 'Match scoring', gs: '✅', gw: '❌', inst: '❌', gc: '✅' },
                  { feature: 'Deadline tracking', gs: '✅', gw: '❌', inst: '✅', gc: '✅' },
                  { feature: 'Eligibility checklists', gs: '✅', gw: '❌', inst: '❌', gc: '✅' },
                  { feature: 'Small business focused', gs: '✅', gw: '⚠️ General', inst: '❌ Nonprofits', gc: '✅' },
                  { feature: 'Annual cost', gs: '$228', gw: '$199', inst: '$2,148', gc: '$5,000+' },
                ].map(row => (
                  <tr key={row.feature} className="border-b border-slate-800">
                    <td className="py-3 px-4">{row.feature}</td>
                    <td className="text-center py-3 px-4">{row.gs}</td>
                    <td className="text-center py-3 px-4 text-slate-500">{row.gw}</td>
                    <td className="text-center py-3 px-4 text-slate-500">{row.inst}</td>
                    <td className="text-center py-3 px-4 text-slate-500">{row.gc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">Simple Pricing</h2>
          <p className="text-center text-slate-400 mb-12">One grant covers years of GrantScout. That&apos;s the math.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 'Free',
                period: '',
                features: ['3 grant matches', 'Federal grants only', 'Basic eligibility check', 'No account required'],
                cta: 'Start Free',
                highlight: false,
              },
              {
                name: 'Pro',
                price: '$19',
                period: '/mo',
                features: ['Unlimited grant matches', 'Federal + State grants', 'Match scoring & ranking', 'Deadline reminders', 'Eligibility checklists', 'Direct application links', 'Saved searches'],
                cta: 'Start Pro Trial',
                highlight: true,
              },
              {
                name: 'Advisor',
                price: '$79',
                period: '/mo',
                features: ['Everything in Pro', 'Multi-client management', 'White-label reports', 'CPA/advisor dashboard', 'Batch client scanning', 'Priority support'],
                cta: 'Contact Sales',
                highlight: false,
              },
            ].map(tier => (
              <div key={tier.name} className={`card text-center ${tier.highlight ? 'border-emerald-600 ring-1 ring-emerald-600/50' : ''}`}>
                {tier.highlight && <div className="text-xs text-emerald-400 font-bold uppercase mb-2">Most Popular</div>}
                <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-slate-400">{tier.period}</span>
                </div>
                <ul className="text-left space-y-2 mb-6">
                  {tier.features.map(f => (
                    <li key={f} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className={tier.highlight ? 'btn-primary w-full block' : 'btn-secondary w-full block'}>
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Grants for Every Business Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: '💻', label: 'Tech Startups', desc: 'SBIR/STTR, innovation grants' },
              { emoji: '🏭', label: 'Manufacturers', desc: 'NIST MEP, state manufacturing funds' },
              { emoji: '🌾', label: 'Agriculture', desc: 'USDA VAPG, rural development' },
              { emoji: '🔬', label: 'Biotech / Life Sci', desc: 'NIH SBIR, state life sci funds' },
              { emoji: '👩‍💼', label: 'Women-Owned', desc: 'Amber Grant, SBA programs' },
              { emoji: '🎖️', label: 'Veteran-Owned', desc: 'VBOC, veteran startup grants' },
              { emoji: '🌿', label: 'Clean Energy', desc: 'DOE Small Business Vouchers' },
              { emoji: '🏗️', label: 'Construction', desc: 'EDA, state infrastructure funds' },
            ].map(item => (
              <div key={item.label} className="card card-hover text-center py-6">
                <div className="text-3xl mb-2">{item.emoji}</div>
                <h3 className="font-semibold mb-1 text-sm">{item.label}</h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">
            Your Business Is Leaving<br /><span className="gradient-text">Free Money on the Table</span>
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            One grant award covers years of GrantScout. The average small business grant is $47K. 
            Your subscription is $228/year. That&apos;s a 200x return.
          </p>
          <Link href="/signup" className="btn-primary text-lg !py-4 !px-10 inline-block">
            Find My Grants — Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-8 text-center text-sm text-slate-500">
        <p>© 2026 GrantScout • Built for small businesses tired of leaving money unclaimed</p>
        <p className="mt-2">Grant data sourced from SBA, USDA, DOE, EDA, NIST, and state economic development agencies</p>
      </footer>
    </div>
  )
}
