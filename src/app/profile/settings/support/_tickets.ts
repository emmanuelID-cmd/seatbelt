export type Ticket = { id: string; category: string; subject: string; message: string; status: string; response: string | null; created_at: string; updated_at: string }

/** Short, readable ticket number shown to members and used in search. */
export const ticketNumber = (id: string) => `TK-${id.replace(/-/g, '').slice(0, 6).toUpperCase()}`
/** The Order # recorded in the ticket message, when the ticket is about a ride. */
export function orderOf(ticket: Ticket) {
  const match = /^Order: (.+)$/m.exec(ticket.message) || /Ride reference: ([0-9a-f-]{8})/i.exec(ticket.message)
  return match ? match[1].trim() : null
}
export const statusLabel: Record<string, string> = { open: 'Submitted', in_review: 'In progress', resolved: 'Decision recorded', closed: 'Closed' }
export const nextAction: Record<string, string> = { open: 'Waiting for review', in_review: 'We’re reviewing it', resolved: 'Open to see the outcome', closed: 'No action needed' }
/** Plain-language Inbox notices derived from the ticket's state (approved wording). */
export function notices(ticket: Ticket) {
  const n = ticketNumber(ticket.id)
  const items = [{ at: ticket.created_at, text: `We received ticket #${n}. We’ll let you know when review begins.` }]
  if (ticket.status === 'in_review') items.push({ at: ticket.updated_at, text: `We’re now reviewing ticket #${n}. We’ll update you when the status changes or if we need anything from you.` })
  if (ticket.status === 'resolved') items.push({ at: ticket.updated_at, text: `We’ve made a decision on ticket #${n}. Open the ticket to see the outcome, the reason, and any next steps available to you.` })
  if (ticket.status === 'closed') items.push({ at: ticket.updated_at, text: `Ticket #${n} is closed. You can still view the full conversation and final outcome.` })
  return items
}
export const when = (value: string) => new Date(value).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
