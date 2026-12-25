---
title: "Knephas"
summary: "Une aventure à énigmes en 3D : vous êtes mort, neuf dieux vous ont abandonné, et il faut les convaincre un par un."
role: "Je le développe seul : l’histoire, les énigmes, les règles du jeu et les niveaux générés par script."
---

## Le jeu

Knephas est une aventure à énigmes en 3D, pour un joueur, faite avec Godot. On se réveille dans l’au-delà sans se souvenir de son nom. Pour revivre, il faut retrouver les sanctuaires de neuf dieux chats et réussir l’épreuve de chacun. Aucune ne se joue comme la précédente : porter une flamme dans le noir, suivre une piste, traverser un lac gelé, résoudre une énigme.

On avance avec une petite lanterne. Elle éclaire le chemin, mais elle attire aussi les Creux, des âmes qui ont échoué et ne savent plus qui elles sont. On ne les combat pas, on les évite.

Le premier chapitre se joue du début à la fin, en vingt minutes environ. Les huit autres épreuves restent à construire. L’histoire se passe dans le monde d’Aelurion, mon autre jeu, du côté des morts.

## Des règles qu’on peut tester seules

Les règles du jeu sont écrites à part de l’affichage. Une énigme sait si elle est résolue sans avoir besoin d’une porte, d’un son ou d’une caméra. On peut donc la vérifier en une fraction de seconde, sans lancer le jeu ni marcher jusqu’à elle.

L’histoire avance de la même façon, avec de petits repères : ceci a été vu, cela a été ouvert. Le décor lit ces repères et s’adapte.

## Des niveaux écrits, pas posés à la main

Les niveaux sont générés par des scripts, avec un tirage fixé à l’avance : le même script donne toujours le même décor. Si je change une ligne, je vois exactement ce qui bouge. Avec un décor posé à la souris, la moindre retouche se perd dans des milliers de lignes.

J’ai aussi fait un essai de tissu simulé, pour des étoffes qui pendent et réagissent au passage.

Le jeu est un prototype. Je ne montre pas encore son code.
