'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { apiRequest } from '@/lib/apiClient'
import { validateEmail } from '@/lib/inputValidation'
import type { AccountData } from '@/lib/accountTypes'

/** Sends a signed-in member on: inactive accounts to Account, everyone else to the Feed in their last session. */
export async function continueSignedIn(userId: string, go: (path: string) => void) {
  // Admin and Staff logins never use the member app. Keep the session and continue on Admin sign-in,
  // which asks for the authenticator code (or sends a new account to enroll) without a second password.
  const role = await apiRequest<{ linkedAs: 'admin' | 'staff' | null }>('/api/account/role')
  if (role.linkedAs) { go('/admin/sign-in'); return }
  const account = await apiRequest<AccountData>('/api/account')
  if (account.preferences.account_state !== 'active') { go('/profile/settings/account'); return }
  if (!account.profile.last_session_mode || !account.profile.session_mode_reassignment_seen) {
    const { error } = await supabase.from('profiles').update({ last_session_mode: account.profile.last_session_mode || 'rider', session_mode_reassignment_seen: true }).eq('id', userId)
    if (error) throw error
  }
  go('/feed')
}

// Sign-in lives on Landing (Get started). Sign up and Forgot password open the single account page.
export default function SignInForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  async function signIn(event: React.FormEvent) {
    event.preventDefault()
    const emailError = validateEmail(email)
    if (emailError) { setError(emailError); return }
    if (!password) { setError('Enter your password.'); return }
    setLoading(true); setError('')
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (signInError || !data.user) { setError(signInError?.message || 'Sign in did not complete.'); return }
      await continueSignedIn(data.user.id, path => router.replace(path))
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Sign in is temporarily unavailable. Please try again.') }
    finally { setLoading(false) }
  }
  return <form className="signin-form" onSubmit={signIn} noValidate>
    {error && <div className="form-error-summary" role="alert">{error}</div>}
    <label className="form-field" htmlFor="signin-email">Email<input id="signin-email" type="email" autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setError('') }} /></label>
    <label className="form-field" htmlFor="signin-password">Password<input id="signin-password" type="password" autoComplete="current-password" value={password} onChange={event => { setPassword(event.target.value); setError('') }} /></label>
    <button className="primary-button auth-submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
    <p className="auth-links"><Link href="/login?mode=signup">Sign up</Link> · <Link href="/login?mode=forgot">Forgot password?</Link></p>
  </form>
}
