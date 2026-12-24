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
- **iPhone / iPad (iOS)** : il ne s'agit pas d'installer une application, mais d'**ajouter un raccourci du site à l'écran d'accueil**. Apple interdit à une page web de déclencher ce geste à la place de l'utilisateur (pas de `beforeinstallprompt`). Le bouton s'adapte automatiquement (« ➕ Ajouter à l'écran d'accueil ») et affiche directement l'option **« Sur l'écran d'accueil » (➕)** mise en évidence (« Touchez ici ») dans le menu Partager de Safari, suivie de « Ajouter ». Le raccourci porte le logo réel (`apple-touch-icon.png`) et le nom `Softbridge` (`apple-mobile-web-app-title`).
Pour mettre à jour le cache après une modification du site, incrémentez `CACHE_NAME` dans `service-worker.js`.
