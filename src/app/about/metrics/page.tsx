import AccountPage from '@/components/AccountPage'
import FareSplit from '@/components/FareSplit'

const figures = [['60–80%', 'Less than traditional rideshare'], ['$0', 'Surge pricing'], ['100%', 'Community owned']]

export default function MetricsPage() {
  return <AccountPage title="Metrics" back="/about">
    <div className="landing-stats about-metrics">{figures.map(([value, label]) => <div key={label}><b>{value}</b><small>{label}</small></div>)}</div>
    <FareSplit />
  </AccountPage>
}
