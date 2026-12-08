// Support request types, issues, reasons and standard messages (docs/SUPPORT-TICKET-REASONS.md).
// One form with dropdowns at every entry point. A reason records what the member reports;
// Seatbelt applies fee, refund, conduct and no-show rules separately.

type Role = 'rider' | 'driver'

const cancelReasons: Record<Role, string[]> = {
  rider: [
    'My plans changed / I no longer need the ride',
    'I need a different pickup time or location',
    'I selected the wrong ride or scheduled time',
    'The Driver is delayed or hasn’t arrived',
    'I can’t reach the Driver or pickup location',
    'The Driver or vehicle doesn’t match the ride details',
    'An agreed accommodation can’t be provided',
    'Safety concern',
    'App or connection problem',
    'Other',
  ],
  driver: [
    'I’m no longer available',
    'Vehicle trouble or personal emergency',
    'I can’t reach the pickup location',
    'The Rider isn’t at pickup',
    'I can’t reach the Rider',
    'I can’t provide an agreed accommodation',
    'Safety concern',
    'App or connection problem',
    'Other',
  ],
}
export const UNRECOGNIZED_CHARGE = 'I don’t recognize this charge.'
export const MISSING_REFUND = 'My refund or Ride Credit is missing or incorrect.'
const refundReasons = [
  'I was charged twice.',
  'I was charged more than the agreed fare.',
  'I was charged for a ride I didn’t take.',
  UNRECOGNIZED_CHARGE,
  'I believe the cancellation fee was incorrect.',
  'I cancelled because the Driver was unusually late.',
  'A Seatbelt or service issue prevented pickup or interrupted the ride.',
  'The Driver ended the ride early or marked it complete at the wrong place.',
  'The partial fare or agreed route-change charge looks wrong.',
  'An agreed accommodation affected pickup or drop-off, and I believe the charge was incorrect.',
  MISSING_REFUND,
  'Other fare or payment issue.',
]
const complaintReasons = [
  'Unsafe driving, crash, or injury',
  'Threats, harassment, or unwanted contact',
  'Discrimination',
  'Rude or unprofessional conduct',
  'Vehicle cleanliness, smoke, or hygiene',
  'Vehicle condition or equipment issue',
  'Driver or vehicle didn’t match the ride details',
  'Agreed accommodation was refused or ignored',
  'Pressure to change the fare, destination, or payment method outside the agreement',
  'Other complaint',
]
const lostItemReasons: Record<Role, string[]> = {
  rider: ['I left an item in the vehicle', 'Other'],
  driver: ['A Rider left an item in my vehicle', 'Other'],
}
/** Reasons that show the emergency notice before submitting. */
export const SAFETY_REASONS = new Set(['Unsafe driving, crash, or injury', 'Threats, harassment, or unwanted contact', 'Safety concern'])

export const orderIssues = {
  refund: { title: 'Refund', category: 'payment' },
  complaint: { title: 'Complaint', category: 'general' },
  cancel: { title: 'Cancel', category: 'general' },
  lost: { title: 'Lost item', category: 'general' },
} as const
export type OrderIssue = keyof typeof orderIssues

export const requestTypes = {
  order: { title: 'Order issue', category: 'general' },
  question: { title: 'General question', category: 'general' },
  feature: { title: 'Request / Feature suggestion', category: 'general' },
  feedback: { title: 'Feedback', category: 'general' },
  technical: { title: 'App or technical problem', category: 'general' },
  payout: { title: 'Payout issue (Drivers)', category: 'payment' },
  appeal: { title: 'Account, eligibility or refund appeal', category: 'appeal' },
  privacy: { title: 'Privacy or data request', category: 'privacy' },
} as const
export type RequestType = keyof typeof requestTypes

export function reasonsFor(issue: OrderIssue, role: Role): string[] {
  return issue === 'refund' ? refundReasons : issue === 'complaint' ? complaintReasons : issue === 'cancel' ? cancelReasons[role] : lostItemReasons[role]
}

/** The standard message for an order issue; the member can accept it or edit it. */
export function standardMessage(issue: OrderIssue, reason: string, order: string) {
  const ride = order.trim() ? `Order ${order.trim()}` : 'my ride'
  if (issue === 'refund') return reason === UNRECOGNIZED_CHARGE
    ? `I don’t recognize a Seatbelt charge on my payment method. Reason: ${reason} Please check whether it belongs to my account and let me know the outcome.`
    : `I’m requesting a review of the charge for ${ride}. Reason: ${reason} Please check the fare and let me know the outcome.`
  if (issue === 'complaint') return `I’m reporting a problem with ${ride}. Reason: ${reason}. Please review what happened on this ride.`
  if (issue === 'cancel') return `I need to cancel ${ride}. Reason: ${reason}. I couldn’t use the Cancel control on the ride.`
  return `I’m asking about a lost item from ${ride}. Reason: ${reason}. Please help arrange its return.`
}

/** Old links (/support/new/<category>) map to a request type and issue. */
export function fromLegacy(value: string): { type: RequestType; issue?: OrderIssue } {
  if (value === 'payment' || value === 'refund') return { type: 'order', issue: 'refund' }
  if (value === 'complaint' || value === 'cancel' || value === 'lost') return { type: 'order', issue: value }
  if (Object.hasOwn(requestTypes, value)) return { type: value as RequestType }
  return { type: 'question' }
}
