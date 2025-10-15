1️⃣ Problème initial

Le projet original avait des bugs :

CORS bloquant les requêtes (Access-Control-Allow-Origin)

URLs backend incorrectes (le frontend pointait vers le mauvais port ou chemin)

Dashboard et ajout d’utilisateur non fonctionnels

Conséquences : l’application ne pouvait pas récupérer les données, afficher les statistiques, ni ajouter un nouvel utilisateur.

2️⃣ Analyse

J’ai examiné les fichiers JS (ui.backend.js, ui.dashboard.js, ui.user.js) et constaté :

apiUrl était sur http://127.0.0.1:3000 alors que JSON Server devait être sur le port 3001

Les routes /stats et /users n’étaient pas accessibles à cause de CORS

J’ai vérifié le JSON Server et les fichiers db.json et routes.json

3️⃣ Solution appliquée

Mise à jour du backend

Lancer JSON Server sur le port correct :

json-server --watch api/db.json --routes api/routes.json --port 3001

Correction des URLs dans le frontend

Dans ui.backend.js, modifier apiUrl pour pointer vers http://127.0.0.1:3001

Vérification du CORS

En utilisant le port 3001 et JSON Server, CORS est géré automatiquement pour le frontend

Tests

Dashboard : affichage correct des statistiques

Ajout d’utilisateur : création fonctionnelle, données ajoutées à db.json

Captures d’écran

Avant/après correction pour montrer l’évolution

4️⃣ Résultat

Dashboard opérationnel

Liste des utilisateurs correctement affichée

Ajout d’un utilisateur fonctionnel

Projet prêt à être partagé sur GitHub
