---
title: "LeForum"
summary: "Un forum de discussion complet, avec comptes, catégories, votes et notifications, écrit en Go."
role: "J’ai développé l’inscription et la connexion, avec Google et GitHub, la partie serveur des sujets, l’espace d’administration et le thème sombre."
---

## Le forum

LeForum est un site de discussion. On ouvre un sujet, les autres répondent et votent, et chacun est prévenu quand on lui parle.

On crée un compte avec une adresse, ou on entre avec Google ou GitHub. Il y a un thème clair et un thème sombre, et le site se souvient du choix.

Nous étions trois, pendant un mois environ. J’en ai écrit la plus grande part.

## Le serveur en Go

En Go, la bibliothèque du langage suffit pour recevoir des demandes et remplir des pages. Nous sommes partis de là, avec seulement quelques paquets en plus, pour la base, les mots de passe et la connexion.

Le code est découpé en couches. La première reçoit la demande, la deuxième applique les règles, la troisième parle à MySQL. Avant d’arriver à la première, chaque demande passe par de petits filtres qui vérifient la connexion et les droits. Un nouvel écran réservé aux modérateurs se protège donc en une ligne.

## La modération et le nettoyage

Tout membre peut signaler un message. Les modérateurs voient la liste en attente et décident. L’administrateur gère les rôles et les catégories.

Une tâche de fond supprime aussi les connexions expirées toutes les heures, pendant que le serveur continue de répondre. Go rend ça simple à écrire.
