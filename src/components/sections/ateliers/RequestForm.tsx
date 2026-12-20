import '../../../styles/components/sections/ateliers/requestForm.scss'

const PinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export const RequestForm = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Merci pour votre demande ! Je reviens vers vous rapidement.');
  };

  return (
    <section id="demander-un-atelier" className="request-form">
      <div className="page-container">
        <div className="form-card">
          <div className="form-intro">
            <h2>Demander un atelier</h2>
            <p>
              Décrivez votre projet, je reviens vers vous rapidement avec une proposition
              adaptée.
            </p>
            <div className="location-row">
              <PinIcon />
              Basé à Aix-en-Provence · Interventions dans toute la région PACA
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="ateliers-nom">Nom</label>
                <input id="ateliers-nom" name="nom" type="text" placeholder="Prénom Nom" required />
              </div>
              <div className="form-field">
                <label htmlFor="ateliers-email">E-mail</label>
                <input id="ateliers-email" name="email" type="email" placeholder="vous@ecole.fr" required />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="ateliers-etablissement">Établissement</label>
              <input id="ateliers-etablissement" name="etablissement" type="text" placeholder="Nom et ville" required />
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="ateliers-niveau">Niveau</label>
                <select id="ateliers-niveau" name="niveau" defaultValue="">
                  <option value="" disabled>Choisir</option>
                  <option value="primaire">Primaire</option>
                  <option value="college">Collège</option>
                  <option value="lycee">Lycée</option>
                  <option value="autre">Autre structure</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="ateliers-eleves">Nombre d'élèves</label>
                <input id="ateliers-eleves" name="eleves" type="number" min={1} placeholder="25" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="ateliers-projet">Votre projet</label>
              <textarea
                id="ateliers-projet"
                name="projet"
                rows={4}
                placeholder="Période souhaitée, thème, contraintes…"
              />
            </div>

            <button type="submit">Envoyer la demande</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RequestForm
