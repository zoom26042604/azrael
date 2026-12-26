---
title: "Plazzo"
summary: "Une agence immobilière fictive : le réseau de ses treize sites et son application web."
role: "À deux, projet de fin de Bachelor 2. J’ai fait toute l’infrastructure : le réseau, le tunnel, les droits et le plan de sauvegarde. Mon binôme a écrit l’application."
---

## Le réseau

Plazzo est une agence immobilière inventée pour le projet. Le siège est à Toulouse, avec une trentaine de postes, et douze agences de cinq postes s’y rattachent. Chacune est prévue avec un tunnel chiffré vers le siège, pour travailler comme si tout le monde était dans le même bâtiment.

Sur la maquette, j’ai monté le siège et une agence, chacun avec son pare-feu pfSense, et vérifié que le tunnel tient. Les onze autres se règlent de la même façon, avec leurs propres adresses : le plan est écrit.

## Les droits

Il y a cinq pôles, et un tableau dit pour chacun ce qu’il peut lire, modifier ou ignorer. Je l’ai écrit avant de toucher aux serveurs. Tout ce qui n’est pas autorisé est refusé.

Le site public est isolé dans une zone à part. La base de données reste à l’intérieur, et un seul chemin est ouvert entre les deux.

## Le plan de sauvegarde

Le plan fixe deux nombres : perdre au plus une journée de travail, et repartir en moins de quatre heures. Il prévoit pour cela une copie chaque nuit, une copie complète le dimanche et une copie hors du bâtiment. Ce plan n’a pas été mis en service.

## L’application

Mon binôme a écrit l’outil de l’agence : une API pour les biens, les offres et les mandats, un site avec une carte, des analyses en Python sur les prix et les annonces les plus vues. Avoir les deux côtés dans le même projet aide à comprendre ce que les développeurs demandent au réseau, et l’inverse.
