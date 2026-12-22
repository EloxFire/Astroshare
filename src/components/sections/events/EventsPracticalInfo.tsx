import '../../../styles/components/sections/events/eventsPracticalInfo.scss'

const INFOS = [
  {
    title: 'Quoi prévoir',
    text: 'Des vêtements chauds, même en été, et une lampe à lumière rouge si vous en avez une.',
    variant: 'lavande',
    icon: <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />,
  },
  {
    title: 'Si le ciel est couvert',
    text: '[Modalités en cas de mauvais temps : report, remboursement…]',
    variant: 'yellow',
    icon: <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />,
  },
  {
    title: 'Accès au site',
    text: "Le lieu exact et les consignes d'arrivée figurent sur votre billet.",
    variant: 'off-white',
    icon: <><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></>,
  },
]

export const EventsPracticalInfo = () => (
  <section className="events-practical">
    <div className="page-container">
      <h2>Infos pratiques</h2>
      <div className="practical-grid">
        {INFOS.map((info) => (
          <div className={`practical-card variant-${info.variant}`} key={info.title}>
            <div className="practical-icon">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {info.icon}
              </svg>
            </div>
            <h3>{info.title}</h3>
            <p>{info.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default EventsPracticalInfo
