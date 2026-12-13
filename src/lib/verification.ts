import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'

export type Badges = { idVerified: boolean; driverVerified: boolean }
type DbError = { code?: string; message?: string } | null

/**
 * Server-only verification badges for a set of accounts, read with the service-role client.
 * ID verified: identity_verifications.status = 'verified' (the general identity proof).
 * Driver verified: seatbelt_driver_eligible, which already requires verified identity, a verified
 * unexpired Driver License and approved unexpired registration and insurance, so it runs only for ID-verified accounts.
 */
export async function verificationBadges(db: SupabaseClient, userIds: (string | null | undefined)[], check: (error: DbError) => void): Promise<Map<string, Badges>> {
  const ids = [...new Set(userIds.filter((id): id is string => Boolean(id)))]
  const badges = new Map<string, Badges>(ids.map(id => [id, { idVerified: false, driverVerified: false }]))
  if (!ids.length) return badges
  const identity = await db.from('identity_verifications').select('user_id').in('user_id', ids).eq('status', 'verified')
  check(identity.error)
  await Promise.all((identity.data || []).map(async row => {
    const id = row.user_id as string
    const eligible = await db.rpc('seatbelt_driver_eligible', { p_user: id })
    check(eligible.error)
    badges.set(id, { idVerified: true, driverVerified: eligible.data === true })
  }))
  return badges
}
