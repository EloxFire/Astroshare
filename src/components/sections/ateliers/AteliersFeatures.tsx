import { LayoutGrid, MapPin, Calendar, BookOpen } from 'lucide-react'
import '../../../styles/components/sections/ateliers/ateliersFeatures.scss'

const FEATURES = [
  {
    title: 'Modulaires',
    desc: 'Les formats se combinent selon votre projet et le niveau des élèves.',
    Icon: LayoutGrid,
  },
  {
    title: 'Partout en PACA',
    desc: 'Je me déplace dans toute la région, dans votre établissement ou votre structure.',
    Icon: MapPin,
  },
  {
    title: 'Une ou plusieurs séances',
    desc: "Une intervention ponctuelle ou un cycle complet sur l'année.",
    Icon: Calendar,
  },
  {
    title: 'Avec ou sans le programme',
    desc: 'En appui du programme scolaire, ou simplement pour le plaisir de découvrir.',
    Icon: BookOpen,
  },
]

export const AteliersFeatures = () => (
  <section className="ateliers-features">
    <div className="page-container">
      <h2>Des ateliers qui s'adaptent à vous</h2>
      <div className="features-grid">
        {FEATURES.map(({ title, desc, Icon }) => (
          <div className="feature" key={title}>
            <Icon size={22} />
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default AteliersFeatures
