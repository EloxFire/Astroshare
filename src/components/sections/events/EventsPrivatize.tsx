import '../../../styles/components/sections/events/eventsPrivatize.scss'

export const EventsPrivatize = () => (
  <section className="events-privatize">
    <div className="page-container">
      <div className="privatize-card">
        <img className="privatize-bg" src="/images/events/cta-privatiser-bg.jpg" alt="" aria-hidden="true" />
        <div className="privatize-overlay" aria-hidden="true" />

        <div className="privatize-text">
          <h2>Une soirée rien que pour vous ?</h2>
          <p>
            Commune, entreprise, association ou évènement privé : j'organise une soirée
            d'observation sur mesure, partout en région PACA.
          </p>
        </div>

        <a className="btn-secondary" href="mailto:contact@astroshare.com?subject=Privatiser%20une%20soir%C3%A9e">
          Me contacter
        </a>
      </div>
    </div>
  </section>
)

export default EventsPrivatize
