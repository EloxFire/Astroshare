export interface EventFormatStep {
  time: string
  title: string
  text: string
}

export interface EventFormatTag {
  label: string
  variant: 'yellow' | 'lavande' | 'soft'
}

export interface EventFormat {
  id: string
  title: string
  tags: EventFormatTag[]
  image: string
  imageAlt: string
  credit?: string
  summary: string
  comingSoon?: boolean
  description?: string[]
  programNote?: string
  steps?: EventFormatStep[]
}

export const EVENT_FORMATS: EventFormat[] = [
  {
    id: 'decouverte-ciel',
    title: 'Soirée découverte du ciel',
    tags: [{ label: 'Tout public', variant: 'lavande' }],
    image: '/images/events/poster-decouverte-ciel.jpg',
    imageAlt: 'Affiche de la Soirée découverte du ciel : la galaxie M51 et le logo Astroshare',
    summary: "Apprendre à lire le ciel à l'œil nu, puis observer au télescope la Lune, les planètes et le ciel profond selon la saison.",
    description: [
      "Le temps d'une soirée, je vous propose de lever les yeux et de découvrir le ciel au télescope : planètes, Lune, amas d'étoiles, nébuleuses… selon ce que la nuit nous offre. Aucune connaissance n'est nécessaire, la soirée est pensée pour les curieux comme pour les passionnés.",
    ],
    programNote: "Le programme peut évoluer d'une séance à l'autre selon la météo, le ciel du moment, l'actualité spatiale et vos envies : chaque soirée est un peu différente.",
    steps: [
      {
        time: '19h00',
        title: "Ouverture du site d'observation",
        text: 'Vous pouvez venir pique-niquer sur place.',
      },
      {
        time: '19h30',
        title: 'Début de la soirée',
        text: 'Accueil et consignes pour bien profiter de la séance.',
      },
      {
        time: '19h45',
        title: '1er contact',
        text: "Diaporama d'environ 45 minutes : ce que nous allons observer, et quelques clés pour comprendre le ciel.",
      },
      {
        time: '20h30',
        title: 'Plongée dans le cosmos !',
        text: "Observations au télescope, à l'oculaire, sur écran ou en projection commentée selon les séances.",
      },
      {
        time: '23h30',
        title: 'Conclusion',
        text: 'Derniers échanges et mot de la fin.',
      },
      {
        time: '23h45',
        title: 'Retour sur Terre...',
        text: 'Fin de la soirée découverte.',
      },
    ],
  },
  {
    id: 'bientot',
    title: 'De nouveaux formats prochainement',
    tags: [{ label: 'Bientôt', variant: 'soft' }],
    image: '/images/home/tool-space-weather.jpg',
    imageAlt: 'Le Soleil vu par la sonde Solar Orbiter',
    credit: 'ESA & NASA / Solar Orbiter',
    summary: "D'autres façons de découvrir le ciel arrivent : observation du Soleil, soirées thématiques, et plus encore.",
    comingSoon: true,
  },
]
