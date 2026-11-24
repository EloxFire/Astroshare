export interface FeatureCard {
  id: number
  title: string
  desc: string
}

export const featureCards: FeatureCard[] = [
  { id: 1,  title: "Météo en direct",           desc: "Prévisions locales heure par heure, optimisées pour l'astronomie" },
  { id: 2,  title: "Calendrier lunaire",         desc: "Suivez l'évolution de la Lune jour après jour" },
  { id: 3,  title: "Météo solaire & aurores",    desc: "Indices Kp, vents solaires et prévisions d'aurores boréales" },
  { id: 4,  title: "Calculateur astronomique",   desc: "Focale, rapport f/d, grossissement, éclipses et conjonctions" },
  { id: 5,  title: "Suivi de satellites",        desc: "ISS, CSS, Starlink et tout objet avec un ID NORAD" },
  { id: 6,  title: "Image du jour NASA",         desc: "Une photo spectaculaire de l'espace chaque matin" },
  { id: 7,  title: "Catalogue d'objets",         desc: "110 000+ étoiles et 14 000+ galaxies, nébuleuses et amas" },
  { id: 8,  title: "Viseur polaire",             desc: "Alignez précisément votre monture pour des photos réussies" },
  { id: 9,  title: "Planétarium",                desc: "Carte du ciel en temps réel depuis votre position" },
  { id: 10, title: "Planificateur",              desc: "Programmez vos sessions et gérez vos checklists" },
  { id: 11, title: "Journal d'observation",      desc: "Statistiques détaillées, succès et historique de vos nuits" },
  { id: 12, title: "Calendrier des lancements",  desc: "Ne manquez aucun décollage de fusée" },
]
