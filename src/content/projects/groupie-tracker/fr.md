---
title: "Groupie Tracker"
summary: "Un site pour découvrir des groupes de musique : leurs membres, leurs albums et leurs concerts sur une carte."
role: "J’ai développé la recherche avec ses suggestions, les filtres, et une bonne part de la mise en page et de la navigation."
---

## Le site

Groupie Tracker est un site pour découvrir des groupes de musique à partir d’une source de données en ligne.

On cherche un groupe, on ouvre sa page et on voit ses membres, ses débuts, son premier album et ses concerts sur une carte. La page d’accueil tire dix artistes au hasard. La recherche propose des noms pendant qu’on écrit, et des filtres trient par date de création, premier album, nombre de membres ou lieu.

L’allure s’inspire de Spotify.

## Quatre sources à la fois

Les données viennent d’un service extérieur, découpé en quatre : artistes, lieux, dates, et ce qui les relie. Les demander l’une après l’autre ferait attendre quatre fois. Le serveur les demande donc en même temps et continue quand la dernière est arrivée. Si l’une échoue, l’erreur remonte au lieu de laisser une page à moitié vide.

C’est là que j’ai appris à interroger une API et à remplir des pages depuis un serveur. La même année, j’ai repris Go pour LeForum, avec une base et des comptes.
