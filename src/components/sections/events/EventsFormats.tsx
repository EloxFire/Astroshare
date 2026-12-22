import '../../../styles/components/sections/events/eventsFormats.scss'

export const EventsFormats = () => (
  <section className="events-formats">
    <div className="page-container">
      <div className="formats-head">
        <h2>Les formats</h2>
        <span>De nouveaux rendez-vous arrivent régulièrement</span>
      </div>

      <div className="formats-grid">
        <article className="format-card">
          <img src="/images/events/poster-decouverte-ciel.jpg" alt="Affiche de la Soirée découverte du ciel : la galaxie M51 et le logo Astroshare" />
          <div className="format-text">
            <div className="format-tags">
              {/* <span className="tag tag-yellow">En billetterie</span> */}
              <span className="tag tag-lavande">Tout public</span>
            </div>
            <h3>Soirée découverte du ciel</h3>
            <p>
              Apprendre à lire le ciel à l'œil nu, puis observer au télescope la Lune, les
              planètes et le ciel profond selon la saison.
            </p>
          </div>
        </article>

        <article className="format-card">
          <div className="format-thumb">
            <img src="/images/home/tool-space-weather.jpg" alt="Le Soleil vu par la sonde Solar Orbiter" />
            <span className="format-credit">ESA &amp; NASA / Solar Orbiter</span>
          </div>
          <div className="format-text">
            <div className="format-tags">
              <span className="tag tag-soft">Bientôt</span>
              <span className="tag tag-lavande">En journée</span>
            </div>
            <h3>Observation du Soleil</h3>
            <p>Observer notre étoile en toute sécurité, avec des instruments équipés de filtres adaptés.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
)

export default EventsFormats
