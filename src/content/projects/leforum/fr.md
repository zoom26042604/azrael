---
title: "LeForum"
summary: "Un forum complet en Go, écrit sans framework."
role: "À trois. J’ai fait 145 commits sur 202."
---

## Un vrai forum

Des sujets, des réponses, des catégories, des votes et des notifications. On crée un compte avec une adresse, ou on entre avec Google ou GitHub. Il y a un thème clair et un thème sombre, et le site se souvient du choix.

Nous étions trois, pendant un mois environ. Je suis le plus gros contributeur, avec 145 commits sur 202.

## Sans framework, exprès

En Go, la bibliothèque du langage suffit pour recevoir des demandes et remplir des pages. Nous sommes partis de là, avec seulement quelques paquets en plus, pour la base, les mots de passe et la connexion.

Le code est découpé en couches. La première reçoit la demande, la deuxième applique les règles, la troisième parle à MySQL. Avant d’arriver à la première, chaque demande traverse de petits filtres : qui êtes-vous, et avez-vous le droit ? Un nouvel écran réservé aux modérateurs se protège donc en une ligne.

## Garder la maison propre

Tout membre peut signaler un message. Les modérateurs voient la liste en attente et décident. L’administrateur, lui, gère les rôles et les catégories.

Il y a aussi un ménage invisible. Une connexion expirée ne doit pas rester dans la base : une tâche de fond les supprime toutes les heures, pendant que le serveur continue de répondre. C’est peu de code, et un bon exemple de ce que Go fait bien : plusieurs choses à la fois.
