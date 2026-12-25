---
title: "RedPandaFlow"
summary: "Des tableaux de tâches partagés, qui bougent en direct chez tout le monde."
role: "À deux. J’ai fait 94 commits sur 156 côté serveur, 86 sur 103 côté interface et 17 sur 20 pour l’infrastructure."
---

Quand quelqu’un déplace une carte, les autres la voient bouger sans recharger la page.

Côté serveur, les règles du métier ne connaissent ni la base de données ni le web. Côté infrastructure, il y a deux réseaux Docker : seul le serveur touche les deux, donc la base n’est jamais exposée.

J’ai passé du temps sur la connexion. Le jeton d’accès dure quinze minutes et le navigateur le garde hors de portée du JavaScript. Celui qui le renouvelle change à chaque usage : si un ancien revient, c’est qu’il a été volé, et on le détecte.

Avant chaque publication, les contrôles automatiques cherchent des secrets oubliés, compilent et lancent les tests. Il reste une limite : les tests couvrent la logique, pas encore l’API avec sa vraie base.
