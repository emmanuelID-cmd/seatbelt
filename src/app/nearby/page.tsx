'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import AccountPage, { Feedback, SettingsGroup, SettingsInfo, SettingsToggle } from '@/components/AccountPage'
import { apiRequest } from '@/lib/apiClient'
import type { LocationStatus, NearbyDriver, NearbyResult, SharingSession } from '@/lib/location'

const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || ''
const mapboxConfigured = mapboxToken.startsWith('pk.')

const MAP_ZOOM = 12, MAP_W = 640, MAP_H = 400
/** Web Mercator pixel offset of a point from the map centre at MAP_ZOOM. */
function offset(center: { latitude: number; longitude: number }, point: { latitude: number; longitude: number }) {
  const scale = 256 * 2 ** MAP_ZOOM
  const y = (lat: number) => { const r = lat * Math.PI / 180; return (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * scale }
  return { x: (point.longitude - center.longitude) / 360 * scale, y: y(point.latitude) - y(center.latitude) }
}
const metersPerPixel = (latitude: number) => 156543.03392 * Math.cos(latitude * Math.PI / 180) / 2 ** MAP_ZOOM

function AreaMap({ center, drivers, radiusFeet, show, onShow, onHide }: { center: { latitude: number; longitude: number }; drivers: NearbyDriver[]; radiusFeet: number | null; show: boolean; onShow: () => void; onHide: () => void }) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [attempt, setAttempt] = useState(0)
  const source = `https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/${center.longitude.toFixed(5)},${center.latitude.toFixed(5)},${MAP_ZOOM}/${MAP_W}x${MAP_H}?access_token=${encodeURIComponent(mapboxToken)}`
  useEffect(() => {
    if (!show || state !== 'loading') return
    const timeout = window.setTimeout(() => setState('error'), 15000)
    return () => window.clearTimeout(timeout)
  }, [show, state, attempt, source])
  if (!mapboxConfigured) return <p className="status-note">The map is unavailable because Mapbox is not configured with a public map token. The nearby list works without a map.</p>
  if (Math.abs(center.latitude) > 85.0511) return <p className="status-note">The map cannot display this polar area. Use the nearby list.</p>
  if (!show) return <div className="nearby-map-optin"><p className="muted">Showing the map sends the map area and your network address to Mapbox. Driver positions are not sent; their markers are drawn on your device.</p><button type="button" className="secondary-button" onClick={() => { setState('loading'); onShow() }}>Show map</button></div>
  const circle = radiusFeet ? radiusFeet * 0.3048 / metersPerPixel(center.latitude) : 0
  return <figure className="nearby-map" aria-label="Map of nearby Drivers">
    {/* A direct image preserves Mapbox attribution and avoids server caching of a location-derived image. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img key={`${source}:${attempt}`} src={source} alt="Street map around your search position" width={MAP_W} height={MAP_H} referrerPolicy="strict-origin" onLoad={() => setState('ready')} onError={() => setState('error')} />
    {state === 'ready' && <>
      {circle > 0 && <span className="nearby-radius" style={{ width: `${circle * 2 / MAP_W * 100}%`, aspectRatio: '1' }} aria-hidden="true" />}
      <span className="nearby-you" aria-hidden="true" />
      {drivers.map(driver => { const d = offset(center, driver); return <span key={driver.driverId} className="nearby-driver" style={{ left: `${50 + d.x / MAP_W * 100}%`, top: `${50 + d.y / MAP_H * 100}%` }} aria-hidden="true" /> })}
    </>}
    {state === 'loading' && <p role="status" className="nearby-map-state">Loading map…</p>}
    {state === 'error' && <p role="alert" className="nearby-map-state">The map is temporarily unavailable. <button type="button" className="linklike" onClick={() => { setAttempt(value => value + 1); setState('loading') }}>Retry</button></p>}
    <figcaption><button type="button" className="linklike" onClick={onHide}>Hide map</button></figcaption>
  </figure>
}

function positionError(error: GeolocationPositionError) {
  if (error.code === 1) return 'Location permission was denied. Allow location in your browser settings, then try again.'
  if (error.code === 3) return 'Your device location timed out. Move to a place with a stronger signal and try again.'
  return 'Your device location is unavailable. Check location services and try again.'
}

function deviceLocation() {
  return new Promise<GeolocationPosition>((resolve, reject) => {
    if (!window.isSecureContext || !navigator.geolocation) {
      reject(new Error('Location requires a supported browser and a secure connection.'))
      return
    }
    navigator.geolocation.getCurrentPosition(resolve, error => reject(new Error(positionError(error))), {
      enableHighAccuracy: true, timeout: 15000, maximumAge: 15000,
    })
  })
}

function exactPosition(position: GeolocationPosition) {
  return { latitude: position.coords.latitude, longitude: position.coords.longitude }
}
/** A uniformly random point within radiusFeet of the device position, chosen on the device. */
function riderPosition(position: GeolocationPosition, radiusFeet: number | null) {
  const exact = exactPosition(position)
  if (!radiusFeet) return exact
  const meters = radiusFeet * 0.3048 * Math.sqrt(Math.random()), angle = Math.random() * 2 * Math.PI
  const latitude = exact.latitude + meters * Math.cos(angle) / 111320
  const longitude = exact.longitude + meters * Math.sin(angle) / (111320 * Math.cos(exact.latitude * Math.PI / 180))
  return { latitude, longitude }
}
const RADIUS_STEPS = [25, 50, 75, 100, 125, 150, 175, 200]
const milesText = (driver: NearbyDriver) => { const miles = driver.miles ?? driver.approximateMiles ?? 0; return miles < 0.1 ? 'Under 0.1 mi' : `${miles.toFixed(miles < 10 ? 2 : 1)} mi` }

function message(error: unknown) {
  return error instanceof Error ? error.message : 'Location is temporarily unavailable. Please try again.'
}

async function locationRequest<T>(path: string, options: RequestInit = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)
  try {
    return await apiRequest<T>(path, { ...options, signal: controller.signal })
  } catch (error) {
    if (controller.signal.aborted) throw new Error('The location service timed out. Check your connection and try again.')
    throw error
  } finally { clearTimeout(timeout) }
}

function stopOnServer(session?: string | null) {
  return locationRequest<{ stopped: boolean }>('/api/location', {
    method: 'POST', body: JSON.stringify({ action: 'stop', ...(session ? { sharingId: session } : {}) }), keepalive: true,
  })
}

export default function NearbyPage() {
  const [status, setStatus] = useState<LocationStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)
  const [starting, setStarting] = useState(false)
  const [stopping, setStopping] = useState(false)
  const [searching, setSearching] = useState(false)
  const [result, setResult] = useState<NearbyResult | null>(null)
  const [searchArea, setSearchArea] = useState<{ latitude: number; longitude: number } | null>(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('Location sharing is off on this page.')
  const [clock, setClock] = useState(0)
  const [approximate, setApproximate] = useState(true)
  const [radiusFeet, setRadiusFeet] = useState(100)
  const [showMap, setShowMap] = useState(false)
  const watch = useRef<number | null>(null)
  const refresh = useRef<ReturnType<typeof setInterval> | null>(null)
  const session = useRef<string | null>(null)
  const pendingStop = useRef<string | null>(null)
  const generation = useRef(0)
  const searchGeneration = useRef(0)
  const mounted = useRef(false)

  const clearCapture = useCallback(() => {
    generation.current += 1
    if (watch.current !== null) navigator.geolocation.clearWatch(watch.current)
    if (refresh.current !== null) clearInterval(refresh.current)
    watch.current = null
    refresh.current = null
    const previous = session.current
    session.current = null
    return previous
  }, [])

  useEffect(() => {
    mounted.current = true
    let current = true
    const initialGeneration = generation.current
    void locationRequest<LocationStatus>('/api/location').then(data => {
      if (!current || generation.current !== initialGeneration) return
      setStatus(data)
      if (data.sharing) setNotice('Another sharing session is active. You can stop it here.')
    }).catch(error => {
      if (current && generation.current === initialGeneration) setError(message(error))
    }).finally(() => { if (current) setLoading(false) })

    const timer = setInterval(() => setClock(Date.now()), 1000)
    function cleanupSharing() {
      const previous = clearCapture() || pendingStop.current
      if (previous) {
        pendingStop.current = previous
        void stopOnServer(previous).catch(() => { /* Presence expires within two minutes. */ })
      }
    }
    // Leaving the page must not silently restart sharing on return.
    function onPageHide() {
      cleanupSharing()
      searchGeneration.current += 1
      setSharing(false)
      setStarting(false)
      setSearching(false)
      setResult(null)
      setSearchArea(null)
      setNotice('Device tracking stopped. If removal cannot be confirmed, the last position expires within two minutes.')
    }
    window.addEventListener('pagehide', onPageHide)
    return () => {
      current = false
      mounted.current = false
      searchGeneration.current += 1
      clearInterval(timer)
      window.removeEventListener('pagehide', onPageHide)
      cleanupSharing()
    }
  }, [clearCapture])

  async function stopSharing() {
    const previous = clearCapture() || pendingStop.current
    setSharing(false)
    setStarting(false)
    setStopping(true)
    setError('')
    setNotice('Device tracking stopped. Confirming removal from nearby discovery…')
    try {
      // An explicit Stop also stops other tabs/devices for this account.
      await stopOnServer()
      pendingStop.current = null
      if (!mounted.current) return
      setStatus(value => value ? { ...value, sharing: false, locationSharing: false } : value)
      setNotice('Location sharing is off. Your position has been removed from nearby discovery.')
    } catch (error) {
      pendingStop.current = previous
      if (mounted.current) {
        setError(message(error) + ' Retry Stop sharing to confirm removal.')
        setNotice('Device tracking is off. The server could not confirm removal; the last position expires within two minutes.')
      }
    } finally { if (mounted.current) setStopping(false) }
  }

  async function startSharing() {
    if (starting || stopping || sharing) return
    setError('')
    if (!window.isSecureContext || !navigator.geolocation) {
      setError('Location requires a supported browser and a secure connection.')
      return
    }
    const activeGeneration = ++generation.current
    setStarting(true)
    setNotice('Checking Driver eligibility…')
    try {
      const started = await locationRequest<SharingSession>('/api/location', { method: 'POST', body: JSON.stringify({ action: 'start' }) })
      if (!mounted.current || activeGeneration !== generation.current) {
        void stopOnServer(started.sharingId).catch(() => { /* No coordinates were published. */ })
        return
      }
      session.current = started.sharingId
      pendingStop.current = null
      setNotice('Waiting for your browser location permission and a device position…')
      let updating = false
      let lastSent = 0
      const isCurrent = () => mounted.current && activeGeneration === generation.current

      async function failSharing(reason: string) {
        if (!isCurrent()) return
        const previous = clearCapture()
        const stoppedGeneration = generation.current
        pendingStop.current = previous
        setSharing(false)
        setStarting(false)
        setError(reason)
        setNotice('Device tracking stopped. Removing your nearby position…')
        try {
          await stopOnServer(previous)
          if (mounted.current && generation.current === stoppedGeneration) {
            pendingStop.current = null
            setStatus(value => value ? { ...value, sharing: false, locationSharing: false } : value)
            setNotice('Location sharing is off.')
          }
        } catch {
          if (mounted.current && generation.current === stoppedGeneration) {
            setNotice('Device tracking is off. Retry Stop sharing to confirm removal; the last position expires within two minutes.')
          }
        }
      }

      async function publish(position: GeolocationPosition) {
        if (!isCurrent() || updating || Date.now() - lastSent < 15000) return
        if (Date.now() - position.timestamp > 60000) {
          await failSharing('The device location is too old. Start sharing again to request a fresh position.')
          return
        }
        updating = true
        try {
          await locationRequest<{ expiresAt: string }>('/api/location', {
            method: 'POST', body: JSON.stringify({ action: 'update', sharingId: started.sharingId, ...exactPosition(position) }),
          })
          if (!isCurrent()) return
          lastSent = Date.now()
          setStarting(false)
          setSharing(true)
          setStatus({ canShare: true, sharing: true, locationSharing: true, reason: null })
          setNotice('Sharing your precise Driver position with signed-in members while this page is open. Updates expire within two minutes if sharing is interrupted.')
        } catch (error) { await failSharing(message(error)) }
        finally { updating = false }
      }

      watch.current = navigator.geolocation.watchPosition(
        position => { void publish(position) },
        error => { void failSharing(positionError(error)) },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 15000 },
      )
      // Stationary devices need fresh fixes too; never renew presence with an old fix.
      refresh.current = setInterval(() => {
        if (!isCurrent()) return
        void deviceLocation().then(publish).catch(error => failSharing(message(error)))
      }, 30000)
    } catch (error) {
      if (mounted.current && activeGeneration === generation.current) {
        const previous = clearCapture()
        pendingStop.current = previous
        if (previous) void stopOnServer(previous).catch(() => { /* Retry remains available. */ })
        setStarting(false)
        setError(message(error))
        setNotice('Location sharing did not start. Use Stop sharing to confirm it is off.')
      }
    }
  }

  async function findNearby() {
    if (searching) return
    const activeSearch = ++searchGeneration.current
    setSearching(true)
    setError('')
    setResult(null)
    setSearchArea(null)
    try {
      const position = await deviceLocation()
      if (!mounted.current || activeSearch !== searchGeneration.current) return
      const area = riderPosition(position, approximate ? radiusFeet : null)
      const nearby = await locationRequest<NearbyResult>('/api/location/nearby', { method: 'POST', body: JSON.stringify(area) })
      if (!mounted.current || activeSearch !== searchGeneration.current) return
      setClock(Date.now())
      setResult(nearby)
      setSearchArea(area)
    } catch (error) {
      if (mounted.current && activeSearch === searchGeneration.current) setError(message(error))
    } finally {
      if (mounted.current && activeSearch === searchGeneration.current) setSearching(false)
    }
  }

  const drivers = result?.drivers.filter(driver => Date.parse(driver.expiresAt) > clock) ?? []

  const canShare = Boolean(status?.canShare || status?.sharing || sharing)
  return <AccountPage title="Nearby" showBack={false}>
    <Feedback error={error} />
    <section aria-labelledby="nearby-drivers-heading">
      <h2 id="nearby-drivers-heading" className="sr-only">Find nearby Drivers</h2>
      {searchArea ? <AreaMap center={searchArea} drivers={drivers} radiusFeet={approximate ? radiusFeet : null} show={showMap} onShow={() => setShowMap(true)} onHide={() => setShowMap(false)} />
        : !mapboxConfigured && <p className="status-note">The map is unavailable because Mapbox is not configured. The nearby list works without a map.</p>}
      <div className="proximity-control">
        <label className="proximity-switch" htmlFor="approximate"><input id="approximate" type="checkbox" role="switch" className="settings-switch" checked={approximate} onChange={event => setApproximate(event.target.checked)} />Approximate</label>
        <div className={`proximity-slider${approximate ? '' : ' off'}`}>
          <label htmlFor="radius" className="proximity-value">{approximate ? `${radiusFeet} ft / ${(radiusFeet * 0.3048).toFixed(1)} m` : 'Off · precise location'}</label>
          <input id="radius" type="range" min={25} max={200} step={25} list="radius-steps" value={radiusFeet} disabled={!approximate} aria-valuetext={`${radiusFeet} feet, ${(radiusFeet * 0.3048).toFixed(1)} meters`} onChange={event => setRadiusFeet(Number(event.target.value))} />
          <datalist id="radius-steps">{RADIUS_STEPS.map(step => <option key={step} value={step} />)}</datalist>
          <div className="proximity-ticks" aria-hidden="true">{RADIUS_STEPS.map(step => <span key={step} className={approximate && step === radiusFeet ? 'on' : ''}>{step}</span>)}</div>
        </div>
      </div>
      <button type="button" className="primary-button nearby-find" onClick={() => void findNearby()} disabled={searching}>
        {searching ? 'Finding nearby Drivers…' : 'Find nearby Drivers'}
      </button>
      <p className="settings-hint" style={{ marginTop: 4 }}>Refreshes the map and list. Your search position is used for this search only; it is not shown to Drivers or saved.</p>
      <div aria-live="polite" aria-busy={searching}>
        {!result && !searching && <p className="muted">Choose Find nearby Drivers to use your device location.</p>}
        {result && drivers.length === 0 && <p className="status-note">No Drivers are sharing nearby right now. Try again in a moment.</p>}
        {drivers.length > 0 && <SettingsGroup title={`Nearby Drivers · within ${result?.radiusMiles ?? 10} mi`}>
          {drivers.map(driver => <SettingsInfo key={driver.driverId} title="Nearby Driver" value={milesText(driver)} />)}
        </SettingsGroup>}
      </div>
    </section>
    {loading && <p role="status" className="muted">Checking sharing availability…</p>}
    {canShare && <section aria-labelledby="sharing-heading">
      <SettingsGroup title="Driver location sharing">
        <SettingsToggle id="driver-sharing" title="Share my location" description={starting ? 'Starting…' : stopping ? 'Stopping…' : 'Your exact position is shown to signed-in members while this page is open'} checked={sharing} disabled={starting || stopping} onChange={value => void (value ? startSharing() : stopSharing())} />
      </SettingsGroup>
      {status?.reason && <p className="status-note">{status.reason}</p>}
      <p className="settings-hint" role="status" style={{ marginTop: -12 }}>{notice}</p>
    </section>}
  </AccountPage>
}
