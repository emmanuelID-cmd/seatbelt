'use client'

import { useEffect, useState } from 'react'
import { Feedback, SettingsGroup, SettingsLink } from '@/components/AccountPage'
import { supabase } from '@/lib/supabase'
import { SignOutButton } from './_components'

const groups: { title: string; className?: string; links: { href: string; title: string; description?: string; badge?: string }[] }[] = [
  { title: 'Account', links: [
    { href: '/profile/settings/account', title: 'Account', description: 'Personal details, identification and account status' },
    { href: '/profile/settings/security', title: 'Security', description: 'Password and sign-in options' },
    { href: '/profile/settings/notifications', title: 'Notifications', description: 'Alerts, email, text, push and newsletter' },
    { href: '/profile/settings/accessibility', title: 'Accessibility', description: 'Voice control, dictation and audio messages' },
  ] },
  { title: 'Payments', links: [
    { href: '/profile/settings/payment', title: 'Payment', description: 'Payment methods and Driver payouts' },
    { href: '/profile/settings/subscription', title: 'Subscription & billing', description: 'Your plan and billing status' },
  ] },
  { title: 'Rides', links: [
    { href: '/profile/settings/ride-history', title: 'Ride history', description: 'Rides and travel records' },
    { href: '/profile/settings/reviews', title: 'My reviews', description: 'Feedback you received' },
  ] },
  { title: 'Privacy', links: [
    { href: '/profile/settings/privacy', title: 'Privacy & data', description: 'Location sharing, export and deletion requests' },
    { href: '/profile/settings/data-usage', title: 'Data usage', description: 'How Seatbelt processes your data' },
  ] },
  { title: 'Help', links: [
    { href: '/profile/settings/support', title: 'Support', description: 'Questions, payment issues and appeals' },
    { href: '/profile/settings/guidance', title: 'Guidance', description: 'FAQs, dos and don’ts, general information' },
    { href: '/contact', title: 'Contact', description: 'support@useseatbelt.com · emergencies: call 911' },
  ] },
]

export default function SettingsMenu() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminError, setAdminError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    void supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session) return
      const result = await fetch('/api/admin/security', { headers: { Authorization: `Bearer ${session.access_token}` }, signal: controller.signal })
      if (!controller.signal.aborted) {
        setIsAdmin(result.ok)
        if (!result.ok && result.status !== 403 && result.status !== 401) setAdminError('Administrator access could not be checked. Reload to try again.')
      }
    }).catch(() => { if (!controller.signal.aborted) setAdminError('Administrator access could not be checked. Reload to try again.') })
    return () => controller.abort()
  }, [])
  return <nav className="settings-menu" aria-label="Settings">
    {groups.map(group => <SettingsGroup key={group.title} title={group.title}>{group.links.map(link => <SettingsLink key={link.href} {...link} />)}</SettingsGroup>)}
    {/* App only: the website footer carries these links. Contact is under Help. */}
    <SettingsGroup title="Seatbelt" className="app-only">
      <SettingsLink href="/help" title="Help and legal" description="Guides, official resources, Terms and Privacy" />
      <SettingsLink href="/about" title="About Seatbelt" />
      <SettingsLink href="/careers" title="Careers" />
      <SettingsLink href="/partners" title="Partners" />
      <SettingsLink href="/affiliates" title="Affiliates" />
    </SettingsGroup>
    <Feedback error={adminError} />
    {isAdmin && <SettingsGroup title="Administrator">
      <SettingsLink href="/admin/security" title="Administrator security" />
      <SettingsLink href="/admin/driver-eligibility" title="Driver eligibility review" />
      <SettingsLink href="/admin" title="Admin" description="Analytics and administrator tools" />
      <SettingsLink href="/admin/support" title="Support requests" />
    </SettingsGroup>}
    <SignOutButton />
  </nav>
}
