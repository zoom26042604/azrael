---
title: "LeForum"
summary: "Un forum de discussion complet, avec comptes, catégories, votes et notifications, écrit en Go."
role: "J’ai développé l’inscription et la connexion, avec Google et GitHub, la partie serveur des sujets, l’espace d’administration et le thème sombre."
---

## Un vrai forum

LeForum est un site de discussion. On ouvre un sujet, les autres répondent et votent, et chacun est prévenu quand on lui parle.

Des sujets, des réponses, des catégories, des votes et des notifications. On crée un compte avec une adresse, ou on entre avec Google ou GitHub. Il y a un thème clair et un thème sombre, et le site se souvient du choix.

Nous étions trois, pendant un mois environ. J’en ai écrit la plus grande part.

## Sans framework, exprès

En Go, la bibliothèque du langage suffit pour recevoir des demandes et remplir des pages. Nous sommes partis de là, avec seulement quelques paquets en plus, pour la base, les mots de passe et la connexion.

Le code est découpé en couches. La première reçoit la demande, la deuxième applique les règles, la troisième parle à MySQL. Avant d’arriver à la première, chaque demande traverse de petits filtres : qui êtes-vous, et avez-vous le droit ? Un nouvel écran réservé aux modérateurs se protège donc en une ligne.

## Garder la maison propre

Tout membre peut signaler un message. Les modérateurs voient la liste en attente et décident. L’administrateur, lui, gère les rôles et les catégories.

Il y a aussi un ménage invisible. Une connexion expirée ne doit pas rester dans la base : une tâche de fond les supprime toutes les heures, pendant que le serveur continue de répondre. C’est peu de code, et un bon exemple de ce que Go fait bien : plusieurs choses à la fois.
