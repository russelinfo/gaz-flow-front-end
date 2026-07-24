# Pleingaz — Site vitrine

Site vitrine **production-ready** pour **Pleingaz** (« Bouteilles toujours pleines »),
un fournisseur de gaz domestique et professionnel.

Interface moderne, entièrement responsive (mobile / tablette / desktop), aux couleurs
de la marque : **rouge & blanc**.

## ✨ Points clés

- ⚛️ **React 18 + Vite** — build rapide et optimisé
- 🎨 **Tailwind CSS** — design system sur mesure (palette, ombres, animations)
- 📱 **Responsive** — pensé mobile-first, testé du mobile au grand écran
- 🌊 **Smooth scroll** + révélation au défilement (IntersectionObserver)
- 🖼️ **Illustrations SVG** nettes et scalables (bouteilles, flamme, carte)
- ✨ **Micro-animations SVG** au survol pour une interface vivante
- ♿ **Accessibilité** — HTML sémantique, `alt` descriptifs, focus visibles,
  `prefers-reduced-motion` respecté
- 🚀 **SEO** — meta description, Open Graph, favicon SVG

## 🧱 Sections

Navbar · Hero · Avantages · Gamme produits · Commander (3 étapes) ·
Chiffres clés · Réseau de distribution · Actualités · Contact / commande · Footer

## 🚀 Démarrage

```bash
npm install      # installer les dépendances
npm run dev      # serveur de développement (http://localhost:5173)
npm run build    # build de production dans /dist
npm run preview  # prévisualiser le build
npm run lint     # analyse ESLint
```

## 🗂️ Structure

```
src/
├── components/     # composants UI (Navbar, Hero, Products, …)
│   ├── icons.jsx   # jeu d'icônes SVG animées
│   ├── Flame.jsx   # flamme signature animée
│   └── GasBottle.jsx
├── data/site.js    # contenus centralisés (produits, actus, contact…)
├── hooks/          # useReveal (animation au scroll)
├── App.jsx
└── index.css       # base Tailwind + utilitaires
```

## 🎨 Personnalisation

- **Couleurs & animations** : `tailwind.config.js`
- **Contenus** (téléphone, e-mail, produits, actus) : `src/data/site.js`

> Les images photographiques sont des **placeholders** (`picsum.photos`) avec des
> `alt` descriptifs — à remplacer par les visuels officiels de Pleingaz.
