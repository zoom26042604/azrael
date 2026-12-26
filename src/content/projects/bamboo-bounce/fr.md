---
title: "Bamboo Bounce"
summary: "Un jeu où l’on saute de plateforme en plateforme, toujours plus haut."
role: "J’ai développé les plateformes, les ennemis, les coffres, le score et les menus, puis ajouté les animations et la musique."
---

## Le jeu

On saute de plateforme en plateforme, toujours plus haut, sans tomber. Certaines cassent, d’autres font rebondir très fort. Des ennemis volants gênent la montée, et des coffres plus ou moins rares donnent des bonus. Si on sort par la gauche, on revient par la droite. Le score compte la plus grande hauteur atteinte, et le meilleur est gardé.

C’est un projet Unity fait à deux.

## Les plateformes

Créer des plateformes sans arrêt finirait par ralentir le jeu. Celles qui sortent par le bas de l’écran sont donc reprises et replacées en haut, avec un nouveau tirage. Les ennemis fonctionnent pareil : un petit groupe attend, et on le réveille au besoin.

## L’organisation du code

Chaque comportement est séparé : bouger, rebondir, attaquer, faire défiler le décor. Un objet du jeu est un assemblage de ces morceaux. Les ennemis et les coffres sont décrits par des fiches : pour en ajouter un, on remplit une nouvelle fiche.

Le même jeu se joue au clavier, à la manette ou au doigt, et l’image garde ses proportions sur un écran large comme sur un téléphone.
