---
title: "Survival Island"
summary: "Tenir trente jours sur une île déserte, sans quitter le terminal."
role: "J’ai développé les règles du jeu : les jauges, les actions, les événements et la sauvegarde. J’ai aussi écrit les tests et la documentation."
---

## Le jeu

Tout se passe dans le terminal. Chaque jour, on choisit : pêcher, chercher de l’eau, dormir ou explorer. Trois jauges, la faim, la soif et l’énergie, décident si on voit le lendemain. Au bout de trente jours, on a gagné.

## Les actions

Pêcher nourrit mais fatigue. Dormir repose, mais on se réveille avec faim et soif. Explorer coûte le plus cher, et c’est le seul moyen de tomber sur quelque chose. Il y a aussi des événements au hasard : la pluie calme la soif, un animal passe parfois et il faut fuir ou chasser, et on trouve de temps en temps de quoi tenir.

## Les tests

Les règles sont séparées de l’affichage. Une trentaine de tests vérifient donc le jeu sans que personne ne tape au clavier : une jauge ne dépasse jamais cent, la partie s’arrête quand il faut.
