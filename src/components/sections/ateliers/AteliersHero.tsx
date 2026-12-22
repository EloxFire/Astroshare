import { Check } from 'lucide-react'
import '../../../styles/components/sections/ateliers/ateliersHero.scss'

export const AteliersHero = () => (
  <section className="ateliers-hero">
    <div className="page-container">
      <div className="hero-grid">
        <div className="hero-text">
          {/* <span className="badge-pill">Écoles · Collèges · Structures</span> */}
          <h1>Ateliers scolaires</h1>
          <p>
            Faire découvrir le ciel aux élèves, partout en région PACA, avec un animateur
            professionnel et du vrai matériel d'observation.
          </p>
          <div className="hero-actions">
            <a className="btn-primary" href="#demander-un-atelier">Demander un atelier</a>
            <a className="btn-outline" href="mailto:contact@astroshare.com?subject=Plaquette%20ateliers%20scolaires">
              Télécharger la plaquette
            </a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-photo">
            <img
              src="/images/ateliers/hero-planisphere.jpg"
              alt="Un enfant et un animateur manipulent une carte du ciel tournante"
            />
          </div>
          <div className="hero-checklist">
            <div className="check-row"><Check size={20} /> Animateur professionnel en astronomie certifié</div>
            <div className="check-row"><Check size={20} /> Agréé « Petite Ourse » par l'AFA</div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default AteliersHero
