# TP Node.js – Création d’une API REST
Amal EL ADDAOU – GLSID

## Démarrage
Avec Node.js 14 ou supérieur, ouvrir un terminal dans le dossier tp-nodejs-api
et lancer `node server.js`. Ouvrir ensuite http://localhost:3000 dans un navigateur.
Aucun paquet externe à installer. Pour arrêter le serveur, utiliser Ctrl+C.

## Données
Le fichier posts.json contient les 100 publications de JSONPlaceholder.
Pour réinitialiser les données, arrêter le serveur puis exécuter `node seed.js`
avec une connexion Internet. Cette commande remplace les modifications locales.

## Tests
Dans VS Code, ouvrir api-tests.http avec l’extension REST Client.
Avec le serveur lancé et les données initiales, utiliser « Send Request » dans l’ordre.
Les deux premières requêtes affichent la liste et la publication 1.
La troisième crée la publication 101, la quatrième modifie la publication 1
et la dernière supprime la publication 101.
