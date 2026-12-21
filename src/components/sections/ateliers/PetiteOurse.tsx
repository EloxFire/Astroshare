import '../../../styles/components/sections/ateliers/petiteOurse.scss'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const PetiteOurse = () => (
  <section className="petite-ourse">
    <div className="page-container">
      <div className="ourse-grid">
        <div className="ourse-main">
          <div className="ourse-logos">
            <img src="/images/logos/afa-white.svg" alt="Logo de l'Association française d'astronomie" className="logo-afa" />
            <img src="/images/logos/petite-ourse.png" alt="Logo du stage Petite Ourse" className="logo-petite-ourse" />
          </div>
          <span className="section-label">Stage labellisé AFA</span>
          <h2>Le stage Petite Ourse</h2>
          <p>
            Conçu par l'Association française d'astronomie, le stage Petite Ourse fait faire
            aux jeunes leurs premiers pas d'astronome : repérer les constellations, comprendre
            les mouvements de la Terre, de la Lune et du Soleil, observer à la lunette et au
            télescope.
          </p>
          <div className="ourse-checklist">
            <div className="check-row"><Check /> Un carnet de bord pour suivre sa progression pendant le stage</div>
            <div className="check-row"><Check /> Un diplôme Petite Ourse remis en fin de stage, après évaluation avec l'animateur</div>
            <div className="check-row"><Check /> Animé par un animateur agréé Petite Ourse</div>
          </div>
        </div>

        <div className="ourse-side">
          <div className="side-card card-age">
            <span className="section-label">Bon à savoir</span>
            <span className="age-stat">8–14 <small>ans</small></span>
            <p>
              Le diplôme Petite Ourse ne peut être délivré qu'aux enfants de 8 à 14 ans. Pour
              les autres âges, les ateliers restent possibles, sans diplôme.
            </p>
          </div>

          <div className="side-card card-afa">
            <span className="section-label">L'Association française d'astronomie</span>
            <p>
              Reconnue d'utilité publique, l'AFA anime en France un réseau de clubs et
              d'animateurs agréés pour rendre l'astronomie accessible au plus grand nombre.
              Elle conçoit les stages de découverte, de l'Ourson à la Grande Ourse.
            </p>
            <a href="https://afastronomie.fr" target="_blank" rel="noopener noreferrer">afastronomie.fr</a>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default PetiteOurse
