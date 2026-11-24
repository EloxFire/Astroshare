import '../../../styles/components/sections/landing.scss'
import { DownloadDropdown } from '../../buttons/DownloadDropdown'

export const Landing = () => (
  <section className="hero">
    <div className="hero-bg" />
    <div className="hero-inner">
      <div className="hero-text">
        <span className="hero-label">Application iOS & Android</span>
        <h1>
          L'astronomie,<br />
          <span className="accent">simplement.</span>
        </h1>
        <p className="hero-desc">
          Météo, catalogue de 110&nbsp;000+ étoiles, suivi de l'ISS, météo solaire,
          planétarium — tout ce qu'il vous faut pour préparer et vivre vos observations
          du ciel, en une seule application gratuite.
        </p>
        <DownloadDropdown label="Téléchargez gratuitement" variant="primary" />
        <span className="hero-note">Gratuit · Sans publicité · Sans inscription obligatoire</span>
      </div>
      <div className="hero-visual">
        <img src="/images/mockup.png" alt="Aperçu de l'application Astroshare" />
      </div>
    </div>
  </section>
)
