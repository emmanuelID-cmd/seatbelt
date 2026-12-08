'use client'

import { useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { validateEmail } from '@/lib/inputValidation'

// Forgot password tab of the account page; the emailed link opens /reset-password.
// Forgot email is the contingency when both the email and password are forgotten.
export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  async function send(event: React.FormEvent) {
    event.preventDefault()
    const emailError = validateEmail(email)
    if (emailError) { setError(emailError); return }
    setLoading(true); setError('')
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password` })
    setLoading(false)
    // The same confirmation is shown whether or not an account exists.
    if (resetError && resetError.status !== 400) { setError('The reset email could not be sent. Please try again.'); return }
    setSent(true)
  }
  return <div>
    {sent ? <p className="success-message" role="status">If an account uses {email.trim()}, we sent a link to reset its password. Check your inbox.</p>
      : <form onSubmit={send} noValidate>
        {error && <div className="form-error-summary" role="alert">{error}</div>}
        <label className="form-field" htmlFor="forgot-email">Email<input id="forgot-email" type="email" autoComplete="email" value={email} onChange={event => { setEmail(event.target.value); setError('') }} aria-invalid={Boolean(error)} /></label>
        <button className="primary-button auth-submit" disabled={loading}>{loading ? 'Sending…' : 'Send reset link'}</button>
      </form>}
    <details className="settings-disclosure settings-list forgot-email">
      <summary className="settings-link"><span className="settings-row-text"><strong>Forgot the email you used?</strong><small>Only if you forgot both your email and password</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">▾</span></span></summary>
      <div className="settings-disclosure-body">
        <p>Email <a href="mailto:support@useseatbelt.com">support@useseatbelt.com</a> (support@useseatbelt.com) with your full name, the phone number on your account and roughly when you joined. We verify your identity before sharing account details.</p>
        <p><Link href="/contact">More ways to contact us</Link></p>
      </div>
    </details>
    <p className="auth-links"><Link href="/landing">Back to sign in</Link></p>
  </div>
}
