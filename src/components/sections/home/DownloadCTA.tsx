import '../../../styles/components/sections/downloadCTA.scss'

export const DownloadCTA = () => (
  <section className="download-cta">
    <div className="page-container">
      <div className="download-cta-card">
        <img className="download-cta-bg" src="/images/home/hero-milkyway.jpg" alt="" aria-hidden="true" />
        <div className="download-cta-overlay" aria-hidden="true" />
        <div className="download-cta-ring" aria-hidden="true" />
        <img className="download-cta-icon" src="/images/logos/icon_white.png" alt="" aria-hidden="true" />

        <div className="download-cta-text">
          <h2>Le ciel vous attend.</h2>
          <p>Téléchargez Astroshare gratuitement, sans compte et sans publicité.</p>
        </div>

        <div className="download-cta-stores">
          <a href="#" aria-label="Télécharger dans l'App Store">
            <img src="/images/badges/app-store-badge-dark.svg" alt="Télécharger dans l'App Store" />
          </a>
          <a href="#" aria-label="Disponible sur Google Play">
            <img src="/images/badges/google-play-badge-dark.png" alt="Disponible sur Google Play" />
          </a>
        </div>
      </div>
    </div>
  </section>
)
