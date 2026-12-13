import { NextResponse, type NextRequest } from 'next/server'
import { getAccountLinks, getAuthenticatedUser } from '@/lib/supabaseServer'

const noStore = { 'Cache-Control': 'private, no-store' }

/** The signed-in account's role stamp and whether this login is a linked Admin/Staff account. Server data only. */
export async function GET(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request)
    if (!user || user.is_anonymous) return NextResponse.json({ error: 'Please sign in again to continue.' }, { status: 401, headers: noStore })
    const links = await getAccountLinks(user.id)
    return NextResponse.json(links, { headers: noStore })
  } catch (error) {
    console.error('Account role lookup failed', { message: error instanceof Error ? error.message : 'Unknown server error' })
    return NextResponse.json({ error: 'Account role is temporarily unavailable. Please try again.' }, { status: 503, headers: noStore })
  }
}
