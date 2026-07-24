// Central content source so copy stays in one place and components stay dumb.

export const CONTACT = {
  phone: '+237 6 90 00 00 00',
  phoneHref: 'tel:+237690000000',
  whatsapp: 'https://wa.me/237690000000',
  email: 'contact@pleingaz.com',
  address: 'Zone Industrielle Bassa, Douala, Cameroun',
}

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Produits', href: '#produits' },
  { label: 'Commander', href: '#commander' },
  { label: 'Réseau', href: '#reseau' },
  { label: 'Actualités', href: '#actualites' },
  { label: 'Contact', href: '#contact' },
]

export const FEATURES = [
  {
    icon: 'shield',
    title: 'Bouteilles certifiées',
    text: 'Chaque bouteille est contrôlée, pesée et scellée. La sécurité de votre foyer avant tout.',
  },
  {
    icon: 'clock',
    title: 'Livraison express',
    text: 'Commandez et soyez livré le jour même dans nos zones couvertes, 7j/7.',
  },
  {
    icon: 'flame',
    title: 'Toujours pleines',
    text: 'Notre promesse : un remplissage au poids exact, sans mauvaise surprise.',
  },
  {
    icon: 'leaf',
    title: 'Énergie propre',
    text: 'Le GPL, une énergie plus propre et économique pour cuisiner au quotidien.',
  },
]

export const PRODUCTS = [
  {
    tone: 'red',
    name: 'Bouteille 6 kg',
    tag: 'Domestique',
    price: 'dès 6 500 FCFA',
    text: 'Format compact idéal pour les petits foyers, étudiants et cuisines d’appoint.',
    specs: ['Recharge rapide', 'Facile à transporter', 'Détendeur compatible'],
  },
  {
    tone: 'crimson',
    name: 'Bouteille 12,5 kg',
    tag: 'Le plus vendu',
    price: 'dès 11 000 FCFA',
    text: 'La référence des familles : autonomie longue durée pour tous vos repas.',
    specs: ['Grande autonomie', 'Meilleur rapport qualité/prix', 'Disponible partout'],
    featured: true,
  },
  {
    tone: 'amber',
    name: 'Bouteille 38 kg',
    tag: 'Pro & Restauration',
    price: 'sur devis',
    text: 'Pensée pour les restaurants, boulangeries et professionnels exigeants.',
    specs: ['Haut débit', 'Usage intensif', 'Contrat de fourniture'],
  },
  {
    tone: 'slate',
    name: 'Accessoires & détendeurs',
    tag: 'Équipement',
    price: 'dès 2 000 FCFA',
    text: 'Détendeurs, tuyaux certifiés et réchauds sélectionnés pour votre sécurité.',
    specs: ['Pièces homologuées', 'Garantie constructeur', 'Conseils d’experts'],
  },
]

export const STEPS = [
  {
    step: '01',
    icon: 'phone',
    title: 'Commandez',
    text: 'Par téléphone, WhatsApp ou via le formulaire en ligne, en moins de deux minutes.',
  },
  {
    step: '02',
    icon: 'truck',
    title: 'Nous livrons',
    text: 'Un livreur Pleingaz apporte votre bouteille pleine directement à votre porte.',
  },
  {
    step: '03',
    icon: 'flame',
    title: 'Vous cuisinez',
    text: 'On récupère votre bouteille vide et vous profitez d’une énergie sûre et fiable.',
  },
]

export const STATS = [
  { value: '+1,2M', label: 'Bouteilles en circulation' },
  { value: '+3 500', label: 'Points de vente partenaires' },
  { value: '48', label: 'Villes desservies' },
  { value: '99%', label: 'Livraisons dans les délais' },
]

export const NEWS = [
  {
    date: '18 Juil. 2026',
    category: 'Réseau',
    title: 'Pleingaz ouvre 40 nouveaux points de vente dans l’Ouest',
    excerpt:
      'Notre réseau de proximité s’étend pour rapprocher le gaz des ménages, avec des délais de livraison encore réduits.',
  },
  {
    date: '02 Juil. 2026',
    category: 'Sécurité',
    title: 'Campagne de sensibilisation aux bons gestes gaz',
    excerpt:
      'Des équipes Pleingaz sillonnent les quartiers pour rappeler les règles simples d’une utilisation sûre du gaz.',
  },
  {
    date: '20 Juin 2026',
    category: 'Engagement',
    title: 'Un programme de consigne pour des bouteilles plus sûres',
    excerpt:
      'Nous renforçons le contrôle et la traçabilité de chaque bouteille pour garantir des recharges toujours pleines.',
  },
]

export const REGIONS = [
  'Douala',
  'Yaoundé',
  'Bafoussam',
  'Bamenda',
  'Garoua',
  'Bertoua',
  'Kribi',
  'Ngaoundéré',
]

export const FOOTER_LINKS = {
  Entreprise: [
    { label: 'Qui sommes-nous', href: '#accueil' },
    { label: 'Nos engagements', href: '#pourquoi' },
    { label: 'Réseau de distribution', href: '#reseau' },
    { label: 'Carrières', href: '#contact' },
  ],
  Produits: [
    { label: 'Bouteille 6 kg', href: '#produits' },
    { label: 'Bouteille 12,5 kg', href: '#produits' },
    { label: 'Bouteille 38 kg', href: '#produits' },
    { label: 'Accessoires', href: '#produits' },
  ],
  Aide: [
    { label: 'Commander du gaz', href: '#commander' },
    { label: 'Devenir revendeur', href: '#contact' },
    { label: 'Sécurité & conseils', href: '#actualites' },
    { label: 'Nous contacter', href: '#contact' },
  ],
}
