'use client'

import { useState } from 'react'
import type { AccountData, NotificationPreferences } from '@/lib/accountTypes'
import { apiRequest } from '@/lib/apiClient'
import { requestError } from '../_components'

// The account API accepts only these keys; the stored row also carries columns such as user_id.
const keys: (keyof NotificationPreferences)[] = ['rider_messages_in_app', 'rider_messages_email', 'rider_messages_sms', 'driver_messages_in_app', 'driver_messages_email', 'driver_messages_sms', 'browser_alerts', 'newsletter', 'updates', 'promotions', 'payment_reminders']
const pick = (source: NotificationPreferences) => Object.fromEntries(keys.map(key => [key, Boolean(source[key])])) as NotificationPreferences

// Each switch saves immediately (no Save button). Text alerts stay off until a provider is approved.
export function usePreferences(data: AccountData) {
  const [preferences, setPreferences] = useState<NotificationPreferences>(() => ({ ...pick(data.notifications), rider_messages_sms: false, driver_messages_sms: false }))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(''), [saved, setSaved] = useState('')
  async function set(changes: Partial<NotificationPreferences>) {
    if (busy) return
    const previous = preferences
    const next = { ...preferences, ...changes }
    setPreferences(next); setBusy(true); setError(''); setSaved('')
    try {
      await apiRequest('/api/account', { method: 'PATCH', body: JSON.stringify({ notifications: pick(next) }) })
      setSaved('Saved. Delivery depends on the available channels.')
    } catch (cause) { setPreferences(previous); setError(requestError(cause)) } finally { setBusy(false) }
  }
  return { preferences, set, busy, error, saved }
}
