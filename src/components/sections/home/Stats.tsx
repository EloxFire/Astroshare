import '../../../styles/components/sections/stats.scss'

const STATS = [
  { value: '110 000+', label: 'Étoiles cataloguées' },
  { value: '14 000+',  label: 'Galaxies & nébuleuses' },
  { value: '100%',     label: 'Gratuit, toujours' },
  { value: '12+',      label: 'Fonctionnalités' },
]

export const Stats = () => (
  <div className="stats-bar">
    {STATS.map((s, i) => (
      <div key={s.label} className="stats-bar-inner">
        <div className="stat">
          <span className="stat-value">{s.value}</span>
          <span className="stat-label">{s.label}</span>
        </div>
        {i < STATS.length - 1 && <div className="stat-divider" />}
      </div>
    ))}
  </div>
)
