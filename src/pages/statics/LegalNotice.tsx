import '../../styles/pages/statics/legalNotice.scss';

const tocItems = [
  { id: 'editeur', label: "Éditeur du site" },
  { id: 'publication', label: 'Directeur de la publication' },
  { id: 'hebergement', label: 'Hébergement' },
  { id: 'propriete', label: 'Propriété intellectuelle' },
  { id: 'donnees', label: 'Données personnelles & cookies' },
  { id: 'responsabilite', label: 'Limitation de responsabilité' },
  { id: 'droit', label: 'Droit applicable' },
  { id: 'contact', label: 'Contact' },
];

const lastUpdated = '24/11/2026';

export const MentionsLegales = () => {
  return (
    <div id="mentions-legales" className="static-page">
      <header className="mentions-legales-hero">
        <p className="mentions-legales-kicker">Informations légales</p>
        <h1>Mentions légales</h1>
        <p className="mentions-legales-meta">Dernière mise à jour : {lastUpdated}</p>
        <nav className="mentions-legales-toc" aria-label="Sommaire">
          <p className="mentions-legales-toc-title">Sommaire</p>
          <ul className="mentions-legales-toc-list">
            {tocItems.map((item) => (
              <li key={item.id} className="mentions-legales-toc-item">
                <a className="mentions-legales-toc-link" href={`#${item.id}`}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mentions-legales-content">
        <section id="editeur" className="mentions-legales-section">
          <h2>1. Éditeur du site</h2>
          <p>
            Le site <strong>astroshare.fr</strong>, ainsi que l'application mobile <strong>Astroshare</strong> et
            l'espace communautaire <strong>community.astroshare.fr</strong>, sont édités par :
          </p>
          <p>
            <strong>Enzo Avagliano</strong>, entreprise individuelle, immatriculée au RCS d'Aix-en-Provence
            sous le n° 891 226 573, dont le siège social est situé 36 rue Mignet, 13100 Aix-en-Provence.
          </p>
          <p>
            Contact : <a href="mailto:contact@astroshare.fr">contact@astroshare.fr</a>
          </p>
        </section>

        <section id="publication" className="mentions-legales-section">
          <h2>2. Directeur de la publication</h2>
          <p>
            <strong>Enzo Avagliano</strong>, en qualité d'éditeur du site.
          </p>
        </section>

        <section id="hebergement" className="mentions-legales-section">
          <h2>3. Hébergement</h2>
          <p>
            Ce site est hébergé par IONOS SARL, société à responsabilité limitée (SARL), dont le siège
            social est situé au 7 place de la Gare, 57200 Sarreguemines, France, immatriculée au Registre
            du Commerce et des Sociétés de Sarreguemines sous le numéro 431 303 775.
          </p>
          <p>Téléphone : 09 70 80 89 11</p>
        </section>

        <section id="propriete" className="mentions-legales-section">
          <h2>4. Propriété intellectuelle</h2>
          <p>
            L'ensemble des éléments présents sur astroshare.fr, l'application Astroshare et
            community.astroshare.fr (textes, marques, logos, illustrations, interfaces, code source,
            etc.) est protégé par le droit de la propriété intellectuelle et demeure la propriété
            d'Enzo Avagliano ou de ses ayants droit, sauf mention contraire.
          </p>
          <p>
            Les images proposées par la communauté sur community.astroshare.fr restent la propriété
            de leur auteur, qui en accorde l'usage sous licence Creative Commons CC BY 4.0 au moment
            du dépôt — voir les conditions détaillées sur la page de dépôt d'images.
          </p>
          <p>
            Toute reproduction ou représentation, totale ou partielle, de ces éléments sans
            autorisation est interdite.
          </p>
        </section>

        <section id="donnees" className="mentions-legales-section">
          <h2>5. Données personnelles &amp; cookies</h2>
          <p>
            Le traitement des données personnelles collectées sur astroshare.fr, l'application
            Astroshare et community.astroshare.fr est détaillé dans notre{' '}
            <a href="/politique-confidentialite.html">Politique de confidentialité</a>.
          </p>
          <p>
            community.astroshare.fr ne dépose aucun cookie ni outil de suivi. L'e-mail collecté lors
            d'un dépôt d'image sert uniquement à informer son auteur du traitement de sa proposition
            et n'est ni affiché publiquement ni transmis à un tiers.
          </p>
        </section>

        <section id="responsabilite" className="mentions-legales-section">
          <h2>6. Limitation de responsabilité</h2>
          <p>
            Enzo Avagliano s'efforce d'assurer l'exactitude des informations diffusées sur ses sites
            et applications, sans garantie d'exhaustivité ni d'absence d'erreur. L'utilisation des
            données astronomiques fournies se fait sous la responsabilité de l'utilisateur ;
            Astroshare ne saurait être tenu responsable d'une décision prise sur leur seul fondement
            (notamment en matière d'observation solaire, voir les avertissements de sécurité dédiés
            dans l'application).
          </p>
        </section>

        <section id="droit" className="mentions-legales-section">
          <h2>7. Droit applicable</h2>
          <p>
            Les présentes mentions légales sont soumises au droit français. Tout litige relève, à
            défaut de résolution amiable, des tribunaux compétents du ressort du Tribunal de Commerce
            d'Aix-en-Provence.
          </p>
        </section>

        <section id="contact" className="mentions-legales-section">
          <h2>8. Contact</h2>
          <p>
            Pour toute question relative à ce site ou à ces mentions légales :{' '}
            <a href="mailto:contact@astroshare.fr">contact@astroshare.fr</a>
          </p>
        </section>
      </main>

      <footer className="mentions-legales-footer">
        <hr className="mentions-legales-divider" />
        <p className="mentions-legales-meta">
          Éditeur : Enzo Avagliano – 36 rue Mignet, 13100 Aix-en-Provence – RCS Aix-en-Provence : 891
          226 573
        </p>
      </footer>
    </div>
  );
};

export default MentionsLegales;
