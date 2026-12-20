import '../../../styles/components/sections/ateliers/ateliersActivities.scss'

export const AteliersActivities = () => (
  <section className="ateliers-activities">
    <div className="page-container">
      <div className="activities-head">
        <h2>Ce qu'on peut faire ensemble</h2>
        <span>À composer selon votre projet et le niveau des élèves</span>
      </div>

      <div className="activities-grid">
        <article className="activity-card card-slideshow">
          <span className="card-num">01</span>
          <img
            src="/images/ateliers/activity-classroom.jpg"
            alt="Diaporama Astroshare sur le système solaire projeté en classe"
          />
          <div className="card-text">
            <h3>Diaporamas thématiques</h3>
            <p>
              Une séance autour d'un thème précis, par exemple le système solaire, avec des
              images et des échanges adaptés à la classe.
            </p>
          </div>
        </article>

        <article className="activity-card card-craft">
          <div className="card-text">
            <span className="card-num">02</span>
            <h3>Ateliers manuels</h3>
            <p>Fabriquer pour comprendre : cartes du ciel, fusées en papier, et d'autres créations.</p>
          </div>
          <img
            src="/images/ateliers/activity-craft.jpg"
            alt="Maquette en relief de la constellation de Cassiopée réalisée en classe"
          />
        </article>

        <article className="activity-card card-observation">
          <img
            src="/images/ateliers/activity-telescope.jpg"
            alt="Télescope pointé vers un ciel étoilé, guidé par un laser vert"
          />
          <div className="card-overlay" />
          <span className="card-num">03</span>
          <div className="card-text">
            <h3>Observations de jour et de nuit</h3>
            <p>Le Soleil en toute sécurité avec des filtres adaptés, ou le ciel étoilé au télescope.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
)

export default AteliersActivities
