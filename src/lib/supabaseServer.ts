import { createClient, type User } from '@supabase/supabase-js'
import type { NextRequest } from 'next/server'

type AdminAuthorization = {
  user: User
  assuranceLevel: string | null
}

function getPublicConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !anonKey) throw new Error('Supabase public configuration is missing.')
  return { url, anonKey }
}

function getAccessToken(request: NextRequest) {
  const authorization = request.headers.get('authorization')
  return authorization?.startsWith('Bearer ') ? authorization.slice(7) : ''
}

function createAuthenticatedClient() {
  const { url, anonKey } = getPublicConfig()
  return createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } })
}

export function createServiceRoleClient() {
  const { url } = getPublicConfig()
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceRoleKey) throw new Error('Supabase service-role configuration is missing.')
  return createClient(url, serviceRoleKey, { auth: { persistSession: false, autoRefreshToken: false } })
}

export async function getAuthenticatedUser(request: NextRequest) {
  const token = getAccessToken(request)
  if (!token) return null

  const { data, error } = await createAuthenticatedClient().auth.getUser(token)
  return error ? null : data.user
}

export async function getAuthenticatedAdmin(request: NextRequest): Promise<AdminAuthorization | null> {
  const token = getAccessToken(request)
  if (!token) return null

  const client = createAuthenticatedClient()
  const { data: userData, error: userError } = await client.auth.getUser(token)
  if (userError || !userData.user) return null

  const { data: assuranceData, error: assuranceError } = await client.auth.mfa.getAuthenticatorAssuranceLevel(token)
  if (assuranceError) throw assuranceError

  const serviceClient = createServiceRoleClient()
  const { data: adminRole, error: roleError } = await serviceClient
    .from('admin_roles')
    .select('role')
    .eq('user_id', userData.user.id)
    .maybeSingle()
  if (roleError) throw roleError
  if (adminRole?.role !== 'admin') return null

  return { user: userData.user, assuranceLevel: assuranceData.currentLevel }
}

export type AccountLinkType = 'admin' | 'staff'
/** The stamp a regular account shows: executive (founders, Diamond crown) outranks admin and staff. */
export type AccountStamp = 'executive' | AccountLinkType
/**
 * Phase 7A account links, read with the service role.
 * `linkedAs`: this login is an Admin/Staff account, so it never uses the regular app.
 * `stamp`: this regular account is linked to an Admin/Staff account, so it shows that stamp.
 * A founding administrator not yet moved to a linked account keeps the ADMIN stamp.
 */
export async function getAccountLinks(userId: string): Promise<{ linkedAs: AccountLinkType | null; stamp: AccountStamp | null }> {
  const db = createServiceRoleClient()
  const [asLinked, asPrimary, legacyAdmin, executive] = await Promise.all([
    db.from('account_links').select('link_type').eq('linked_user_id', userId).maybeSingle(),
    db.from('account_links').select('link_type').eq('primary_user_id', userId),
    db.from('admin_roles').select('role').eq('user_id', userId).maybeSingle(),
    db.from('executive_roles').select('user_id').eq('user_id', userId).maybeSingle(),
  ])
  if (asLinked.error) throw asLinked.error
  if (asPrimary.error) throw asPrimary.error
  if (legacyAdmin.error) throw legacyAdmin.error
  if (executive.error) throw executive.error
  const linkedAs = (asLinked.data?.link_type as AccountLinkType | undefined) || null
  const types = (asPrimary.data || []).map(row => row.link_type as AccountLinkType)
  const stamp: AccountStamp | null = !linkedAs && executive.data ? 'executive' : types.includes('admin') ? 'admin' : types.includes('staff') ? 'staff' : !linkedAs && legacyAdmin.data?.role === 'admin' ? 'admin' : null
  return { linkedAs, stamp }
}

export async function requireAal2Admin(request: NextRequest) {
  const admin = await getAuthenticatedAdmin(request)
  return admin?.assuranceLevel === 'aal2' ? admin : null
}