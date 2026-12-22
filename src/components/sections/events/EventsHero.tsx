import '../../../styles/components/sections/events/eventsHero.scss'

export const EventsHero = () => (
  <section className="events-hero">
    <div className="page-container">
      <div className="hero-grid">
        <div className="hero-text">
          {/* <span className="badge-pill">Billetterie</span> */}
          <h1>Évènements</h1>
          <p>
            Des soirées sous les étoiles en région PACA, ouvertes à tous. Réservez en ligne,
            votre billet arrive par e-mail.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="#billetterie">Voir les prochaines dates</a>
          </div>
        </div>

        <div className="hero-media">
          <img
            className="hero-bg"
            src="/images/events/hero-telescope.jpg"
            alt="Un télescope installé sous un ciel étoilé à la tombée de la nuit"
          />
          <div className="hero-overlay" aria-hidden="true" />
          {/* <div className="hero-onair">
            <img src="/images/events/poster-decouverte-ciel.jpg" alt="" aria-hidden="true" />
            <div className="onair-text">
              <span className="onair-label">À l'affiche</span>
              <span className="onair-title">Soirée découverte du ciel</span>
            </div>
          </div> */}
        </div>
      </div>
    </div>
  </section>
)

export default EventsHero
