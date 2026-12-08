import AccountPage from '@/components/AccountPage'

const values = [
  ['Community first', 'Build for the people using Seatbelt.'],
  ['Economic empowerment', 'Help Drivers earn on routes they already take.'],
  ['Fair pricing', 'Let Riders and Drivers set fares through conversation.'],
  ['Built for real communities', 'Serve cities, small towns and everyday journeys.'],
  ['Safety and trust', 'Design around verification, trip tracking and secure in-app payments.'],
]

export default function MissionPage() {
  return <AccountPage title="Mission, founder and vision" back="/about">
    <section className="panel"><h2>Our mission</h2>
      <p>To connect people through the journeys they are already taking — making transportation affordable, community-driven, and human again.</p>
      <p>Rideshare changed the world, but somewhere along the way, prices became unpredictable, Drivers became underpaid, and communities that depended on affordable transportation were left holding the bill.</p>
      <p>People are already going where you need to go: downtown, to a school, or to the same event. Seatbelt helps them open a seat at a price both people agree on.</p>
    </section>
    <section className="panel"><h2>Founder</h2>
      <p><strong>Lookman Kinoshi</strong><br /><span className="muted">Founder &amp; CEO · Brooklyn, New York</span></p>
      <p>Community builder, father, entrepreneur and self-taught developer. Lookman built Seatbelt after seeing his community pay too much to get around while Drivers earned too little. He built it himself, from the logo to the code, because he believes technology should serve the people who use it.</p>
      <blockquote className="policy-callout"><p>“No surge pricing. No app tax. No middleman. Just neighbors, moving together.”</p><p className="muted">Lookman Kinoshi, Founder &amp; CEO</p></blockquote>
    </section>
    <section className="panel"><h2>Vision and values</h2>
      <ul className="about-values">{values.map(([title, text]) => <li key={title}><strong>{title}</strong> — {text}</li>)}</ul>
    </section>
  </AccountPage>
}
