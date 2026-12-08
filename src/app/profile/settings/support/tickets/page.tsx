'use client'

import { useState } from 'react'
import Link from 'next/link'
import AccountPage, { SegmentedControl, SettingsGroup, SettingsInfo, SettingsLink } from '@/components/AccountPage'
import { ResourceState, useResource } from '../../_components'
import { nextAction, notices, orderOf, statusLabel, ticketNumber, when, type Ticket } from '../_tickets'

type Tab = 'inbox' | 'outbox' | 'status'

// Tickets: Inbox (replies and notices), Outbox (your submissions) and Status (one row per ticket),
// with the same search and filters above every tab.
export default function TicketsPage() {
  const resource = useResource<{ tickets: Ticket[] }>('/api/support')
  const [tab, setTab] = useState<Tab>('status')
  const [query, setQuery] = useState(''), [date, setDate] = useState(''), [ticketNo, setTicketNo] = useState(''), [orderNo, setOrderNo] = useState('')
  const q = query.trim().toLowerCase()
  const tickets = (resource.data?.tickets || []).filter(ticket => {
    const number = ticketNumber(ticket.id).toLowerCase(), order = (orderOf(ticket) || '').toLowerCase()
    if (q && !`${number} ${order} ${ticket.subject}`.toLowerCase().includes(q)) return false
    if (date && ticket.created_at.slice(0, 10) !== date) return false
    if (ticketNo.trim() && !number.includes(ticketNo.trim().toLowerCase())) return false
    if (orderNo.trim() && !order.includes(orderNo.trim().toLowerCase())) return false
    return true
  })
  const inbox = tickets.flatMap(ticket => [...notices(ticket).map(notice => ({ ticket, at: notice.at, title: 'Seatbelt Support', text: notice.text })), ...(ticket.response ? [{ ticket, at: ticket.updated_at, title: 'Reply from Seatbelt Support', text: ticket.response }] : [])]).sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
  const href = (ticket: Ticket) => `/profile/settings/support/tickets/${ticket.id}`
  return <AccountPage title="Tickets" back="/profile/settings/support">
    <SegmentedControl label="View" name="ticket-tab" value={tab} onChange={setTab} options={[{ value: 'inbox', label: 'Inbox' }, { value: 'outbox', label: 'Outbox' }, { value: 'status', label: 'Status' }]} />
    <div className="ticket-filters">
      <label className="form-field ticket-search" htmlFor="ticket-search">Search tickets<input id="ticket-search" type="search" placeholder="Ticket #, Order # or subject" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <label className="form-field" htmlFor="ticket-date">Created on<input id="ticket-date" type="date" value={date} onChange={event => setDate(event.target.value)} /></label>
      <label className="form-field" htmlFor="ticket-number">Ticket #<input id="ticket-number" placeholder="TK-1A2B3C" value={ticketNo} onChange={event => setTicketNo(event.target.value)} /></label>
      <label className="form-field" htmlFor="ticket-order">Order #<input id="ticket-order" placeholder="SB-1042" value={orderNo} onChange={event => setOrderNo(event.target.value)} /></label>
    </div>
    <ResourceState loading={resource.loading} error={resource.error} retry={resource.refresh}>
      {tickets.length === 0 ? <SettingsGroup><SettingsInfo title={resource.data?.tickets.length ? 'No tickets match' : 'No tickets yet'} description={resource.data?.tickets.length ? 'Clear the search or filters.' : 'Start a request to open a ticket.'} /></SettingsGroup> : <>
        {tab === 'inbox' && <SettingsGroup>{inbox.map((item, index) => <Link key={`${item.ticket.id}:${index}`} href={href(item.ticket)} className="settings-link ticket-row"><span className="settings-row-text"><strong>{item.title} · #{ticketNumber(item.ticket.id)}</strong><small className="thread-preview">{item.text}</small></span><span className="settings-row-end"><span className="settings-value">{when(item.at)}</span><span className="settings-mark" aria-hidden="true">›</span></span></Link>)}</SettingsGroup>}
        {tab === 'outbox' && <SettingsGroup>{tickets.map(ticket => <SettingsLink key={ticket.id} href={href(ticket)} title={ticket.subject} description={`#${ticketNumber(ticket.id)}${orderOf(ticket) ? ` · Order ${orderOf(ticket)}` : ''} · Sent ${when(ticket.created_at)}`} />)}</SettingsGroup>}
        {tab === 'status' && <SettingsGroup>{tickets.map(ticket => <SettingsLink key={ticket.id} href={href(ticket)} title={`#${ticketNumber(ticket.id)} · ${ticket.subject}`} description={`${nextAction[ticket.status] || ''} · Updated ${when(ticket.updated_at)}`} value={statusLabel[ticket.status] || ticket.status} />)}</SettingsGroup>}
      </>}
    </ResourceState>
    <SettingsGroup><SettingsLink href="/profile/settings/support/new" title="New request" /></SettingsGroup>
  </AccountPage>
}
