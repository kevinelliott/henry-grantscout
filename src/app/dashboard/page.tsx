'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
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

export default function DashboardPage() {
  const [user, setUser] = useState<{ email?: string } | null>(null)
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
  const [grants, setGrants] = useState<Grant[]>([])
  const [hasSearched, setHasSearched] = useState(false)
  const [savedGrants, setSavedGrants] = useState<Set<string>>(new Set())
  const [showProfile, setShowProfile] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) router.push('/login')
      else setUser(user)
    })
  }, [router])

  const runSearch = () => {
    const matched = matchGrants({
      ...profile,
      isManufacturing: profile.industry === 'manufacturing',
    })
    setGrants(matched)
    setHasSearched(true)
    setShowProfile(false)
  }

  const toggleSave = (id: string) => {
    setSavedGrants(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  if (!user) return <div className="min-h-screen flex items-center justify-center"><p>Loading...</p></div>

  const opp = hasSearched ? calculateOpportunity(grants) : null

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-slate-800 px-6 py-4 no-print">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🔭</span>
            <span className="text-xl font-bold">GrantScout</span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">{user.email}</span>
            <button onClick={() => setShowProfile(!showProfile)} className="text-sm text-emerald-400 hover:text-emerald-300">
              {showProfile ? 'Hide Profile' : 'Edit Profile'}
            </button>
            <button onClick={handleSignOut} className="text-sm text-slate-400 hover:text-white">Sign Out</button>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Profile Editor */}
        {showProfile && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-4">Your Business Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm text-slate-400 mb-1">Industry</label>
                <select value={profile.industry} onChange={e => setProfile({...profile, industry: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white">
                  {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">State</label>
                <select value={profile.state} onChange={e => setProfile({...profile, state: e.target.value})}
                  className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white">
                  {ALL_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-1">Employees: {profile.employees}</label>
                <input type="range" min="1" max="500" value={profile.employees}
                  onChange={e => setProfile({...profile, employees: Number(e.target.value)})}
                  className="w-full accent-emerald-500 mt-2" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Woman-Owned', key: 'isWomanOwned' as const },
                { label: 'Minority-Owned', key: 'isMinorityOwned' as const },
                { label: 'Veteran-Owned', key: 'isVeteranOwned' as const },
                { label: 'Rural Location', key: 'isRural' as const },
                { label: 'R&D Activity', key: 'hasRD' as const },
                { label: 'Exporting', key: 'isExporting' as const },
              ].map(item => (
                <label key={item.key} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={profile[item.key] as boolean}
                    onChange={e => setProfile({...profile, [item.key]: e.target.checked})}
                    className="accent-emerald-500 w-4 h-4" />
                  {item.label}
                </label>
              ))}
            </div>
            <button onClick={runSearch} className="btn-primary w-full text-lg">
              🔭 Find Matching Grants
            </button>
          </div>
        )}

        {/* Results Summary */}
        {hasSearched && opp && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="card text-center">
                <p className="text-3xl font-bold text-emerald-400">{opp.grantCount}</p>
                <p className="text-xs text-slate-400">Grants Matched</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-emerald-400">{formatCurrency(opp.totalMax)}</p>
                <p className="text-xs text-slate-400">Max Potential</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-amber-400">{savedGrants.size}</p>
                <p className="text-xs text-slate-400">Saved Grants</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-blue-400">{opp.avgMatchScore}%</p>
                <p className="text-xs text-slate-400">Avg Match</p>
              </div>
            </div>

            {/* Grant Cards */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Your Grant Matches</h2>
              <button onClick={() => window.print()} className="text-sm text-slate-400 hover:text-white">🖨️ Print Report</button>
            </div>
            <div className="space-y-4">
              {grants.map(grant => (
                <div key={grant.id} className={`card card-hover ${savedGrants.has(grant.id) ? 'border-emerald-600' : ''}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                          grant.type === 'federal' ? 'bg-blue-900/50 text-blue-400 border border-blue-700/50' : 'bg-purple-900/50 text-purple-400 border border-purple-700/50'
                        }`}>
                          {grant.type === 'federal' ? '🏛️ Federal' : `📍 ${grant.state}`}
                        </span>
                        <span className="text-xs text-slate-500">{grant.category} • {grant.deadlineType}</span>
                      </div>
                      <h3 className="text-lg font-bold">{grant.name}</h3>
                      <p className="text-sm text-slate-400">{grant.agency}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <ScoreBadge score={grant.matchScore || 0} />
                      <button onClick={() => toggleSave(grant.id)}
                        className={`text-lg ${savedGrants.has(grant.id) ? 'text-amber-400' : 'text-slate-600 hover:text-amber-400'} transition`}>
                        {savedGrants.has(grant.id) ? '★' : '☆'}
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 mb-3">{grant.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-lg font-bold text-emerald-400">
                      {formatCurrency(grant.awardMin)} – {formatCurrency(grant.awardMax)}
                    </p>
                    <a href={grant.url} target="_blank" rel="noopener noreferrer"
                      className="text-sm text-emerald-400 hover:text-emerald-300 transition">
                      Apply / Details →
                    </a>
                  </div>
                  {grant.matchReasons && grant.matchReasons.length > 0 && (
                    <div className="flex flex-wrap gap-1">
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
          </>
        )}

        {!hasSearched && !showProfile && (
          <div className="card text-center py-12">
            <p className="text-3xl mb-4">🔭</p>
            <h3 className="text-xl font-bold mb-2">Ready to find grants?</h3>
            <p className="text-slate-400 mb-4">Click &quot;Edit Profile&quot; to set up your business profile and discover matching grants.</p>
            <button onClick={() => setShowProfile(true)} className="btn-primary">Set Up Profile</button>
          </div>
        )}
      </div>
    </div>
  )
}
