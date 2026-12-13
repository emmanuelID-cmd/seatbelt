'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AccountPage, { Feedback } from '@/components/AccountPage'
import { supabase } from '@/lib/supabase'
import { validateEmail } from '@/lib/inputValidation'

type Step = 'password' | 'code'

async function adminStatus(): Promise<{ status: number; requiresStepUp?: boolean }> {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return { status: 401 }
  const response = await fetch('/api/admin/security', { headers: { Authorization: `Bearer ${session.access_token}` } })
  if (!response.ok) return { status: response.status }
  return { status: 200, ...(await response.json() as { requiresStepUp: boolean }) }
}

// Phase 7B: the only way into the Admin side. Password first, then an authenticator code.
export default function AdminSignIn() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('password')
  const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [code, setCode] = useState('')
  const [factorId, setFactorId] = useState('')
  const [busy, setBusy] = useState(false), [error, setError] = useState('')

  /** Decides the next step for a signed-in session: no access, enroll, enter a code, or open Admin. */
  async function route() {
    const status = await adminStatus()
    if (status.status === 401) { setStep('password'); return }
    if (status.status === 403) {
      await supabase.auth.signOut()
      setStep('password'); setError('This account does not have administrator access.'); return
    }
    if (status.status !== 200) throw new Error('Administrator sign-in is temporarily unavailable. Please try again later.')
    if (!status.requiresStepUp) { router.replace('/admin'); return }
    const { data, error: factorError } = await supabase.auth.mfa.listFactors()
    if (factorError) throw factorError
    const factor = data.totp.find(item => item.status === 'verified')
    if (!factor) { router.replace('/admin/security'); return }
    setFactorId(factor.id); setStep('code')
  }

  useEffect(() => {
    const timer = window.setTimeout(() => { void route().catch(cause => setError(cause instanceof Error ? cause.message : 'Administrator sign-in is temporarily unavailable.')) }, 0)
    return () => window.clearTimeout(timer)
    // Runs once on open to resume a signed-in session.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function signIn(event: React.FormEvent) {
    event.preventDefault()
    const emailError = validateEmail(email)
    if (emailError) { setError(emailError); return }
    if (!password) { setError('Enter your password.'); return }
    setBusy(true); setError('')
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      if (signInError) { setError(signInError.message); return }
      setPassword('')
      await route()
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Administrator sign-in is temporarily unavailable.') }
    finally { setBusy(false) }
  }

  async function verify(event: React.FormEvent) {
    event.preventDefault()
    const normalized = code.replace(/\s/g, '')
    if (!/^\d{6}$/.test(normalized)) { setError('Enter the six-digit code from your authenticator app.'); return }
    setBusy(true); setError('')
    try {
      const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({ factorId, code: normalized })
      if (verifyError) { setError(verifyError.message); return }
      setCode('')
      await route()
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'The authenticator code could not be verified.') }
    finally { setBusy(false) }
  }

  async function cancel() {
    await supabase.auth.signOut()
    setStep('password'); setCode(''); setError('')
  }

  return <AccountPage title="Admin sign-in" back="/landing">
    <div className="auth-narrow">
      <p className="status-note">For Seatbelt administrators only. Members sign in on the home page. Seatbelt staff will never ask for your password or codes.</p>
      <Feedback error={error} />
      {step === 'password' ? <form className="signin-form" onSubmit={signIn} noValidate>
        <label className="form-field" htmlFor="admin-email">Admin email<input id="admin-email" type="email" autoComplete="username" value={email} onChange={event => { setEmail(event.target.value); setError('') }} /></label>
        <label className="form-field" htmlFor="admin-password">Password<input id="admin-password" type="password" autoComplete="current-password" value={password} onChange={event => { setPassword(event.target.value); setError('') }} /></label>
        <button className="primary-button auth-submit" disabled={busy}>{busy ? 'Signing in…' : 'Continue'}</button>
      </form> : <form className="signin-form" onSubmit={verify} noValidate>
        <label className="form-field" htmlFor="admin-code">Authenticator code<input id="admin-code" inputMode="numeric" autoComplete="one-time-code" maxLength={7} value={code} onChange={event => { setCode(event.target.value); setError('') }} /></label>
        <button className="primary-button auth-submit" disabled={busy}>{busy ? 'Verifying…' : 'Verify and open Admin'}</button>
        <button type="button" className="secondary-button" disabled={busy} onClick={() => void cancel()}>Use a different account</button>
      </form>}
    </div>
  </AccountPage>
}
