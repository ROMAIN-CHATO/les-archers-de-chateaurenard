# Les Archers de Châteaurenard — site web

Version pour la branche principale `main`, compatible avec l'action GitHub existante « Mise à jour du site ».

## Installation (une seule fois)

1. Sur [GitHub — importer vers main](https://github.com/lesarchersdechateaurenard/lesarchersdechateaurenard.github.io/upload/main), envoyer le ZIP intact, sans le décompresser, sous son nom exact `archers-chateaurenard-site-mis-a-jour.zip`. Il remplace l'ancienne archive.
2. Enregistrer directement sur `main` (Commit changes).
3. Dans [Actions → Mise à jour du site](https://github.com/lesarchersdechateaurenard/lesarchersdechateaurenard.github.io/actions/workflows/deployer.yml), lancer Run workflow sur la branche `main`, puis attendre la fin de l'exécution.
4. Vérifier la publication du site : https://lesarchersdechateaurenard.github.io/. La configuration de publication GitHub Pages ou Cloudflare Pages doit viser `main`. Si GitHub Pages ne redéploie pas après le commit de l'action, un enregistrement de contenu depuis Pages CMS sur `main` permettra de déclencher un nouveau déploiement.

L'archive conserve le workflow d'extraction existant : elle ne contient pas de fichiers `.github/workflows`.

## Gestion quotidienne

Ouvrir [Pages CMS sur main](https://app.pagescms.org/github/lesarchersdechateaurenard/lesarchersdechateaurenard.github.io/main).
Les 14 pages du club, les actualités, concours, PDF, menus et réglages d'apparence sont reliés au CMS. Les modifications courantes s'enregistrent directement dans `main`.

**Attention : ne pas relancer cette archive après avoir modifié le contenu via le CMS.** L'action d'extraction remplacerait les fichiers inclus par leur version du 22 décembre 2026. Pour les modifications quotidiennes, utiliser uniquement le CMS.

Les noms des dirigeants, coordonnées, tarifs, créneaux, photos et PDF restent à renseigner avec les informations vérifiées du club.

## Inscriptions

Le formulaire demeure non connecté à un service de réception. Ne pas l'utiliser pour recueillir de vraies inscriptions avant d'avoir configuré et testé un service de réception et confirmé les règles de protection des données. Le script historique est dans `apps-script/Code.gs`. La configuration se trouve dans `assets/js/inscriptions.js`.
