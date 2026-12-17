import '../../../styles/components/sections/trustBar.scss'

const FACTS = [
  'Gratuite, pour toujours',
  'Sans publicité',
  'Sans compte à créer',
  '22 outils',
]

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const TrustBar = () => (
  <section className="trust-bar">
    <div className="page-container">
      <ul>
        {FACTS.map(f => (
          <li key={f}><Check />{f}</li>
        ))}
      </ul>
    </div>
  </section>
)
