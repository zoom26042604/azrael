---
title: "RedPandaFlow"
summary: "Des tableaux de tâches partagés, qui bougent en direct chez tout le monde."
role: "À deux. J’ai fait 94 commits sur 156 côté serveur, 86 sur 103 côté interface et 17 sur 20 pour l’infrastructure."
---

## Tout bouge en direct

Quand quelqu’un déplace une carte, les autres la voient bouger sans recharger la page. Les notifications arrivent de la même façon.

## Des règles à l’abri

Côté serveur, les règles du métier ne connaissent ni la base de données ni le web. On peut donc les tester seules. Côté infrastructure, deux réseaux séparés : l’API est la seule à toucher les deux, donc la base n’est jamais exposée.

## La connexion, mon plus gros morceau

Le jeton d’accès dure peu, et le navigateur le garde hors de portée du JavaScript. Celui qui le renouvelle change à chaque usage : si un ancien revient, c’est sans doute qu’il a été volé, et on le détecte. Les essais trop rapprochés sont ralentis.

## Ce qui manque

Avant chaque publication, les contrôles automatiques cherchent des secrets oubliés, compilent et lancent les tests. Il reste une limite : les tests couvrent la logique, pas encore l’API avec sa vraie base.
