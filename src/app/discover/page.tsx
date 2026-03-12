'use client'

import { useState } from 'react'
import Link from 'next/link'
import { matchGrants, calculateOpportunity, ALL_STATES, INDUSTRIES, type BusinessProfile, type Grant } from '@/lib/grants-engine'

function formatCurrency(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`
  return `$${n.toLocaleString()}`
}

function ScoreBadge({ score }: { score: number }) {
  const cls = score >= 70 ? 'score-high' : score >= 50 ? 'score-medium' : 'score-low'
  return <span className={`score-badge ${cls}`}>{score}% match</span>
}

export default function DiscoverPage() {
  const [step, setStep] = useState(1)
  const [profile, setProfile] = useState<BusinessProfile>({
    industry: 'technology',
    state: 'CA',
    employees: 10,
    revenue: 500000,
    yearFounded: 2023,
    isWomanOwned: false,
    isMinorityOwned: false,
    isVeteranOwned: false,
    isRural: false,
    hasRD: false,
    isExporting: false,
    isManufacturing: false,
  })
  const [results, setResults] = useState<Grant[]>([])

  const runDiscovery = () => {
    const grants = matchGrants({
      ...profile,
      isManufacturing: profile.industry === 'manufacturing',
    })
    setResults(grants)
    setStep(3)
  }

  return (
    <div className="min-h-screen">
      <nav className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🔭</span>
            <span className="text-xl font-bold">GrantScout</span>
          </Link>
          <Link href="/signup" className="btn-primary text-sm !py-2 !px-4">Start Free</Link>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Progress */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-400'
              }`}>{s}</div>
              <span className={`text-sm ${step >= s ? 'text-white' : 'text-slate-500'}`}>
                {s === 1 ? 'Basics' : s === 2 ? 'Details' : 'Results'}
              </span>
              {s < 3 && <div className={`w-16 h-0.5 ${step > s ? 'bg-emerald-600' : 'bg-slate-700'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Basics */}
        {step === 1 && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Tell us about your business</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Industry</label>
                <select value={profile.industry} onChange={e => setProfile({...profile, industry: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white">
                  {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">State</label>
                <select value={profile.state} onChange={e => setProfile({...profile, state: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white">
                  {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Number of Employees: {profile.employees}</label>
                <input type="range" min="1" max="500" value={profile.employees} onChange={e => setProfile({...profile, employees: Number(e.target.value)})}
                  className="w-full accent-emerald-500" />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Annual Revenue</label>
                <select value={profile.revenue} onChange={e => setProfile({...profile, revenue: Number(e.target.value)})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white">
                  <option value={100000}>Under $100K</option>
                  <option value={250000}>$100K–$250K</option>
                  <option value={500000}>$250K–$500K</option>
                  <option value={1000000}>$500K–$1M</option>
                  <option value={2500000}>$1M–$5M</option>
                  <option value={7500000}>$5M–$10M</option>
                  <option value={15000000}>$10M+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Year Founded</label>
                <select value={profile.yearFounded} onChange={e => setProfile({...profile, yearFounded: Number(e.target.value)})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white">
                  {Array.from({ length: 30 }, (_, i) => 2026 - i).map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
            <button onClick={() => setStep(2)} className="btn-primary w-full mt-6 text-lg">
              Next: Business Details →
            </button>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="card">
            <h2 className="text-2xl font-bold mb-2">A few more details</h2>
            <p className="text-sm text-slate-400 mb-6">These help us find demographic-specific and activity-specific grants</p>
            <div className="space-y-4">
              {[
                { label: 'Woman-owned business (51%+ ownership)', key: 'isWomanOwned' as const },
                { label: 'Minority-owned business (51%+ ownership)', key: 'isMinorityOwned' as const },
                { label: 'Veteran-owned business', key: 'isVeteranOwned' as const },
                { label: 'Located in a rural area (<50K population)', key: 'isRural' as const },
                { label: 'We conduct R&D or develop new products/technology', key: 'hasRD' as const },
                { label: 'We export or plan to export internationally', key: 'isExporting' as const },
              ].map(item => (
                <label key={item.key} className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-800 transition">
                  <input type="checkbox" checked={profile[item.key] as boolean}
                    onChange={e => setProfile({...profile, [item.key]: e.target.checked})}
                    className="accent-emerald-500 w-5 h-5" />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setStep(1)} className="btn-secondary flex-1">← Back</button>
              <button onClick={runDiscovery} className="btn-primary flex-1 text-lg">
                🔭 Discover My Grants →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 3 && (
          <div>
            {(() => {
              const opp = calculateOpportunity(results)
              return (
                <>
                  <div className="card bg-gradient-to-r from-emerald-900/30 to-blue-900/30 border-emerald-700/50 mb-8 text-center">
                    <p className="text-sm text-emerald-400 mb-2">🎉 Grant Discovery Complete</p>
                    <p className="text-4xl font-bold gradient-text mb-2">{opp.grantCount} Grants Found</p>
                    <p className="text-xl text-white">
                      {formatCurrency(opp.totalMin)} – {formatCurrency(opp.totalMax)} in potential funding
                    </p>
                    <p className="text-sm text-slate-400 mt-2">Average match score: {opp.avgMatchScore}%</p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {results.map(grant => (
                      <div key={grant.id} className="card card-hover">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                grant.type === 'federal' ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50' : 'bg-purple-900/50 text-purple-400 border border-purple-700/50'
                              }`}>
                                {grant.type === 'federal' ? '🏛️ Federal' : `📍 ${grant.state}`}
                              </span>
                              <span className="text-xs text-slate-500">{grant.category}</span>
                            </div>
                            <h3 className="text-lg font-bold">{grant.name}</h3>
                            <p className="text-sm text-slate-400">{grant.agency}</p>
                          </div>
                          <ScoreBadge score={grant.matchScore || 0} />
                        </div>
                        <p className="text-sm text-slate-300 mb-3">{grant.description}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-emerald-400">
                            {formatCurrency(grant.awardMin)} – {formatCurrency(grant.awardMax)}
                          </p>
                          <span className="text-xs text-slate-500 capitalize">{grant.deadlineType} deadline</span>
                        </div>
                        {grant.matchReasons && grant.matchReasons.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {grant.matchReasons.map((r, i) => (
                              <span key={i} className="px-2 py-0.5 bg-emerald-900/20 border border-emerald-800/40 rounded text-xs text-emerald-300">
                                ✓ {r}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="card text-center bg-gradient-to-r from-emerald-900/20 to-blue-900/20 border-emerald-700/50">
                    <h3 className="text-xl font-bold mb-2">Save your results & track deadlines</h3>
                    <p className="text-slate-400 mb-4">Free accounts get 3 saved grants. Pro unlocks everything.</p>
                    <div className="flex items-center justify-center gap-3">
                      <Link href="/signup" className="btn-primary">Sign Up Free</Link>
                      <button onClick={() => { setStep(1); setResults([]) }} className="btn-secondary">
                        Start Over
                      </button>
                    </div>
                  </div>
                </>
              )
            })()}
          </div>
        )}
      </div>
    </div>
  )
}
