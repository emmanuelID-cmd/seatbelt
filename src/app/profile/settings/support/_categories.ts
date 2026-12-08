export const supportCategories = {
  general: { title: 'General help', description: 'Questions or a complaint about a ride' },
  payment: { title: 'Payment dispute or refund', description: 'A charge you want reviewed or refunded' },
  appeal: { title: 'Account, eligibility or refund appeal', description: 'Ask us to review a decision' },
  privacy: { title: 'Privacy or data request', description: 'Exports, corrections or deletion' },
} as const

export type SupportCategory = keyof typeof supportCategories
export const isSupportCategory = (value: string): value is SupportCategory => Object.hasOwn(supportCategories, value)
