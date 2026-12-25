---
title: "Asteria"
summary: "Un site pour jouer au jeu de rôle à distance : ses personnages, ses parties et une table en ligne."
role: "Je m’occupe de l’infrastructure : architecture, choix de l’hébergeur, budget. Sur le site, j’ai développé la barre de navigation, l’accueil, les pages de connexion, de compte et de tables, et leur version mobile."
---

## Le projet

Asteria est une plateforme pour jouer au jeu de rôle sur table à distance. On découvre l’univers sur le site, on crée son compte, on prépare ses personnages, puis on rejoint une table où la partie se joue avec les autres.

C’est un projet YDAYS : une équipe d’étudiants de plusieurs métiers, avec du temps pris sur l’année. Il a commencé en septembre 2025 et continue. J’y ai deux casquettes : l’infrastructure, et une bonne part du site.

## Décider avant de louer

Avant de louer quoi que ce soit, j’ai écrit l’architecture visée, comparé des hébergeurs, chiffré le budget et étudié le nom de domaine. Ces documents sont lus par des gens qui ne sont pas techniciens. Un mot comme « conteneur » ne les aide pas. Un schéma, un prix et une autre solution possible, si.

Chaque grande décision est notée avec sa raison. Six mois plus tard, quand quelqu’un demande pourquoi, la réponse existe, et on ne rejoue pas la discussion.

## Le site

Je l’ai développé avec Angular. Les pages publiques sont préparées à l’avance : elles s’affichent vite et les moteurs de recherche les lisent sans effort. Les pages qui dépendent du joueur, elles, sont construites dans son navigateur. Choisir page par page évite de payer partout le prix de la solution la plus lourde.

## Le cœur du jeu

La première API a été écrite avec Express. L’équipe construit maintenant un service de jeu en Java, où les règles sont isolées de tout le reste. Elles ne lisent même pas l’heure du système : on la leur donne. Un test peut donc rejouer exactement la même partie. Cette partie a été commencée par un coéquipier, et j’y ai surtout appris.
