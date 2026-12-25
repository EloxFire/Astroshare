import { useSearchParams } from 'react-router'

// Détecte la provenance d'une visite via ?utm_source=... (ex: l'outil Cosmos).
// Ne stocke rien pour l'instant : à brancher sur un futur tracking (analytics,
// attribution billetterie...) une fois la solution choisie.
export const useReferralSource = () => {
  const [searchParams] = useSearchParams()
  return searchParams.get('utm_source')
}
