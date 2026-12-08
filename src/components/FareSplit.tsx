// Ride fare split by membership, from the approved design mockup.
const rows = [['Bronze', '90%', '10%'], ['Silver', '92.5%', '7.5%'], ['Gold', '95%', '5%']]

export default function FareSplit() {
  return <section className="fare-split" aria-labelledby="fare-split-title">
    <h3 id="fare-split-title">Ride fare split</h3>
    <div className="fare-split-scroll"><table>
      <thead><tr><th scope="col">Plan</th><th scope="col">Driver receives</th><th scope="col">Seatbelt commission</th></tr></thead>
      <tbody>{rows.map(([plan, driver, commission]) => <tr key={plan}><th scope="row">{plan}</th><td>{driver}</td><td>{commission}</td></tr>)}</tbody>
    </table></div>
    <p>Rates apply to settled fares and lock at ride confirmation. Seatbelt takes 0% commission on Driver cancellation compensation.</p>
  </section>
}
