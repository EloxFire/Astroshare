import '../../../styles/components/sections/trustBar.scss'
import { Check } from 'lucide-react'

const FACTS = [
  'Gratuite, pour toujours',
  'Sans publicité',
  'Sans compte à créer',
  '22 outils',
]

export const TrustBar = () => (
  <section className="trust-bar">
    <div className="page-container">
      <ul>
        {FACTS.map(f => (
          <li key={f}><Check size={20} aria-hidden="true" />{f}</li>
        ))}
      </ul>
    </div>
  </section>
)
