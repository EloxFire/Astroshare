import { Shirt, Cloud, MapPin } from 'lucide-react'
import '../../../styles/components/sections/events/eventsPracticalInfo.scss'

const INFOS = [
  {
    title: 'Quoi prévoir',
    text: 'Des vêtements chauds, même en été, et une lampe à lumière rouge si vous en avez une.',
    variant: 'lavande',
    Icon: Shirt,
  },
  {
    title: 'Si le ciel est couvert',
    text: '[Modalités en cas de mauvais temps : report, remboursement…]',
    variant: 'yellow',
    Icon: Cloud,
  },
  {
    title: 'Accès au site',
    text: "Le lieu exact et les consignes d'arrivée figurent sur votre billet.",
    variant: 'off-white',
    Icon: MapPin,
  },
]

export const EventsPracticalInfo = () => (
  <section className="events-practical">
    <div className="page-container">
      <h2>Infos pratiques</h2>
      <div className="practical-grid">
        {INFOS.map(({ title, text, variant, Icon }) => (
          <div className={`practical-card variant-${variant}`} key={title}>
            <div className="practical-icon">
              <Icon size={26} strokeWidth={1.75} />
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default EventsPracticalInfo
