# Suivi 100 % Leonida

Application de fan gratuite pour suivre sa progression vers le 100 % : missions sans spoiler, notes, trophées PS5 / succès Xbox, compteurs et carte interactive avec repères.

Non affiliée à Rockstar Games ni à Take-Two Interactive.

## Mise en ligne (GitHub Pages, gratuit)

1. Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
2. Le site est publié à l'adresse `https://<votre-pseudo>.github.io/<nom-du-dépôt>/`.

## Langues

L'app s'affiche en français si le navigateur est en français, sinon en anglais. Le bouton en bas de page change de langue ; on peut aussi forcer avec `?lang=fr` ou `?lang=en` dans l'adresse.

## À personnaliser

- `mentions.html` : remplacez les passages entre crochets (nom ou pseudonyme, e-mail, date).
- `index.html` : collez votre lien Ko-fi / Tipeee dans `const DON=''` pour afficher le bouton « Soutenir le projet ».
- Après chaque modification, changez le numéro de cache dans `sw.js` (`suivi-gta6-v9` → `v10`) pour que les joueurs reçoivent la nouvelle version.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Application (interface et logique) |
| `data.js` | Missions, trophées, objectifs, objets de la carte |
| `basemap.js` | Fond de carte original |
| `en.js`, `en-data.js` | Version anglaise (interface et contenu) |
| `sw.js`, `manifest.webmanifest`, `icons/` | Installation sur téléphone et mode hors ligne |
| `mentions.html` | Mentions légales et confidentialité |

Hors de Claude, la progression est enregistrée dans le navigateur de chaque joueur ; le partage des repères et la moyenne des notes demanderont une base de données (Firebase ou Supabase, offres gratuites).
