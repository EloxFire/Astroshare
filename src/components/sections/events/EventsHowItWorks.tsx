import '../../../styles/components/sections/events/eventsHowItWorks.scss'

const STEPS = [
  {
    n: '01',
    title: 'Choisissez une date',
    text: 'Sélectionnez une soirée et votre tarif dans la billetterie ci-dessus.',
  },
  {
    n: '02',
    title: 'Recevez votre billet',
    text: "Il arrive par e-mail juste après le paiement, à imprimer ou à garder sur votre téléphone.",
  },
  {
    n: '03',
    title: "Présentez-le à l'entrée",
    text: "Votre QR code est scanné sur place. Il ne reste plus qu'à lever les yeux.",
  },
]

export const EventsHowItWorks = () => (
  <section className="events-how">
    <div className="page-container">
      <h2>Comment ça marche</h2>
      <div className="how-grid">
        {STEPS.map((s) => (
          <div className="how-step" key={s.n}>
            <span className="step-num">{s.n}</span>
            <span className="step-title">{s.title}</span>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default EventsHowItWorks
