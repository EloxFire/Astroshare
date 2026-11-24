import '../../../styles/components/sections/features.scss'

// ── 3 value pillars ──────────────────────────────────
const PILLARS = [
  {
    num: '01',
    title: 'Planifiez',
    desc: 'Météo locale optimisée pour l\'observation, calendrier lunaire, éphémérides et planificateur de sessions.',
  },
  {
    num: '02',
    title: 'Explorez',
    desc: '110 000+ étoiles, 14 000+ galaxies et nébuleuses, planétarium en temps réel et image NASA du jour.',
  },
  {
    num: '03',
    title: 'Suivez',
    desc: 'Station spatiale et Starlink en direct, activité solaire, aurores boréales et calendrier des lancements.',
  },
]

// ── 3 feature spotlights ─────────────────────────────
const SPOTLIGHTS = [
  {
    label: 'Météo & planification',
    title: 'Préparez chaque session d\'observation',
    desc: 'Sachez exactement quand le ciel sera dégagé. Astroshare combine les prévisions météo locales avec le calendrier lunaire et les éphémérides pour vous aider à choisir la meilleure nuit — et le meilleur moment de la nuit.',
    points: [
      'Prévisions heure par heure adaptées à l\'astronomie',
      'Calendrier lunaire visuel complet',
      'Éphémérides : lever, coucher, transit',
      'Planificateur de sessions avec checklists',
    ],
    image: '/images/features/1.png',
    reverse: false,
  },
  {
    label: 'Catalogue & exploration',
    title: 'Explorez 110 000 objets célestes',
    desc: 'Le catalogue le plus complet de votre poche. Recherchez une étoile, une galaxie ou une nébuleuse, consultez ses données précises, et simulez votre champ de vision à l\'oculaire avec votre propre matériel.',
    points: [
      '110 000+ étoiles avec données précises',
      '14 000+ galaxies, nébuleuses et amas',
      'Planétarium interactif en temps réel',
      'Simulateur de champ personnalisable',
    ],
    image: '/images/features/0.png',
    reverse: true,
  },
  {
    label: 'Espace en temps réel',
    title: 'Restez connecté à l\'actualité spatiale',
    desc: 'Regardez l\'ISS passer au-dessus de vous, suivez l\'activité de notre Soleil et ne manquez aucun décollage. Astroshare agrège toutes les données en temps réel pour vous tenir informé.',
    points: [
      'Position ISS, CSS et Starlink en direct',
      'Suivi de tout objet par ID NORAD',
      'Indices Kp, vents solaires et aurores boréales',
      'Calendrier complet des lancements spatiaux',
    ],
    image: '/images/features/3.png',
    reverse: false,
  },
]

// ── Additional features list ──────────────────────────
const EXTRA = [
  'Viseur polaire numérique',
  'Calculateur astronomique',
  'Image du jour NASA (APOD)',
  'Carte de pollution lumineuse',
  'Journal d\'observation',
  'Ressources pédagogiques',
  'Carte du ciel interactive',
  'Éclipses & conjonctions planétaires',
  'Mode nuit',
  'Widgets personnalisables',
  'Lieux d\'observation favoris',
  'Statistiques & succès d\'observation',
]

export const Features = () => (
  <section className="features" id="fonctionnalités">

    {/* ── Header ───────────────────────────────────── */}
    <div className="features-head">
      <span className="section-label">Fonctionnalités</span>
      <h2>Conçu pour les passionnés.</h2>
      <p>
        Astroshare réunit dans une seule application gratuite tout ce dont vous avez besoin
        pour observer le ciel — du débutant curieux à l'astronome confirmé.
      </p>
    </div>

    {/* ── 3 pillars ────────────────────────────────── */}
    <div className="pillars">
      {PILLARS.map(p => (
        <div key={p.num} className="pillar">
          <span className="pillar-num">{p.num}</span>
          <p className="pillar-title">{p.title}</p>
          <p className="pillar-desc">{p.desc}</p>
        </div>
      ))}
    </div>

    {/* ── Spotlights ───────────────────────────────── */}
    <div className="spotlights">
      {SPOTLIGHTS.map(s => (
        <div key={s.label} className={`spotlight${s.reverse ? ' reversed' : ''}`}>
          <div className="spotlight-text">
            <span className="section-label">{s.label}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <ul className="spotlight-points">
              {s.points.map(pt => (
                <li key={pt}>
                  <span className="point-dot" />
                  {pt}
                </li>
              ))}
            </ul>
          </div>
          <div className="spotlight-visual">
            <img src={s.image} alt={s.title} loading="lazy" />
          </div>
        </div>
      ))}
    </div>

    {/* ── More features ────────────────────────────── */}
    <div className="extra-features">
      <span className="section-label">Et bien plus encore</span>
      <div className="extra-tags">
        {EXTRA.map(f => <span key={f} className="extra-tag">{f}</span>)}
      </div>
    </div>

  </section>
)
