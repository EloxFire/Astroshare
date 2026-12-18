import '../../../styles/components/sections/toolsBento.scss'
import { routes } from '../../../helpers/routes'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
)

const SMALL_TOOLS = [
  {
    title: 'Checklists',
    desc: "Rien d'oublié avant de partir.",
    icon: <><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" /><path d="M13 6h8" /><path d="M13 12h8" /><path d="M13 18h8" /></>,
  },
  {
    title: 'Modèles 3D',
    desc: 'Planètes et engins à manipuler.',
    icon: <><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" /></>,
  },
  {
    title: 'Glossaire',
    desc: 'Le vocabulaire du ciel, expliqué.',
    icon: <path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />,
  },
  {
    title: 'Image du jour NASA',
    desc: 'Une photo et son histoire, chaque jour.',
    icon: <><rect width="18" height="18" x="3" y="3" rx="2" ry="2" /><circle cx="9" cy="9" r="2" /><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" /></>,
  },
]

export const ToolsBento = () => (
  <section className="tools-bento">
    <div className="page-container">

      <div className="bento-head">
        <h2><span className="accent-num">01 —</span> Tous vos outils, une seule app</h2>
        <p>Tout ce qu'il faut pour préparer, réuni au même endroit. Vous vous concentrez sur le ciel.</p>
      </div>

      <div className="bento-grid">
        <article className="bento-card big">
          <img src="/images/home/tool-planetarium.jpg" alt="Le planétarium de l'application Astroshare, autour de la galaxie d'Andromède M31" />
          <div className="bento-text">
            <h3>Planétarium</h3>
            <p>Le ciel de chez vous en temps réel : étoiles, constellations, galaxies et nébuleuses, à explorer du bout du doigt.</p>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-space-weather.jpg" alt="Le Soleil vu par la sonde Solar Orbiter" />
          <span className="bento-credit">ESA &amp; NASA / Solar Orbiter</span>
          <div className="bento-text">
            <h3>Météo de l'espace</h3>
            <ul className="bento-bullets">
              <li><Check />Prévisions d'aurores</li>
              <li><Check />Activité de notre étoile en direct</li>
            </ul>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-object-sheets.jpg" alt="La galaxie du Tourbillon, M51" style={{ objectPosition: '45% 50%' }} />
          <span className="bento-credit">M51 · © Etienne Raymond</span>
          <div className="bento-text">
            <h3>Fiches objets</h3>
            <p>Galaxies, nébuleuses, amas, illustrés par la communauté.</p>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-satellites.jpg" alt="La Station spatiale internationale au-dessus de la Terre" />
          <span className="bento-credit">Photo NASA</span>
          <div className="bento-text">
            <h3>Satellites en temps réel</h3>
            <p>L'ISS et les trains Starlink : quand et où les voir passer.</p>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-planner.jpg" alt="Lunette, télescope et table de préparation installés au crépuscule face aux vignes" style={{ objectPosition: '55% 60%' }} />
          <div className="bento-text">
            <h3>Planificateur d'observation</h3>
            <p>Préparez votre soirée : quoi observer, quand et où.</p>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-launches.jpg" alt="Décollage d'une fusée Ariane 6" style={{ objectPosition: '55% 50%' }} />
          <span className="bento-credit">© ESA-CNES-Arianespace</span>
          <div className="bento-text">
            <h3>Calendrier des lancements</h3>
            <p>Les prochains départs vers l'espace, partout dans le monde.</p>
          </div>
        </article>

        <article className="bento-card dark">
          <img src="/images/home/tool-phenomena.jpg" alt="Composite de l'éclipse solaire du 12 août" />
          <span className="bento-credit">Éclipse du 12 août · Enzo Avagliano</span>
          <div className="bento-text">
            <h3>Phénomènes à venir</h3>
            <p>Transits, éclipses, conjonctions : ne ratez plus rien.</p>
          </div>
        </article>

        <article className="bento-card">
          <img src="/images/home/tool-polar-scope.jpg" alt="Filé d'étoiles autour de l'étoile polaire" />
          <div className="bento-text">
            <h3>Viseur polaire</h3>
            <p>Alignez votre monture en quelques secondes.</p>
          </div>
        </article>

        <article className="bento-card dark">
          <img src="/images/home/tool-field-simulator.jpg" alt="Jupiter vue au télescope" className="zoomed" />
          <div className="bento-text">
            <h3>Simulateur de champ</h3>
            <p>Voyez ce que votre instrument cadrera, avant de sortir.</p>
          </div>
        </article>
      </div>

      <div className="bento-tiles">
        {SMALL_TOOLS.map(t => (
          <div key={t.title} className="bento-tile">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {t.icon}
            </svg>
            <div className="tile-text">
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bento-highlight">
        <div className="count-card">
          <div className="ring" aria-hidden="true" />
          <span className="count">+10</span>
          <div className="count-text">
            <span className="count-title">autres outils à découvrir</span>
            <p>22 outils au total, tous réunis dans une seule app.</p>
          </div>
        </div>

        <a href={routes.pricing.path} className="pro-card">
          <div className="ring" aria-hidden="true" />
          <span className="pro-badge">Astroshare PRO</span>
          <div className="pro-text">
            <span className="pro-title">Encore plus de données</span>
            <p>Certains outils s'enrichissent pour aller plus loin. 3,99&nbsp;€/mois ou 29,99&nbsp;€/an, sans engagement.</p>
          </div>
          <span className="pro-cta">Découvrir PRO <Arrow /></span>
        </a>
      </div>

    </div>
  </section>
)
