import AccountPage from '@/components/AccountPage'

const audiences = [
  ['Daily commuters', 'Get to work at a fare you agree to.'],
  ['Event planners', 'Coordinate transportation around an event or RSVP.'],
  ['Parents', 'Coordinate pickup with neighbors.'],
  ['Drivers', 'Earn on routes you already drive.'],
  ['Small towns', 'Find neighbors traveling in the same direction.'],
  ['Last-minute trips', 'Check who’s already heading your way.'],
]

export default function WhoItsForPage() {
  return <AccountPage title="Who it’s for" back="/about">
    <p>Everyone with somewhere to go, from fast cities to quiet towns, whether you’re planning ahead or looking for a ride now.</p>
    <div className="about-grid">{audiences.map(([title, text]) => <section key={title} className="panel"><h2>{title}</h2><p>{text}</p></section>)}</div>
  </AccountPage>
}
