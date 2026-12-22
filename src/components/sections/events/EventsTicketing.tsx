import '../../../styles/components/sections/events/eventsTicketing.scss'

const TicketIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
    <path d="M13 5v2" />
    <path d="M13 17v2" />
    <path d="M13 11v2" />
  </svg>
)

const LockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

export const EventsTicketing = () => (
  <section id="billetterie" className="events-ticketing">
    <div className="page-container">
      <div className="ticketing-head">
        <h2>Prochaines dates</h2>
        <span><LockIcon /> Réservation et paiement sécurisés par Billetweb</span>
      </div>

      <div className="ticketing-card">
        <img src="/images/events/billetweb-banner.jpg" alt="Bannière de la boutique Billetweb : Soirée découverte du ciel" />
        <div className="ticketing-widget">
          <div className="widget-icon"><TicketIcon /></div>
          <span className="widget-title">Widget de billetterie Billetweb</span>
          <p>
            Zone d'intégration du widget (iframe) : liste des prochaines dates, choix des
            tarifs et paiement, sans quitter le site.
          </p>
          <span className="widget-note">Pleine largeur · hauteur adaptée au contenu</span>
        </div>
      </div>
    </div>
  </section>
)

export default EventsTicketing
