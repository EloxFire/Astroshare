import { useEffect, useRef, useState } from 'react'
import { Ticket, Lock } from 'lucide-react'
import { billetwebConfig } from '../../../helpers/billetweb'
import '../../../styles/components/sections/events/eventsTicketing.scss'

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
          <span><Lock size={18} /> Réservation et paiement sécurisés par Billetweb</span>
        </div>

        <div className="ticketing-card">
          {billetwebConfig.shopUrl && (
            <div
              ref={containerRef}
              className="widget-container"
              style={{ display: showPlaceholder ? 'none' : 'block' }}
            />
          )}

          {showPlaceholder && (
            <div className="ticketing-widget">
              <div className="widget-icon"><Ticket size={30} strokeWidth={1.75} /></div>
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
