'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

// Phase 7B guard: every Admin page needs an administrator session that passed the
// authenticator check. Admin security stays reachable before that check so a new
// Admin account can enroll its authenticators. The server still enforces AAL2 on every admin API.
export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname(), router = useRouter()
  const open = pathname === '/admin/sign-in'
  const [allowed, setAllowed] = useState(false)
  useEffect(() => {
    if (open) return
    let active = true
    void (async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.replace('/admin/sign-in'); return }
      const response = await fetch('/api/admin/security', { headers: { Authorization: `Bearer ${session.access_token}` } })
      if (!active) return
      if (!response.ok) { router.replace('/admin/sign-in'); return }
      const status = await response.json() as { requiresStepUp: boolean }
      if (status.requiresStepUp && pathname !== '/admin/security') { router.replace('/admin/sign-in'); return }
      if (active) setAllowed(true)
    })().catch(() => { if (active) router.replace('/admin/sign-in') })
    return () => { active = false }
  }, [open, pathname, router])
  if (open || allowed) return children
  return <p className="status-note" role="status"><span className="loading-indicator" />Checking administrator access…</p>
}
