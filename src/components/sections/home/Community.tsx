import '../../../styles/components/sections/community.scss'
import { routes } from '../../../helpers/routes'
import { GraduationCap, Users } from 'lucide-react'

export const Community = () => (
  <section id="communaute" className="community">
    <div className="page-container">
      <div className="community-grid">

        <div className="community-card workshops">
          <span className="eyebrow">
            <GraduationCap size={20} aria-hidden="true" />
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
            <Users size={20} aria-hidden="true" />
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
