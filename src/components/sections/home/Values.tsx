import '../../../styles/components/sections/values.scss'

const VALUES = [
  { n: '01', title: 'Accessible', text: "L'astronomie qui parle à tout le monde, petits et grands." },
  { n: '02', title: 'Fiable', text: 'Un savoir rigoureux, basé sur des données complètes et actualisées.' },
  { n: '03', title: 'Communautaire', text: 'Des passionnés qui partagent et observent ensemble.' },
  { n: '04', title: 'Scientifique', text: 'Des contenus exacts, sans approximation.' },
  { n: '05', title: 'Fédérateur', text: 'Un mouvement qui rassemble tout le monde sous le même ciel.' },
]

export const Values = () => (
  <section className="values">
    <div className="page-container">
      <h2>L'esprit Astroshare</h2>
      <div className="values-grid">
        {VALUES.map(v => (
          <div key={v.n} className="value">
            <span className="value-num">{v.n}</span>
            <span className="value-title">{v.title}</span>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)
