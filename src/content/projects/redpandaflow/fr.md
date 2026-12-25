---
title: "RedPandaFlow"
summary: "Des tableaux de tâches partagés, qui bougent en direct chez tout le monde."
role: "J’ai développé la connexion, les espaces de travail et leurs invitations, la recherche, les notifications et la mise à jour en direct, côté serveur et côté écran. J’ai aussi fait l’essentiel de l’infrastructure."
---

## Le projet

RedPandaFlow est un tableau de tâches partagé, dans l’esprit de Trello. Une équipe a un espace de travail, avec des tableaux, des colonnes et des cartes. Une carte porte une description, une liste à cocher, des étiquettes, des commentaires et des personnes. On peut chercher, archiver et relire l’activité.

Le plus intéressant est ce qui se passe à plusieurs. Quand quelqu’un déplace une carte, elle bouge aussi chez les autres, sans recharger la page. On voit qui est présent, et les notifications arrivent par le même chemin : une connexion qui reste ouverte entre le navigateur et le serveur, avec SignalR.

## Les règles d’abord

Le serveur est découpé en quatre parties. Au centre, les règles du métier ne connaissent ni la base de données ni le web. Autour, une partie décrit ce qu’on peut demander, une autre parle à PostgreSQL, la dernière reçoit les demandes. Je peux donc tester une règle sans lancer de base, et changer un outil sans réécrire le reste.

## La connexion, mon plus gros morceau

Le jeton d’accès dure quinze minutes. Celui qui le renouvelle dure sept jours et change à chaque usage. Si un ancien jeton réapparaît, c’est sans doute qu’il a été volé : on le repère et on refuse. Les deux sont rangés dans des cookies que le JavaScript de la page ne peut pas lire. Au-delà de cinq essais par minute, le serveur fait patienter.

## Livrer sans surprise

Une seule commande lance l’ensemble. Il y a deux réseaux séparés : l’API est la seule à toucher les deux, donc la base n’est jamais exposée. Elle démarre aussi après la base, et pas avant, grâce à un contrôle de santé.

À chaque envoi de code, des contrôles cherchent un secret oublié, compilent, testent, puis publient l’image. Des scripts sauvegardent et restaurent la base.

Il reste deux limites. Les tests couvrent la logique, pas encore l’API avec sa vraie base. Et la mise en ligne se fait encore à la main.
