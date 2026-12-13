
---

## 9. `docs/DESCRIPTION_PROJET.md`

```markdown
# Description du projet

## Objectif

Fournir un **composant carrousel d'images** réutilisable, léger et accessible, utilisable sur n'importe quelle page web statique.

## Public visé

- Développeurs cherchant un carrousel **sans dépendance** (pas de jQuery, pas de librairie externe).
- Projets nécessitant une **conformité d'accessibilité** (WCAG 2.2.2 en particulier).
- Sites vitrines, portfolios, blogs.

## Points forts

- **Zéro dépendance** : HTML + CSS + JS natifs.
- **Accessibilité** : navigation clavier, `aria-*`, `prefers-reduced-motion`, pause contrôlée.
- **Responsive** : adapté du mobile au desktop.
- **Performance** : `loading="lazy"`, `decoding="async"`, aucune image superflue chargée.
- **Maintenance** : configuration centralisée dans un seul fichier.

## Limites connues

- Les images sont chargées depuis une source externe (picsum.photos) à titre de démonstration. En production, remplacez-les par des images locales ou hébergées sur votre CDN.
- Les textes `alt` fournis sont génériques : à adapter aux images réelles.
- Pas de support natif pour les vidéos ou contenus mixtes (hors périmètre actuel).