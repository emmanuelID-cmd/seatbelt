'use client'

import Link from 'next/link'
import Icon from '@/components/Icons'
import { useUnreadCount } from '@/components/AppChrome'

/** Header bell for the tab pages; the dot shows unread notifications. */
export default function HeaderBell() {
  const unread = useUnreadCount()
  return <Link href="/notifications" className="header-bell" aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}><Icon name="bell" />{unread > 0 && <span className="header-bell-dot" aria-hidden="true" />}</Link>
}
