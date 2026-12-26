---
title: "Asteria"
summary: "Un site pour jouer au jeu de rôle à distance : ses personnages, ses parties et une table en ligne."
role: "Je m’occupe de l’infrastructure : architecture, choix de l’hébergeur, budget. Sur le site, j’ai développé la barre de navigation, l’accueil, les pages de connexion, de compte et de tables, et leur version mobile."
---

## Le projet

Asteria est une plateforme pour jouer au jeu de rôle sur table à distance. On découvre l’univers sur le site, on crée son compte, on prépare ses personnages, puis on rejoint une table où la partie se joue avec les autres.

C’est un projet YDAYS : une équipe d’étudiants de plusieurs métiers, avec du temps pris sur l’année. Il a commencé en septembre 2025 et continue. Je m’y occupe de l’infrastructure et d’une bonne partie du site.

## L’infrastructure

Avant de louer quoi que ce soit, j’ai écrit l’architecture visée, comparé des hébergeurs, chiffré le budget et étudié le nom de domaine. Ces documents sont lus par des gens qui ne sont pas techniciens. J’évite donc les mots comme « conteneur », et je mets plutôt un schéma, un prix et une autre solution possible.

Chaque grande décision est notée avec sa raison. Si quelqu’un demande pourquoi six mois plus tard, on peut retrouver la réponse.

## Le site

Je l’ai développé avec Angular. Les pages publiques sont préparées à l’avance : elles s’affichent vite et les moteurs de recherche les lisent sans effort. Les pages qui dépendent du joueur sont construites dans son navigateur. On choisit donc page par page.

## Le serveur de jeu

La première API a été écrite avec Express. L’équipe construit maintenant un service de jeu en Java, où les règles sont isolées de tout le reste. Même l’heure leur est donnée de l’extérieur, ce qui permet à un test de rejouer exactement la même partie. Cette partie a été commencée par un coéquipier, et j’y ai surtout appris.
