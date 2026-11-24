import '../../../styles/components/sections/downloadCTA.scss'
import { DownloadDropdown } from '../../buttons/DownloadDropdown'

export const DownloadCTA = () => (
  <section className="download-cta">
    <div className="download-cta-bg" />
    <div className="download-cta-content">
      <img
        src="/images/logos/logo_white.png"
        alt="Astroshare"
        className="download-cta-logo"
      />
      <h2>Prêt à explorer l'univers&nbsp;?</h2>
      <p>
        Rejoignez les passionnés d'astronomie qui utilisent Astroshare chaque nuit.
        Gratuit, sans publicité, disponible sur iOS et Android.
      </p>
      <DownloadDropdown label="Téléchargez gratuitement" variant="primary" />
    </div>
  </section>
)
