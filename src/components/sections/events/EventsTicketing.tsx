import { useEffect, useRef, useState } from 'react'
import { billetwebConfig } from '../../../helpers/billetweb'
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

type WidgetStatus = 'disabled' | 'pending' | 'loaded' | 'fallback'

const WIDGET_TIMEOUT_MS = 8000

export const EventsTicketing = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<WidgetStatus>(billetwebConfig.shopUrl ? 'pending' : 'disabled')

  useEffect(() => {
    if (!billetwebConfig.shopUrl || !containerRef.current) return

    const container = containerRef.current
    let settled = false
    const settle = (next: WidgetStatus) => {
      if (settled) return
      settled = true
      setStatus(next)
    }

    // export.js scanne la page au chargement et remplace ce lien par un iframe
    // pointant vers la boutique (voir data-src).
    const link = document.createElement('a')
    link.title = 'Vente de billets en ligne'
    link.href = billetwebConfig.shopUrl
    link.className = 'shop_frame'
    link.target = '_blank'
    link.rel = 'noopener'
    link.dataset.src = billetwebConfig.shopUrl
    link.dataset.maxWidth = '100%'
    link.dataset.initialHeight = String(billetwebConfig.initialHeight)
    link.dataset.scrolling = 'no'
    link.dataset.id = billetwebConfig.shopId
    link.dataset.resize = '1'
    link.textContent = 'Vente de billets en ligne'
    container.appendChild(link)

    // On ne peut pas lire le contenu de l'iframe (cross-origin) : on détecte seulement
    // qu'export.js a bien transformé le lien, pas que la boutique s'affiche correctement
    // derrière (ex: boutique encore privée). Un contrôle visuel reste nécessaire après
    // la mise en public.
    const observer = new MutationObserver(() => {
      if (container.querySelector('iframe')) settle('loaded')
    })
    observer.observe(container, { childList: true, subtree: true })

    const script = document.createElement('script')
    script.src = billetwebConfig.exportScriptSrc
    script.async = true
    script.onerror = () => settle('fallback')
    document.body.appendChild(script)

    const timeout = window.setTimeout(() => settle('fallback'), WIDGET_TIMEOUT_MS)

    return () => {
      observer.disconnect()
      window.clearTimeout(timeout)
      script.remove()
      container.replaceChildren()
    }
  }, [])

  const showPlaceholder = status !== 'loaded'

  return (
    <section id="billetterie" className="events-ticketing">
      <div className="page-container">
        <div className="ticketing-head">
          <h2>Prochaines dates</h2>
          <span><LockIcon /> Réservation et paiement sécurisés par Billetweb</span>
        </div>

        <div className="ticketing-card">
          <img src="/images/events/billetweb-banner.jpg" alt="Bannière de la boutique Billetweb : Soirée découverte du ciel" />

          {billetwebConfig.shopUrl && (
            <div
              ref={containerRef}
              className="widget-container"
              style={{ display: showPlaceholder ? 'none' : 'block' }}
            />
          )}

          {showPlaceholder && (
            <div className="ticketing-widget">
              <div className="widget-icon"><TicketIcon /></div>
              <span className="widget-title">Widget de billetterie Billetweb</span>
              <p>
                Zone d'intégration du widget : liste des prochaines dates, choix des
                tarifs et paiement, sans quitter le site.
              </p>
              <span className="widget-note">Pleine largeur · hauteur adaptée au contenu</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default EventsTicketing
