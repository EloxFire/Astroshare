// Intégration du widget Billetweb pour la section "Prochaines dates" des Évènements.
// Lien "shop_frame" + script export.js fournis par Billetweb (back-office > Partager ma
// billetterie > Widget) : export.js transforme ce lien en iframe au chargement de la page.
// Tant que shopUrl est vide, le placeholder reste affiché.
export const billetwebConfig = {
  shopUrl: 'https://www.billetweb.fr/shop.php?event=soiree-decouverte-du-ciel',
  shopId: 'soiree-decouverte-du-ciel',
  exportScriptSrc: 'https://www.billetweb.fr/js/export.js',
  initialHeight: 600,
}
