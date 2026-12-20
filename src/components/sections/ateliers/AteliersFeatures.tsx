import '../../../styles/components/sections/ateliers/ateliersFeatures.scss'

const FEATURES = [
  {
    title: 'Modulaires',
    desc: 'Les formats se combinent selon votre projet et le niveau des élèves.',
    icon: <><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></>,
  },
  {
    title: 'Partout en PACA',
    desc: 'Je me déplace dans toute la région, dans votre établissement ou votre structure.',
    icon: <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  },
  {
    title: 'Une ou plusieurs séances',
    desc: "Une intervention ponctuelle ou un cycle complet sur l'année.",
    icon: <><path d="M8 2v4" /><path d="M16 2v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></>,
  },
  {
    title: 'Avec ou sans le programme',
    desc: 'En appui du programme scolaire, ou simplement pour le plaisir de découvrir.',
    icon: <><path d="M12 7v14" /><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" /></>,
  },
]

export const AteliersFeatures = () => (
  <section className="ateliers-features">
    <div className="page-container">
      <h2>Des ateliers qui s'adaptent à vous</h2>
      <div className="features-grid">
        {FEATURES.map((f) => (
          <div className="feature" key={f.title}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {f.icon}
            </svg>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default AteliersFeatures
