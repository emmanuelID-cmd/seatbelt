import AccountPage from '@/components/AccountPage'

const steps = [
  ['Drivers post their route', 'Share the origin, destination, time and available seats.'],
  ['Riders browse the feed', 'Find someone heading your way and message them.'],
  ['Negotiate a fare', 'Discuss a price that works for both of you.'],
  ['Ride and pay in-app', 'Confirm the ride in Seatbelt. The fare is collected at ride start.'],
]

export default function AboutHowItWorksPage() {
  return <AccountPage title="How it works" back="/about">
    <section className="panel"><h2>What is Seatbelt?</h2><p>Seatbelt is a peer-to-peer rideshare. Drivers share routes in the feed and Riders can browse, message and negotiate a fare directly.</p></section>
    <section className="panel"><h2>From route to ride</h2><ol className="about-steps">{steps.map(([title, text]) => <li key={title}><strong>{title}.</strong> {text}</li>)}</ol></section>
  </AccountPage>
}
