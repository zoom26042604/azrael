---
title: "Instant Valorant"
summary: "Un site pour tenir sa collection de jeux vidéo, avec temps de jeu, niveaux et succès."
role: "J’ai développé la base du projet avec Docker, les comptes et les rôles, les jeux, la bibliothèque, les succès et l’espace d’administration."
---

## L’application

Instant Valorant est un site où chacun tient sa collection de jeux vidéo. Malgré son nom, il ne parle pas d’un seul jeu.

On range ses jeux dans une bibliothèque, avec le temps passé et la date d’ajout. On peut prendre un jeu du catalogue, qu’on n’ajoute qu’une fois, ou créer sa propre fiche. Chaque jeu a ses niveaux et ses succès, et le premier se débloque tout seul en l’ajoutant.

Deux rôles existent. Un joueur gère sa bibliothèque. Un administrateur gère aussi les jeux, les succès et les membres, mais ne peut pas supprimer son propre compte.

## Sans framework, et on le sent

Travailler sans framework oblige à écrire soi-même ce qu’on ne voit jamais. Quelle page répond à quelle adresse ? Qui est connecté ? A-t-il le droit d’être là ? L’application a un aiguillage pour les pages et un autre pour l’API, des contrôleurs qui font le travail et des vues qui affichent.

On comprend ensuite ce que les frameworks font à notre place, et pourquoi.

## La porte d’entrée

Les mots de passe ne sont jamais enregistrés, seulement une empreinte calculée avec Argon2id, lente à deviner. À la connexion, la session change de numéro : un numéro posé d’avance par quelqu’un d’autre ne sert plus à rien.

L’ensemble démarre avec Docker. nginx sert les images et les styles, PHP ne s’occupe que des pages, et PostgreSQL garde le reste.
