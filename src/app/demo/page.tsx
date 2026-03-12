'use client'

import Link from 'next/link'
import { matchGrants, calculateOpportunity, demoProfile, type Grant } from '@/lib/grants-engine'

function formatCurrency(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`
  return `$${n.toLocaleString()}`
}

function ScoreBadge({ score }: { score: number }) {
  const cls = score >= 70 ? 'score-high' : score >= 50 ? 'score-medium' : 'score-low'
  return <span className={`score-badge ${cls}`}>{score}% match</span>
}

function GrantCard({ grant }: { grant: Grant }) {
  return (
    <div className="card card-hover">
      <div className="flex items-start justify-between mb-3">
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

      <p className="text-sm text-slate-300 mb-4">{grant.description}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 mb-1">Award Range</p>
          <p className="text-lg font-bold text-emerald-400">
            {formatCurrency(grant.awardMin)} – {formatCurrency(grant.awardMax)}
          </p>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-xs text-slate-500 mb-1">Deadline Type</p>
          <p className="text-lg font-bold capitalize">{grant.deadlineType}</p>
        </div>
      </div>

      {/* Match Reasons */}
      {grant.matchReasons && grant.matchReasons.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-slate-500 mb-2">Why you match:</p>
          <div className="flex flex-wrap gap-2">
            {grant.matchReasons.map((r, i) => (
              <span key={i} className="px-2 py-1 bg-emerald-900/20 border border-emerald-800/40 rounded text-xs text-emerald-300">
                ✓ {r}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Eligibility */}
      <div className="mb-4">
        <p className="text-xs text-slate-500 mb-2">Key eligibility:</p>
        <ul className="text-xs text-slate-400 space-y-1">
          {grant.eligibility.map((e, i) => (
            <li key={i}>• {e}</li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between">
        <a href={grant.url} target="_blank" rel="noopener noreferrer" className="text-sm text-emerald-400 hover:text-emerald-300 transition">
          View Program Details →
        </a>
        <button className="text-sm text-slate-400 hover:text-white transition" onClick={() => window.print()}>
          🖨️ Print
        </button>
      </div>
    </div>
  )
}

export default function DemoPage() {
  const grants = matchGrants(demoProfile)
  const opp = calculateOpportunity(grants)

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-slate-800 px-6 py-4 no-print">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🔭</span>
            <span className="text-xl font-bold">GrantScout</span>
          </Link>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-amber-900/30 border border-amber-700/50 rounded text-xs text-amber-400">Demo Mode</span>
            <Link href="/signup" className="btn-primary text-sm !py-2 !px-4">Start Free</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Demo Profile Banner */}
        <div className="card bg-gradient-to-r from-emerald-900/30 to-blue-900/30 border-emerald-700/50 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-sm text-emerald-400 mb-1">Demo Company</p>
              <h2 className="text-2xl font-bold">TechFlow Solutions</h2>
              <p className="text-sm text-slate-400">
                Technology • California • 12 employees • Woman-owned • Active R&D • Founded 2023
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-400">Potential Funding</p>
              <p className="text-3xl font-bold gradient-text">
                {formatCurrency(opp.totalMin)} – {formatCurrency(opp.totalMax)}
              </p>
              <p className="text-sm text-slate-500">{opp.grantCount} grants matched</p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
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
            <p className="text-3xl font-bold text-amber-400">{opp.avgMatchScore}%</p>
            <p className="text-xs text-slate-400">Avg Match Score</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-bold text-blue-400">{opp.topCategory}</p>
            <p className="text-xs text-slate-400">Top Category</p>
          </div>
        </div>

        {/* Grant List */}
        <h2 className="text-2xl font-bold mb-6">Your Grant Matches</h2>
        <div className="space-y-4">
          {grants.map(grant => (
            <GrantCard key={grant.id} grant={grant} />
          ))}
        </div>

        {/* CTA */}
        <div className="card text-center mt-12 bg-gradient-to-r from-emerald-900/20 to-blue-900/20 border-emerald-700/50 no-print">
          <h3 className="text-xl font-bold mb-2">This is demo data for TechFlow Solutions</h3>
          <p className="text-slate-400 mb-4">
            Sign up free to discover grants matched to YOUR business profile.
          </p>
          <Link href="/signup" className="btn-primary inline-block">
            Find My Grants — Free →
          </Link>
        </div>
      </div>
    </div>
  )
}
