---
title: "Plazzo"
summary: "Une agence immobilière fictive : le réseau de ses treize sites et son application web."
role: "À deux, projet de fin de Bachelor 2. J’étais surtout à l’infrastructure, mon binôme au code."
---

## Treize sites, un seul réseau

Plazzo est une agence immobilière inventée pour le projet. Le siège est à Toulouse, avec une trentaine de postes, et douze agences de cinq postes s’y rattachent. Chacune est prévue avec un tunnel chiffré vers le siège, pour travailler comme si tout le monde était dans le même bâtiment.

Sur la maquette, nous avons monté le siège et une agence, chacun avec son pare-feu pfSense, et vérifié que le tunnel tient. Les onze autres se règlent de la même façon, avec leurs propres adresses : le plan est écrit.

## Qui a le droit de voir quoi

Il y a cinq pôles, et un tableau dit pour chacun ce qu’il peut lire, modifier ou ignorer. Il a été écrit avant de toucher aux serveurs : discuter sur un tableau coûte moins cher que refaire un partage. Tout ce qui n’est pas autorisé est refusé.

Le site public est isolé dans une zone à part. La base de données reste à l’intérieur, et un seul chemin est ouvert entre les deux.

## Prévoir la panne

Le plan fixe deux nombres : perdre au plus une journée de travail, et repartir en moins de quatre heures. Tout le reste en découle, la copie chaque nuit, la copie complète le dimanche, la copie hors du bâtiment. Ce que je présente ici est le plan, pas une sauvegarde en service.

## Et l’application

Mon binôme a écrit l’outil de l’agence : une API pour les biens, les offres et les mandats, un site avec une carte, des analyses en Python sur les prix et les annonces les plus vues. Avoir les deux côtés dans le même projet aide à comprendre ce que les développeurs demandent au réseau, et l’inverse.
