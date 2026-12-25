---
title: "PokeTeammates"
summary: "Une analyse de données pour trouver la meilleure équipe de six Pokémon."
role: "J’ai écrit les six carnets d’analyse : nettoyage des données, statistiques, types, forces, faiblesses et choix de l’équipe."
---

## La question

PokeTeammates est un projet d’analyse de données. On part des chiffres de chaque Pokémon, on les étudie, et un programme finit par proposer une équipe de six qui se complètent.

Quelle est la meilleure équipe de six Pokémon ? Prendre les six plus forts ne marche pas : s’ils craignent tous l’eau, un seul adversaire suffit. Il faut des forces et des faiblesses qui se complètent, et cela se calcule.

Un coéquipier a récupéré les données depuis un service en ligne. Une autre personne de l’équipe a ensuite cherché des équipes par génération et avec un type imposé. J’ai écrit les six carnets d’analyse entre les deux.

## Un carnet, une étape

Nettoyer, décrire, regarder les types, les forces au combat, les faiblesses, puis choisir. Chaque carnet pose une question et enregistre son résultat. On peut donc reprendre au quatrième sans relancer les trois premiers.

## Donner une note

Chaque Pokémon reçoit une note : la force brute compte pour quarante pour cent, la défense pour un quart, et d’autres critères pour le reste. Puis l’équipe se construit un membre à la fois. À chaque tour, le programme regarde ce qui manque et prend celui qui aide le plus.

Cette méthode est rapide, mais elle ne revient jamais sur un choix. Rien ne garantit donc que l’équipe trouvée soit la meilleure de toutes.
