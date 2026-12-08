'use client'
import { useState } from 'react'
import Link from 'next/link'
import { SegmentedControl } from '@/components/AccountPage'
import SignInForm from '@/components/SignInForm'
import BrandLogo from '@/components/BrandLogo'

const steps = [
  { emoji: '🚗', title: 'Drivers post their route', desc: 'Already heading somewhere? Post your trip to the feed — origin, destination, time, and available seats. You were going anyway.' },
  { emoji: '📱', title: 'Riders browse the feed', desc: 'Scroll through nearby trips like a social feed. Find someone heading your way and reach out directly.' },
  { emoji: '💬', title: 'Negotiate a real price', desc: 'Message the driver, discuss a price that works for both of you. No algorithm decides. No surge kicks in.' },
  { emoji: '🤝', title: 'Ride and pay in-app', desc: 'Confirm the ride and pay securely through SeatBelt. The driver earns. You save. The community wins.' },
]

// One sign-in on Landing (Get started tab). How it works is a tab: the steps, Join Seatbelt, and a link to About.
export default function LandingPage() {
  const [tab, setTab] = useState<'start' | 'how'>('start')
  return (
    <div className="landing">
      <section className="landing-hero">
        <BrandLogo size={120} />
        <h1>SEATBELT</h1>
        <p className="landing-by">by Kinoshi</p>
        <p className="landing-tag">The Way Rideshare Should Be</p>
        <p className="landing-pitch">The community rideshare where <strong>drivers post their routes</strong> and riders negotiate a fair price. No algorithms. No surge. Just neighbors moving together.</p>
      </section>
      <div className="landing-body">
        <SegmentedControl label="" name="landing-tab" value={tab} onChange={setTab} options={[{ value: 'start', label: 'Get started' }, { value: 'how', label: 'How it works' }]} />
        {tab === 'start' ? <section aria-label="Sign in" className="landing-panel"><h2 className="landing-h2">Sign in</h2><SignInForm /></section>
          : <section aria-label="How it works" className="landing-panel">
            <p className="landing-eyebrow">HOW IT WORKS</p>
            <h2 className="landing-h2">Simple. Human. Fair.</h2>
            <ol className="landing-steps">{steps.map(step => <li key={step.title}><span className="landing-emoji" aria-hidden="true">{step.emoji}</span><span><strong>{step.title}</strong><small>{step.desc}</small></span></li>)}</ol>
            <div className="landing-cta"><BrandLogo size={64} /><h2 className="landing-h2">Ready to ride smarter?</h2><p>Join the community. Save money. Make money.</p><Link href="/login?mode=signup" className="primary-button">JOIN SEATBELT</Link></div>
            <div className="settings-list landing-more"><Link href="/about" className="settings-link"><span className="settings-row-text"><strong>Learn more about Seatbelt</strong><small>Mission, who it’s for and metrics</small></span><span className="settings-row-end"><span className="settings-mark" aria-hidden="true">›</span></span></Link></div>
          </section>}
      </div>
    </div>
  )
}
