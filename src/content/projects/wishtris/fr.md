---
title: "Wishtris"
summary: "Un jeu de briques qui tombent, dans une fenêtre JavaFX."
role: "J’ai tout développé : le plateau, les pièces, la boucle de jeu, le score et l’affichage."
---

## Le jeu

Des briques tombent sur un plateau de dix cases sur vingt. On les tourne, on les range, et une ligne pleine disparaît en rapportant des points. Le tout dans une fenêtre JavaFX, avec le score sur le côté.

## Chacun son travail

Le plateau sait une chose : une pièce tient-elle à cet endroit ? La boucle de jeu, elle, fait descendre la pièce toutes les demi-secondes et pose la question. L’affichage ne décide de rien, il dessine ce que dit le plateau. Une fabrique tire la prochaine pièce au hasard parmi les formes.

J’y ai réutilisé ce modèle, vu dans mes exercices Java. Avant chaque mouvement, on essaie la nouvelle position sans bouger. Si elle ne tient pas, il ne se passe rien, ce qui règle d’un coup les murs, le sol et les autres pièces.
