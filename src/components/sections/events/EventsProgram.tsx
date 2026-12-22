import '../../../styles/components/sections/events/eventsProgram.scss'

const STEPS = [
  {
    time: '19h00',
    title: "Ouverture du site d'observation",
    text: 'Vous pouvez venir pique-niquer sur place.',
  },
  {
    time: '19h30',
    title: 'Début de la soirée',
    text: 'Accueil et consignes pour bien profiter de la séance.',
  },
  {
    time: '19h45',
    title: '1er contact',
    text: "Diaporama d'environ 45 minutes : ce que nous allons observer, et quelques clés pour comprendre le ciel.",
  },
  {
    time: '20h30',
    title: 'Plongée dans le cosmos !',
    text: "Observations au télescope, à l'oculaire, sur écran ou en projection commentée selon les séances.",
  },
  {
    time: '23h30',
    title: 'Conclusion',
    text: 'Derniers échanges et mot de la fin.',
  },
  {
    time: '23h45',
    title: 'Retour sur Terre...',
    text: 'Fin de la soirée découverte.',
  },
]

export const EventsProgram = () => (
  <section className="events-program">
    <div className="page-container">
      <div className="program-head">
        <h2>Soirée découverte du ciel</h2>
        <p>
          Le temps d'une soirée, je vous propose de lever les yeux et de découvrir le ciel
          au télescope : planètes, Lune, amas d'étoiles, nébuleuses… selon ce que la nuit
          nous offre. Aucune connaissance n'est nécessaire, la soirée est pensée pour les
          curieux comme pour les passionnés.
        </p>
        <p className="program-note">
          Le programme peut évoluer d'une séance à l'autre selon la météo, le ciel du
          moment, l'actualité spatiale et vos envies : chaque soirée est un peu différente.
        </p>
      </div>

      <h3>Programme de la soirée</h3>
      <div className="program-timeline">
        {STEPS.map((step) => (
          <div className="program-step" key={step.time}>
            <span className="step-time">{step.time}</span>
            <div className="step-body">
              <span className="step-title">{step.title}</span>
              <p>{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default EventsProgram
