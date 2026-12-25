---
title: "Plazzo"
summary: "Une agence immobilière fictive : le réseau de ses treize sites et son application web."
role: "À deux, projet de fin de Bachelor 2."
---

## Treize sites, un seul réseau

Le siège est à Toulouse et douze agences s’y rattachent. Une agence compte environ cinq postes, le siège une trentaine. Chaque agence est prévue avec un tunnel chiffré vers le siège, pour travailler comme si tout le monde était dans le même bâtiment. Sur la maquette, nous avons monté le siège et une agence, et vérifié que le tunnel tient.

## Qui a le droit de voir quoi

Il y a cinq pôles, et un tableau dit pour chacun ce qu’il peut lire, modifier ou ignorer. Ce tableau a été écrit avant de toucher aux serveurs. Les droits suivent une règle simple : on donne le minimum, et on ajoute si le besoin est réel.

Le serveur web, visible du dehors, est isolé du réseau interne. La base de données, elle, reste à l’intérieur.

## Et l’application

Le même projet comprend l’outil de l’agence : une API pour les biens, les offres et les mandats, un site avec une carte, et des analyses de données en Python. Faire les deux côtés aide à comprendre ce que les développeurs demandent au réseau, et l’inverse.
