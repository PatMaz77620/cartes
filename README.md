# Mes cartes

Portefeuille de cartes de fidélité, sans publicité, utilisable hors connexion.

- Aucune carte n'est stockée dans ce dépôt : elles restent sur l'appareil (stockage du navigateur). Ne jamais y déposer de sauvegarde `mes-cartes.json`.
- Installation sur iPhone : ouvrir la page dans Safari, Partager, « Sur l'écran d'accueil ».
- À chaque modification d'un fichier de `vendor/`, changer le nom `cartes-v2` dans `sw.js`.

Bibliothèques incluses : bwip-js (MIT), ZXing (Apache 2.0), Tesseract.js (Apache 2.0), police Figtree (OFL).

À chaque publication, augmenter `V` dans `index.html` : l'appli ouverte se met alors à jour seule.
