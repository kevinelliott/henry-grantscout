'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="card max-w-md w-full">
        <Link href="/" className="flex items-center gap-2 mb-8 justify-center">
          <span className="text-2xl">🔭</span>
          <span className="text-xl font-bold">GrantScout</span>
        </Link>
        <h2 className="text-2xl font-bold text-center mb-2">Start Finding Grants</h2>
        <p className="text-center text-slate-400 text-sm mb-6">Free account • 3 grant matches included</p>
        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white"
              required placeholder="you@company.com" />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-3 text-white"
              required placeholder="••••••••" minLength={6} />
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Creating account...' : 'Create Free Account →'}
          </button>
        </form>
        <p className="text-center text-sm text-slate-400 mt-4">
          Already have an account? <Link href="/login" className="text-emerald-400 hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  )
}
