import '../../../styles/components/sections/landing.scss'

export const Landing = () => (
  <>
    <section className="hero">
      <img
        className="hero-bg"
        src="/images/home/hero-milkyway.jpg"
        alt="La Voie lactée dans un ciel étoilé"
      />
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-text">
          <h1>L'astronomie,<br />simplement.</h1>
          <p>
            Une seule application pour tous vos outils d'astronome amateur.
            Moins de temps à préparer, plus de temps à observer.
          </p>
          <div className="hero-stores">
            <a href="https://apps.apple.com/th/app/astroshare/id6737229342" target='_blank' rel="noopener noreferrer" aria-label="Télécharger dans l'App Store">
              <img src="/images/badges/app-store-badge-dark.svg" alt="Télécharger dans l'App Store" />
            </a>
            <a href="https://play.google.com/store/apps/details?id=fr.eavagliano.astroshare&hl=en-US&pli=1" target='_blank' rel="noopener noreferrer" aria-label="Disponible sur Google Play">
              <img src="/images/badges/google-play-badge-dark.png" alt="Disponible sur Google Play" />
            </a>
          </div>
        </div>
      </div>
    </section>

    <div className="hero-cards-wrap" aria-hidden="true">
      <div className="hero-cards">
        <div className="hero-ring" />

        <div className="hero-card card-moon">
          <img src="/images/home/card-moon.png" alt="" />
          <div className="card-text">
            <span className="card-label">Calendrier lunaire</span>
            <span className="card-value">Croissant montant</span>
            <span className="card-sub">Pleine lune dans 12 jours</span>
          </div>
        </div>

        <div className="hero-card card-iss">
          <div className="card-row">
            <span className="card-label">Prochain passage ISS</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><path d="M10.4 21.9a10 10 0 0 0 9.941-15.416" /><path d="M13.5 2.1a10 10 0 0 0-9.841 15.416" /></svg>
          </div>
          <span className="card-value big">21:42</span>
          <span className="card-sub">Visible 4 min · NO → E</span>
        </div>

        <div className="hero-card card-weather">
          <span className="card-label">Météo de l'espace</span>
          <div className="card-stats">
            <div>
              <span className="card-sub">Aurores</span>
              <span className="card-value">Faible</span>
            </div>
            <div>
              <span className="card-sub">Indice Kp</span>
              <span className="card-value">3</span>
            </div>
          </div>
          <div className="card-gauge"><div className="card-gauge-fill" /></div>
        </div>

        <div className="hero-card card-checklist">
          <span className="card-label">Checklist de la soirée</span>
          <span className="card-check"><span className="check-dot" />Batterie chargée</span>
          <span className="card-check"><span className="check-dot" />Oculaires et filtres</span>
          <span className="card-check"><span className="check-dot" />Monture alignée</span>
        </div>

        <div className="hero-card card-count">
          <span className="count-value">22</span>
          <span className="card-sub">outils, une seule app</span>
        </div>
      </div>
    </div>
  </>
)
