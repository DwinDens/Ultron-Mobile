# ULTRON Mobile — prototype v0.1

Cette version est une interface PWA de démonstration. Elle n'est pas encore reliée à Claude, à une API IA ni à n8n : elle ne peut donc pas exécuter de vraies missions.

## Fichiers
- `index.html` : interface, champ texte, commande vocale navigateur si disponible, synthèse vocale, historique local.
- `manifest.json` : paramètres d'installation PWA.
- `sw.js` : cache hors ligne.
- `icon-192.png`, `icon-512.png` : icônes.

## Mise en ligne
Publier le contenu du dossier sur un hébergement HTTPS statique (par exemple GitHub Pages). Une fois l'URL HTTPS ouverte dans Safari sur iPhone :
1. bouton Partager
2. Ajouter à l'écran d'accueil
3. activer « Ouvrir comme app » si proposé
4. Ajouter.

## Limites importantes
- Le prototype ne se connecte pas à Claude. Un abonnement Claude Free ne comprend pas automatiquement un accès API Anthropic.
- Ne place aucune clé API dans le code côté navigateur.
- La reconnaissance vocale web varie selon les versions d'iOS/Safari. Si le bouton micro n'est pas pris en charge, utiliser la dictée du clavier iPhone.
- La synthèse vocale utilise les voix françaises disponibles sur l'appareil; la sélection d'une voix masculine dépend des voix iOS installées.
- Pour un service disponible 24/7, l'automatisation devra être hébergée sur un service cloud; un PC local éteint ne peut pas exécuter les workflows.
