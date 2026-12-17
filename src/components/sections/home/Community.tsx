import '../../../styles/components/sections/community.scss'
import { routes } from '../../../helpers/routes'

export const Community = () => (
  <section id="communaute" className="community">
    <div className="page-container">
      <div className="community-grid">

        <div className="community-card workshops">
          <span className="eyebrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
              <path d="M22 10v6" />
              <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
            </svg>
            Écoles et structures
          </span>
          <img src="/images/home/workshops.jpg" alt="Atelier de découverte du ciel avec une carte du ciel tournante" />
          <div className="community-text">
            <h2>Ateliers scolaires</h2>
            <p>
              Des séances d'astronomie en classe, animées par un animateur professionnel certifié,
              dans le cadre du programme « Petite Ourse » de l'AFA.
            </p>
          </div>
          <a className="community-btn secondary" href={routes.school_workshops.path}>Découvrir les ateliers</a>
        </div>

        <div className="community-card share">
          <img src="/images/home/community.jpg" alt="Les Dentelles du Cygne, NGC 6960" />
          <span className="community-credit">NGC 6960 · © Etienne Raymond</span>
          <span className="eyebrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            Communauté
          </span>
          <div className="community-text">
            <h2>Vos images dans l'app</h2>
            <p>Partagez vos photos d'objets du ciel profond : elles illustrent le planétarium et les fiches objets.</p>
          </div>
          <a className="community-btn primary" href="mailto:contact@astroshare.com?subject=Proposer%20une%20image">Proposer une image</a>
        </div>

      </div>
    </div>
  </section>
)
