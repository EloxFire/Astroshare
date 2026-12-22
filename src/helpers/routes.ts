export const routes = {
  home: {
    path: '/',
    label: 'L\'application',
    navbarVisible: true,
    sections: {
      features: '/#fonctionnalites',
    }
  },
  about: {
    path: '/a-propos',
    label: 'À propos',
    navbarVisible: false,
    sections: {}
  },
  events: {
    path: '/evenements',
    label: 'Évènements',
    navbarVisible: true,
    sections: {
      billetterie: '/evenements#billetterie',
    }
  },
  pricing: {
    path: '/tarifs',
    label: 'Tarifs',
    navbarVisible: true,
    sections: {}
  },
  school_workshops: {
    path: '/ateliers-scolaires',
    label: 'Ateliers scolaires',
    navbarVisible: true,
    sections: {}
  },
  community: {
    path: '/communaute',
    label: 'Communauté',
    navbarVisible: true,
    sections: {}
  },
  contact: {
    path: '/contact',
    label: 'Contact',
    navbarVisible: false,
    sections: {}
  },
  cgv: {
    path: '/cgv',
    label: 'CGV',
    navbarVisible: false,
    sections: {}
  },
  privacy: {
    path: '/politique-de-confidentialite',
    label: 'Politique de confidentialité',
    navbarVisible: false,
    sections: {}
  },
  playstore: {
    path: 'https://play.google.com/store/apps/details?id=fr.eavagliano.astroshare',
    label: 'Play Store',
    navbarVisible: false,
    sections: {}
  },
  appstore: {
    path: 'https://apps.apple.com/fr/app/astroshare/id6737229342',
    label: 'App Store',
    navbarVisible: false,
    sections: {}
  },
  systemstatus: {
    path: 'https://monitor.enzoavagliano.fr/status/astroshare',
    label: 'État des services',
    navbarVisible: false,
    sections: {}
  },
  roadmap: {
    path: 'https://wekan.enzoavagliano.fr/b/XXye857PD2CoHnP2J/astroshare',
    label: 'Feuille de route',
    navbarVisible: false,
    sections: {}
  },
  legalNotice: {
    path: '/mentions-legales',
    label: 'Mentions légales',
    navbarVisible: false,
    sections: {}
  }
}
