# Softbridge Technologies — Site web

Site vitrine statique (HTML/CSS/JS) pour **Softbridge Technologies** (Bukavu, RDC).

## Contenu
- `index.html` — page principale
- `site-config.js` — **source de vérité** (coordonnées, services, formations, témoignages)
- `assets/` — logo, photo du fondateur et icônes PWA (`icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`)
- `manifest.json` — manifeste PWA (nom, couleurs, icônes, raccourcis)
- `service-worker.js` — mise en cache hors ligne et installation
- `robots.txt` / `sitemap.xml` — SEO de base

## Mise à jour
Modifiez principalement `site-config.js` pour mettre à jour les informations (téléphones, WhatsApp, e-mail, horaires, formations, témoignages, produits).

## Publication
Ouvrez `index.html` dans un navigateur, ou déployez le dossier sur un hébergement statique (GitHub Pages, Netlify, etc.).

## PWA (installation sur téléphone)
L'installation (`beforeinstallprompt`, service worker) nécessite une adresse **HTTPS** (ou `localhost` en test) : le bouton flottant **« Télécharger l'application »** reste visible en permanence pendant le défilement de la page (en plus du bouton dans le héros).
- **Android / PC** : le clic appelle directement `deferredPrompt.prompt()` (fenêtre native « Installer l'application Softbridge ? »), sans passer par les instructions manuelles.
- **iPhone / iPad (iOS)** : Apple interdit à un site web de déclencher lui-même l'ajout à l'écran d'accueil (pas de `beforeinstallprompt`). Le bouton s'adapte automatiquement (« ➕ Ajouter à l'écran d'accueil ») et ouvre un guide visuel en 2 gestes : **Partager** (en bas de Safari) → **Sur l'écran d'accueil** (➕) → **Ajouter**. L'icône `apple-touch-icon.png` et `apple-mobile-web-app-capable` font ensuite s'ouvrir le site en plein écran comme une application.
Pour mettre à jour le cache après une modification du site, incrémentez `CACHE_NAME` dans `service-worker.js`.
