import type { Project, BlogArticle } from '../types'

export const projects: Project[] = [
  {
    id: '1',
    slug: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'Plateforme e-commerce complète avec panier, paiement et gestion des commandes.',
    longDescription: 'Une plateforme e-commerce moderne construite avec React et Node.js. Elle supporte des milliers de produits, des paiements sécurisés, et une administration complète.',
    image: '/images/project-ecommerce.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example/ecommerce',
    featured: true,
    date: '2025-12-01',
  },
  {
    id: '2',
    slug: 'task-management-app',
    title: 'Task Management App',
    description: 'Application de gestion de tâches collaborative en temps réel.',
    longDescription: 'Une application de gestion de projets inspirée de Trello avec glisser-déposer, notifications en temps réel et collaboration d\'équipe.',
    image: '/images/project-tasks.jpg',
    tags: ['Vue.js', 'Socket.io', 'Express', 'PostgreSQL'],
    liveUrl: 'https://example.com',
    featured: true,
    date: '2025-09-15',
  },
  {
    id: '3',
    slug: 'weather-dashboard',
    title: 'Weather Dashboard',
    description: 'Dashboard météo interactif avec prévisions sur 7 jours.',
    longDescription: 'Un tableau de bord météo élégant utilisant des API publiques pour afficher les prévisions, la qualité de l\'air et des alertes météo.',
    image: '/images/project-weather.jpg',
    tags: ['React', 'D3.js', 'OpenWeather API'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/example/weather',
    featured: false,
    date: '2025-06-20',
  },
  {
    id: '4',
    slug: 'portfolio-v2',
    title: 'Portfolio v2',
    description: 'Mon portfolio personnel version 2 avec Astro et architecture headless.',
    longDescription: 'Refonte complète de mon portfolio en utilisant Astro pour le frontend et une architecture headless avec Node.js en backend.',
    image: '/images/project-portfolio.jpg',
    tags: ['Astro', 'TypeScript', 'Node.js', 'MongoDB'],
    repoUrl: 'https://github.com/example/portfolio',
    featured: true,
    date: '2026-01-10',
  },
  {
    id: '5',
    slug: 'chat-app',
    title: 'Chat Application',
    description: 'Application de chat en temps réel avec chiffrement de bout en bout.',
    longDescription: 'Une application de messagerie instantanée sécurisée avec chiffrement de bout en bout, support des fichiers multimédia et appels vocaux.',
    image: '/images/project-chat.jpg',
    tags: ['React Native', 'WebRTC', 'Firebase'],
    featured: false,
    date: '2025-03-05',
  },
]

export const articles: BlogArticle[] = [
  {
    id: '1',
    slug: 'introduction-a-astro',
    title: 'Introduction à Astro : Le framework web moderne',
    excerpt: 'Découvrez pourquoi Astro révolutionne le développement web avec son approche zero JS par défaut.',
    content: `Astro est un framework web moderne qui se distingue par son approche unique : zéro JavaScript par défaut. Contrairement aux frameworks traditionnels qui envoient du JavaScript au navigateur, Astro génère du HTML statique et n'envoie que le JavaScript strictement nécessaire.

## Pourquoi Astro ?

Astro offre plusieurs avantages clés :

1. **Performance** : Sites plus rapides avec moins de JavaScript
2. **Flexibilité** : Support de multiples frameworks (React, Vue, Svelte)
3. **Simplicité** : Syntaxe proche du HTML standard

## Architecture headless

L'architecture headless sépare le frontend du backend, permettant une plus grande flexibilité et une meilleure maintenabilité.`,
    image: '/images/blog-astro.jpg',
    tags: ['Astro', 'Web', 'Tutorial'],
    publishedAt: '2026-01-15',
    readingTime: 5,
  },
  {
    id: '2',
    slug: 'typescript-avance',
    title: 'TypeScript Avancé : Les génériques en pratique',
    excerpt: 'Maîtrisez les génériques TypeScript pour écrire du code plus sûr et plus réutilisable.',
    content: `Les génériques sont l'un des concepts les plus puissants de TypeScript. Ils permettent de créer des composants réutilisables qui fonctionnent avec différents types.

## Comprendre les génériques

Un générique est comme une variable pour les types. Au lieu de définir un type spécifique, vous utilisez un paramètre de type.

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

## Cas d'utilisation avancés

Les génériques sont particulièrement utiles pour les collections, les promesses, et les patterns de conception.`,
    image: '/images/blog-typescript.jpg',
    tags: ['TypeScript', 'JavaScript', 'Programming'],
    publishedAt: '2025-11-20',
    readingTime: 8,
  },
  {
    id: '3',
    slug: 'optimisation-performance-web',
    title: 'Guide d\'optimisation des performances web',
    excerpt: 'Apprenez les techniques essentielles pour optimiser vos sites web et améliorer vos scores Lighthouse.',
    content: `L'optimisation des performances web est cruciale pour l'expérience utilisateur et le référencement. Voici un guide complet.

## Core Web Vitals

Les Core Web Vitals sont des métriques essentielles mesurées par Google :

- **LCP** (Largest Contentful Paint) : < 2.5s
- **FID** (First Input Delay) : < 100ms
- **CLS** (Cumulative Layout Shift) : < 0.1

## Techniques d'optimisation

1. Lazy loading des images
2. Code splitting
3. Mise en cache intelligente
4. Optimisation des polices`,
    image: '/images/blog-performance.jpg',
    tags: ['Performance', 'Web', 'SEO'],
    publishedAt: '2025-08-10',
    readingTime: 6,
  },
  {
    id: '4',
    slug: 'architecture-headless',
    title: 'Architecture Headless : Pourquoi et comment ?',
    excerpt: 'Comprendre les avantages de l\'architecture headless pour vos projets web modernes.',
    content: `L'architecture headless sépare le frontend (la "tête") du backend (le "corps"). Cette séparation offre une flexibilité sans précédent.

## Avantages

- **Indépendance technologique** : Choisissez la meilleure stack pour chaque couche
- **Scalabilité** : Chaque partie peut évoluer indépendamment
- **Multi-plateforme** : Un seul backend pour plusieurs frontends

## Mise en œuvre

Avec Astro en frontend et Node.js/Express en backend, vous obtenez une architecture moderne et performante.`,
    image: '/images/blog-headless.jpg',
    tags: ['Architecture', 'Backend', 'Frontend'],
    publishedAt: '2025-06-05',
    readingTime: 7,
  },
  {
    id: '5',
    slug: 'debuter-avec-mongodb',
    title: 'Débuter avec MongoDB et Node.js',
    excerpt: 'Guide pas à pas pour intégrer MongoDB dans vos applications Node.js.',
    content: `MongoDB est une base de données NoSQL orientée documents, parfaite pour les applications Node.js.

## Installation et configuration

\`\`\`bash
npm install mongodb mongoose
\`\`\`

## Modèles de données

Mongoose permet de définir des schémas structurés pour vos collections MongoDB.

\`\`\`javascript
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});
\`\`\`

## Bonnes pratiques

- Utilisez les index pour les performances
- Structurez vos données en fonction des requêtes
- Validez toujours les entrées`,
    image: '/images/blog-mongodb.jpg',
    tags: ['MongoDB', 'Node.js', 'Database'],
    publishedAt: '2025-04-18',
    readingTime: 10,
  },
]
