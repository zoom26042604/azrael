---
title: "Chapitre et Cassoulet"
summary: "Un logiciel pour ranger, chercher et lire des romans et des mangas."
role: "J’ai tout développé : les fenêtres, la recherche, les filtres et la lecture du fichier de livres."
---

## Le logiciel

C’est un programme Java avec des fenêtres, pour gérer des romans et des mangas. On cherche un livre par mot, par genre ou par statut, on ouvre sa fiche et on lit ses chapitres.

## La lecture du fichier

Les livres sont rangés dans un fichier JSON. D’habitude, une bibliothèque de code s’en charge. Ici, je l’ai lu à la main : trouver les guillemets, les virgules, savoir où un livre finit et où le suivant commence. C’est long, et on comprend ensuite pourquoi ces outils existent.

Chaque erreur a son propre type, comme « livre introuvable » ou « fichier illisible », pour afficher un message précis. Les filtres se combinent : un genre, puis un statut, puis un mot.
