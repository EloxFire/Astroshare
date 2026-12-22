import { Shirt, Cloud, MapPin, PawPrint } from 'lucide-react'
import '../../../styles/components/sections/events/eventsPracticalInfo.scss'

const INFOS = [
  {
    title: 'Quoi prévoir',
    variant: 'lavande',
    Icon: Shirt,
    list: [
      'Des vêtements chauds, même en été : les nuits peuvent être fraîches.',
      'Une lampe rouge si vous en avez, pour ne pas éblouir les autres.',
      'De quoi pique-niquer si vous arrivez dès 19h.',
      "Votre billet d'entrée.",
    ],
    note: 'Vous pouvez aussi vous munir de chaises pliantes, plaids ou couvertures pour vous installer confortablement.',
  },
  {
    title: 'Et si la météo n\'est pas bonne ?',
    variant: 'yellow',
    Icon: Cloud,
    text: "24h avant chaque soirée, je vous envoie un bulletin météo. Si le ciel s'annonce couvert, pluvieux ou trop venté, la soirée est annulée et votre billet vous est remboursé.",
  },
  {
    title: 'Accès au site',
    variant: 'off-white',
    Icon: MapPin,
    text: "Le lieu exact et les consignes d'arrivée figurent sur votre billet.",
  },
  {
    title: 'Les animaux sont-ils acceptés ?',
    variant: 'lavande',
    Icon: PawPrint,
    text: "Nos amis animaux sont acceptés sur l'évènement. Il est de votre responsabilité de garder l'espace propre et de nettoyer si votre animal effectue ses besoins.",
  },
]

export const EventsPracticalInfo = () => (
  <section className="events-practical">
    <div className="page-container">
      <h2>Infos pratiques</h2>
      <div className="practical-grid">
        {INFOS.map(({ title, text, list, note, variant, Icon }) => (
          <div className={`practical-card variant-${variant}`} key={title}>
            <div className="practical-icon">
              <Icon size={26} strokeWidth={1.75} />
            </div>
            <h3>{title}</h3>
            {text && <p>{text}</p>}
            {list && (
              <ul>
                {list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {note && <p className="practical-note">{note}</p>}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default EventsPracticalInfo
