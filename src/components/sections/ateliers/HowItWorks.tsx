import '../../../styles/components/sections/ateliers/howItWorks.scss'

const STEPS = [
  {
    n: '01',
    title: 'Prise de contact',
    text: 'Vous décrivez votre classe, vos objectifs et la période souhaitée.',
  },
  {
    n: '02',
    title: 'Un programme sur mesure',
    text: "J'adapte le contenu au niveau des élèves et à votre projet pédagogique.",
  },
  {
    n: '03',
    title: "L'atelier",
    text: "Séance animée en classe, avec du matériel d'observation et des supports pour prolonger.",
  },
]

export const HowItWorks = () => (
  <section className="how-it-works">
    <div className="page-container">
      <div className="how-grid">
        <h2>Comment ça se passe</h2>
        <div className="steps">
          {STEPS.map((s) => (
            <div className="step" key={s.n}>
              <span className="step-num">{s.n}</span>
              <div className="step-text">
                <span className="step-title">{s.title}</span>
                <p>{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default HowItWorks
