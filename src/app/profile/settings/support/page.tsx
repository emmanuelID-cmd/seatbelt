'use client'

import AccountPage, { SettingsGroup, SettingsLink } from '@/components/AccountPage'
import { ResourceState, useResource } from '../_components'
import type { Ticket } from './_tickets'

// Support home ("How can we help?"): Tickets, New request and resources. Each request type
// has its own form; tickets live in one inbox instead of being repeated on this page.
export default function SupportPage() {
  const tickets = useResource<{ tickets: Ticket[] }>('/api/support')
  const open = tickets.data?.tickets.filter(ticket => ticket.status === 'open' || ticket.status === 'in_review').length ?? 0
  const replies = tickets.data?.tickets.filter(ticket => ticket.response).length ?? 0
  return <AccountPage title="Support">
    <p className="status-note">In an emergency, call 911 or local emergency services first. This inbox is not an emergency service.</p>
    <ResourceState loading={tickets.loading} error={tickets.error} retry={tickets.refresh}>
      <SettingsGroup title="How can we help?">
        <SettingsLink href="/profile/settings/support/tickets" title="Tickets" description="Inbox, Outbox and Status" value={tickets.data ? `${open} open${replies ? ` · ${replies} ${replies === 1 ? 'reply' : 'replies'}` : ''}` : undefined} />
        <SettingsLink href="/profile/settings/support/new" title="New request" description="Order issues, questions, suggestions, feedback, appeals and privacy" />
        <SettingsLink href="/help" title="Browse resources" description="Guides, official resources, Terms and Privacy" />
      </SettingsGroup>
    </ResourceState>
  </AccountPage>
}
