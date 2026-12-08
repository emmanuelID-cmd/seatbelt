'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import AccountPage, { SegmentedControl } from '@/components/AccountPage'
import ForgotPassword from '@/components/ForgotPassword'
import { continueSignedIn } from '@/components/SignInForm'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import FieldHelp from '@/components/FieldHelp'
import { sanitizeFullName, sanitizePassword, validateEmail, validateFullName, validatePassword } from '@/lib/inputValidation'

const noSubscribe = () => () => undefined
type VehicleOption = { id: string; name: string }

const fieldStyle = { width: '100%', background: '#222', border: '0.5px solid #333', borderRadius: '8px', padding: '10px 12px', fontSize: '14px', color: '#e0e0e0', outline: 'none' }
const labelStyle = { fontSize: '11px', color: '#555', display: 'block', marginBottom: '5px', letterSpacing: '0.5px' }

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  // One account page: /login?mode=forgot opens Forgot password; anything else opens Sign up. Sign-in lives on Landing.
  const urlMode = useSyncExternalStore(noSubscribe, () => new URLSearchParams(window.location.search).get('mode') === 'forgot' ? 'forgot' : 'signup', () => 'signup') as 'signup' | 'forgot'
  const [modeChoice, setModeChoice] = useState<'signup' | 'forgot' | null>(null)
  const mode = modeChoice ?? urlMode
  const isSignUp = mode === 'signup'
  // Everyone can ride and drive; this only opens the Driver eligibility details.
  const [wantsToDrive, setWantsToDrive] = useState(false)
  const [hasAgreed, setHasAgreed] = useState(false)
  const [carMake, setCarMake] = useState('')
  const [carMakeId, setCarMakeId] = useState('')
  const [carModel, setCarModel] = useState('')
  const [carYear, setCarYear] = useState('')
  const [makes, setMakes] = useState<VehicleOption[]>([])
  const [models, setModels] = useState<VehicleOption[]>([])
  const [makesLoading, setMakesLoading] = useState(false)
  const [makesError, setMakesError] = useState('')
  const [makesLoaded, setMakesLoaded] = useState(false)
  const [modelsLoading, setModelsLoading] = useState(false)
  const [modelsError, setModelsError] = useState('')
  const [modelsLoaded, setModelsLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [signupErrors, setSignupErrors] = useState<Record<string, string>>({})

  const driverCapable = wantsToDrive
  const years = Array.from({ length: new Date().getFullYear() - 1900 + 1 }, (_, index) => String(new Date().getFullYear() - index))

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) void startSession(session.user.id)
    })
  }, [])

  async function loadMakes() {
    if (makes.length > 0) return
    setMakesLoading(true)
    setMakesError('')
    setMakesLoaded(false)
    try {
      const response = await fetch('/api/vehicles?type=makes')
      const data = await response.json() as { makes?: VehicleOption[]; error?: string }
      if (!response.ok || !data.makes) throw new Error(data.error || 'Vehicle makes are unavailable.')
      setMakes(data.makes)
      setMakesLoaded(true)
    } catch (vehicleLoadError) {
      setMakesError(vehicleLoadError instanceof Error ? vehicleLoadError.message : 'Vehicle makes are unavailable.')
    } finally {
      setMakesLoading(false)
    }
  }

  async function loadModels(year: string, makeId: string) {
    if (!year || !makeId) return
    setModelsLoading(true)
    setModelsError('')
    setModelsLoaded(false)
    try {
      const response = await fetch(`/api/vehicles?type=models&year=${encodeURIComponent(year)}&makeId=${encodeURIComponent(makeId)}`)
      const data = await response.json() as { models?: VehicleOption[]; error?: string }
      if (!response.ok || !data.models) throw new Error(data.error || 'Vehicle models are unavailable.')
      setModels(data.models)
      setModelsLoaded(true)
    } catch (vehicleLoadError) {
      setModelsError(vehicleLoadError instanceof Error ? vehicleLoadError.message : 'Vehicle models are unavailable.')
    } finally {
      setModelsLoading(false)
    }
  }

  function clearSignupError(fieldName: string) {
    setError(current => current === 'Please correct the highlighted fields before creating your account.' ? '' : current)
    setSignupErrors(current => {
      if (!current[fieldName]) return current
      const next = { ...current }
      delete next[fieldName]
      return next
    })
  }

  function getSignupValidationErrors() {
    const next: Record<string, string> = {}
    const emailError = validateEmail(email)
    const nameError = validateFullName(fullName)
    const passwordError = validatePassword(password)

    if (nameError) next.fullName = nameError
    if (emailError) next.email = emailError
    if (passwordError) next.password = passwordError
    if (!hasAgreed) next.hasAgreed = 'Agree to the Terms of Service and Privacy Policy.'

    return next
  }

  function getSignupFieldStyle(fieldName: string) {
    return signupErrors[fieldName]
      ? { ...fieldStyle, border: '1px solid #f87171' }
      : fieldStyle
  }

  // No session choice at sign-in: new accounts start as a Rider; returning users continue in
  // their last session and switch on Profile. Driver mode still requires eligibility.
  async function startSession(userId: string) {
    setLoading(true)
    try { await continueSignedIn(userId, path => router.replace(path)) }
    catch (sessionError) { setError(sessionError instanceof Error ? sessionError.message : 'Account setup is temporarily unavailable. Please try again.') }
    finally { setLoading(false) }
  }

  async function handleAuth() {
    setLoading(true)
    setError('')

    if (isSignUp) {
      const validationErrors = getSignupValidationErrors()
      if (Object.keys(validationErrors).length > 0) {
        setSignupErrors(validationErrors)
        setError('Please correct the highlighted fields before creating your account.')
        setLoading(false)
        return
      }

      const normalizedName = fullName.trim()
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: normalizedName,
            account_role: 'both',
            car_make: driverCapable ? carMake : '',
            car_model: driverCapable ? carModel : '',
            car_year: driverCapable ? carYear : '',
          },
        },
      })
      if (signUpError || !data.user) { setError(signUpError?.message || 'Account creation did not complete.'); setLoading(false); return }

      if (!data.session) {
        setError('Account created. Confirm your email, then sign in on the home page to continue.')
        setLoading(false)
        return
      }

      const { error: modeError } = await supabase.from('profiles').update({ last_session_mode: 'rider', session_mode_reassignment_seen: true }).eq('id', data.user.id)
      if (modeError) { setError('Your account was created, but your Rider session could not start. Sign in to continue.'); setLoading(false); return }
      setLoading(false)
      router.replace(wantsToDrive ? '/driver-eligibility' : '/feed')
      return
    }

    const emailError = validateEmail(email)
    if (emailError) { setError(emailError); setLoading(false); return }
    const { data, error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
    if (signInError || !data.user) { setError(signInError?.message || 'Sign in did not complete.'); setLoading(false); return }
    setLoading(false)
    await startSession(data.user.id)
  }
  return (
    <AccountPage title={isSignUp ? 'Sign up' : 'Forgot password'} back="/landing">
      <div className="auth-narrow">
        <div style={{ background: '#1a1a1a', borderRadius: '16px', padding: '28px', border: '0.5px solid #2a2a2a' }}>
          <SegmentedControl label={isSignUp ? 'Create your account' : 'Reset your password'} name="account-mode" value={mode} onChange={value => { setModeChoice(value); setHasAgreed(false); setError(''); setSignupErrors({}) }} options={[{ value: 'signup', label: 'Sign up' }, { value: 'forgot', label: 'Forgot password' }]} />
          {mode === 'forgot' ? <ForgotPassword /> : <>
          {(error || Object.keys(signupErrors).length > 0) && <div role="alert" style={{ background: '#2a1a1a', border: '0.5px solid #5a2a2a', borderRadius: '8px', padding: '10px 14px', marginBottom: '16px', fontSize: '13px', color: '#f87171' }}><p style={{ margin: 0 }}>{error || 'Please correct the highlighted fields.'}</p>{Object.keys(signupErrors).length > 0 && <ul style={{ margin: '8px 0 0', paddingLeft: '18px' }}>{Object.values(signupErrors).map(message => <li key={message}>{message}</li>)}</ul>}</div>}
          {isSignUp && <div style={{ marginBottom: '14px' }}><label style={labelStyle}>FULL NAME <span style={{ color: '#f87171' }}>*</span><FieldHelp fieldName="full name">Required. Use 1–32 characters and up to four name parts. Letters, numbers, spaces, hyphens, and apostrophes are accepted. Example: Jordan A. Lee</FieldHelp></label><input type="text" value={fullName} onChange={event => { setFullName(sanitizeFullName(event.target.value)); clearSignupError('fullName') }} placeholder="Your full name (required)" maxLength={32} autoComplete="name" aria-invalid={Boolean(signupErrors.fullName)} style={getSignupFieldStyle('fullName')} /></div>}
          <div style={{ marginBottom: '14px' }}><label style={labelStyle}>EMAIL <span style={{ color: '#f87171' }}>*</span><FieldHelp fieldName="email">Required. Enter a standard personal, school, work, or business email address. Spaces and incomplete addresses are rejected. Example: you@example.com</FieldHelp></label><input type="email" value={email} onChange={event => { setEmail(event.target.value); clearSignupError('email') }} placeholder="you@email.com" autoComplete="email" aria-invalid={Boolean(signupErrors.email)} style={getSignupFieldStyle('email')} /></div>
          <div style={{ marginBottom: '20px' }}><label style={labelStyle}>PASSWORD <span style={{ color: '#f87171' }}>*</span><FieldHelp fieldName="password">Required for signup. Use 8–32 characters with uppercase, lowercase, a number, and one of !.@,#$%&amp;*_-+. Spaces and other symbols are rejected. Example: Seatbelt7!</FieldHelp></label><input type="password" value={password} onChange={event => { setPassword(isSignUp ? sanitizePassword(event.target.value) : event.target.value); clearSignupError('password') }} placeholder={isSignUp ? '8–32 characters' : 'Your password'} maxLength={isSignUp ? 32 : undefined} autoComplete={isSignUp ? 'new-password' : 'current-password'} aria-invalid={Boolean(signupErrors.password)} style={isSignUp ? getSignupFieldStyle('password') : fieldStyle} /></div>
          {isSignUp && <><label className="drive-option"><input type="checkbox" checked={wantsToDrive} onChange={event => { const next = event.target.checked; setWantsToDrive(next); setCarMake(''); setCarMakeId(''); setCarModel(''); setCarYear(''); setModels([]); setMakesError(''); setModelsError(''); setMakesLoaded(false); setModelsLoaded(false); if (next) void loadMakes() }} />I also want to drive with Seatbelt</label>
          {wantsToDrive && <p className="drive-notice">Driving needs an approved eligibility review. You start as a Rider until it passes; if it doesn&apos;t, you keep every Rider feature. Add your vehicle now or later in Driver setup.</p>}
          {driverCapable && (
            <div style={{ background: '#222', borderRadius: '10px', padding: '14px', marginBottom: '14px', border: '0.5px solid #333' }}>
              <p style={{ fontSize: '11px', color: '#aaa', margin: '0 0 10px', letterSpacing: '0.5px' }}>VEHICLE <span style={{ color: '#777' }}>(optional now)</span></p>
              {makesError && <p role="alert" style={{ color: '#f87171', fontSize: '12px', margin: '0 0 10px' }}>{makesError} <button type="button" onClick={() => void loadMakes()} style={{ color: '#c8b86a', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>Retry makes</button></p>}
              {modelsError && <p role="alert" style={{ color: '#f87171', fontSize: '12px', margin: '0 0 10px' }}>{modelsError} <button type="button" onClick={() => void loadModels(carYear, carMakeId)} style={{ color: '#c8b86a', background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}>Retry models</button></p>}
              {makesLoaded && makes.length === 0 && !makesError && <p role="status" style={{ color: '#aaa', fontSize: '12px', margin: '0 0 10px' }}>No vehicle makes were found. Try again later.</p>}
              {modelsLoaded && models.length === 0 && !modelsError && <p role="status" style={{ color: '#aaa', fontSize: '12px', margin: '0 0 10px' }}>No model records were found for this year and make. Choose another year or make.</p>}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}>
                <div>
                  <label htmlFor="car-year" style={labelStyle}>YEAR</label>
                  <select id="car-year" value={carYear} onChange={event => { const year = event.target.value; setCarYear(year); clearSignupError('carYear'); setCarModel(''); setModels([]); setModelsError(''); setModelsLoaded(false); if (year && carMakeId) void loadModels(year, carMakeId) }} aria-invalid={Boolean(signupErrors.carYear)} style={getSignupFieldStyle('carYear')}>
                    <option value="">Year</option>
                    {years.map(year => <option key={year} value={year}>{year}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="car-make" style={labelStyle}>MAKE</label>
                  <select id="car-make" value={carMakeId} disabled={makesLoading || makes.length === 0} onChange={event => { const makeId = event.target.value; const selectedMake = makes.find(make => make.id === makeId); setCarMakeId(makeId); setCarMake(selectedMake?.name || ''); clearSignupError('carMake'); setCarModel(''); setModels([]); setModelsError(''); setModelsLoaded(false); if (carYear && makeId) void loadModels(carYear, makeId) }} aria-invalid={Boolean(signupErrors.carMake)} style={{ ...getSignupFieldStyle('carMake'), opacity: makesLoading || makes.length === 0 ? 0.7 : 1 }}>
                    <option value="">{makesLoading ? 'Loading…' : makesError ? 'Unavailable' : 'Make'}</option>
                    {makes.map(make => <option key={make.id} value={make.id}>{make.name}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="car-model" style={labelStyle}>MODEL<FieldHelp fieldName="vehicle model">Optional now; needed before Driver review. Choose the year and make first, then the model.</FieldHelp></label>
                  <select id="car-model" value={carModel} disabled={modelsLoading || !carYear || !carMakeId || Boolean(modelsError) || (modelsLoaded && models.length === 0)} onChange={event => { setCarModel(event.target.value); clearSignupError('carModel') }} aria-invalid={Boolean(signupErrors.carModel)} style={{ ...getSignupFieldStyle('carModel'), opacity: modelsLoading || !carYear || !carMakeId || Boolean(modelsError) || (modelsLoaded && models.length === 0) ? 0.7 : 1 }}>
                    <option value="">{modelsLoading ? 'Loading…' : modelsError ? 'Unavailable' : modelsLoaded && models.length === 0 ? 'None found' : 'Model'}</option>
                    {models.map(model => <option key={model.id} value={model.name}>{model.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}</>}
          {isSignUp && <div style={{ marginBottom: '20px' }}><label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer', fontSize: '12px', lineHeight: '1.5', color: '#aaa' }}><input type="checkbox" checked={hasAgreed} onChange={event => { setHasAgreed(event.target.checked); clearSignupError('hasAgreed') }} aria-invalid={Boolean(signupErrors.hasAgreed)} style={{ width: '16px', height: '16px', marginTop: '2px', accentColor: '#c8b86a', outline: signupErrors.hasAgreed ? '1px solid #f87171' : undefined }} /><span>I agree to the <a href="/terms-of-service" target="_blank" rel="noreferrer" style={{ color: '#c8b86a' }}>Terms of Service</a> and <a href="/privacy-policy" target="_blank" rel="noreferrer" style={{ color: '#c8b86a' }}>Privacy Policy</a>. <span style={{ color: '#f87171' }}>* Required</span></span></label></div>}
          <button onClick={handleAuth} disabled={loading} style={{ width: '100%', background: '#c8b86a', color: '#111', border: 'none', borderRadius: '10px', padding: '13px', fontSize: '14px', fontWeight: '700', letterSpacing: '1px', opacity: loading ? 0.7 : 1, cursor: 'pointer' }}>{loading ? 'PLEASE WAIT...' : isSignUp ? 'CREATE ACCOUNT' : 'SIGN IN'}</button>
          <p className="auth-links">Already have an account? <Link href="/landing">Sign in</Link></p>
          </>}
        </div>
      </div>
    </AccountPage>
  )
}
