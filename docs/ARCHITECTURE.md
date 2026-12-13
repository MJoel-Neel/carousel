# Architecture du projet

## Vue d'ensemble

Projet **statique** sans build step : trois fichiers suffisent.


index.html ← structure et sémantique
css/style.css ← mise en forme responsive et accessibilité visuelle
js/config.js ← données (images, options)
js/script.js ← logique (navigation, autoplay, swipe, clavier)




## Rôles des fichiers

| Fichier | Rôle |
|---------|------|
| `index.html` | Structure HTML sémantique, métadonnées SEO, point d'ancrage des scripts. |
| `css/style.css` | Mise en page, responsive (`aspect-ratio`, `clamp`), focus visible, `prefers-reduced-motion`. |
| `js/config.js` | Configuration centralisée (images + options). **Seul fichier à modifier pour personnaliser.** |
| `js/script.js` | IIFE auto-suffisante : construction du DOM, navigation, autoplay, accessibilité, swipe. |
| `assets/favicon.svg` | Icône du site (SVG, facilement remplaçable). |

## Flux d'exécution

1. Le navigateur charge `index.html`.
2. `css/style.css` définit l'apparence.
3. `js/config.js` expose `window.CAROUSEL_CONFIG`.
4. `js/script.js` :
   - lit la config,
   - génère les slides et les dots,
   - initialise la première slide,
   - démarre l'autoplay (sauf si `prefers-reduced-motion`).
5. Les interactions (clic, clavier, swipe) déclenchent `showSlide()`.

## Choix techniques notables

- **`translateX(-index * 100%)`** plutôt que des pixels fixes → responsive automatique.
- **`aspect-ratio`** → conservation du ratio sans calcul JS.
- **Pointer Events** → swipe souris **et** tactile avec un seul code.
- **`aria-live="polite"`** → annonce du changement de slide aux lecteurs d'écran sans interrompre.
- **IIFE + `'use strict'`** → isolation du scope, pas de fuite de variables globales.

## Évolutions possibles

- Charger les images depuis un JSON réel (avec `fetch`).
- Ajouter un support vidéo / légendes HTML.
- Extraire le composant en Web Component (`<image-carousel>`).