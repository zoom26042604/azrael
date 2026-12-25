---
title: "Chapitre et Cassoulet"
summary: "Une bibliothèque de romans et de mangas, avec un nom bien de chez nous."
role: "J’ai tout développé : les fenêtres, la recherche, les filtres et la lecture du fichier de livres."
---

## La bibliothèque

C’est un programme Java avec des fenêtres, pour gérer des romans et des mangas. On cherche un livre par mot, par genre ou par statut, on ouvre sa fiche et on lit ses chapitres.

## Lire un fichier soi-même

Les livres sont rangés dans un fichier JSON. D’habitude, une bibliothèque de code s’en charge. Ici, je l’ai lu à la main : trouver les guillemets, les virgules, savoir où un livre finit et où le suivant commence. C’est long, et on comprend ensuite pourquoi ces outils existent.

Les erreurs ont chacune leur nom. « Livre introuvable » et « fichier illisible » ne se règlent pas de la même façon, et le message affiché peut enfin aider. Les filtres, eux, se combinent : un genre, puis un statut, puis un mot.
