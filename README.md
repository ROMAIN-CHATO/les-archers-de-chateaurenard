# Les Archers de Châteaurenard — site web

Site statique compatible GitHub Pages.

## Mise en ligne
1. Décompresser l'archive.
2. Envoyer tous les fichiers et dossiers à la racine du dépôt GitHub.
3. Vérifier que GitHub Pages publie depuis la branche principale et le dossier `/ (root)`.

## À compléter par le club
- Ajouter le logo sous `assets/img/logo-club.png` et les photos.
- Compléter les coordonnées, horaires, tarifs, dirigeants et documents PDF.
- Ajouter les concours dans `content/concours.json`.
- Configurer le backend Apps Script avant d'annoncer le formulaire d'inscription comme opérationnel.
- Configurer Pages CMS avec le fichier `.pages.yml` après publication du site.

## Inscriptions
Le formulaire est une interface statique. La réception réelle nécessite un Google Sheet privé et le déploiement du script `apps-script/Code.gs`. Renseigner ensuite `INSCRIPTIONS_ENDPOINT` dans `assets/js/inscriptions.js`.
