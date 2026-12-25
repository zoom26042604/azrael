---
title: "GoskBot"
summary: "Un bot pour serveur Discord : il raconte des blagues et organise des sondages."
role: "J’ai tout développé : l’aiguilleur de commandes, les blagues et les sondages."
---

## Ce qu’il sait faire

GoskBot est un bot Discord. Il répond quand on vérifie qu’il est là, donne la liste de ses commandes et raconte des blagues prises sur un service en ligne. Il lance aussi des sondages : on écrit une question et deux à cinq réponses, il pose les numéros sous le message et chacun vote d’un clic.

## Ajouter sans modifier

Chaque commande est une classe à part, avec un nom et une action. Un aiguilleur lit le premier mot du message et appelle la bonne. Ajouter une commande revient à écrire une classe et à l’inscrire dans la liste, sans toucher aux autres. C’est le modèle « Commande », vu en cours et appliqué pour de vrai.

Le jeton secret du bot reste dans un fichier qui n’est jamais envoyé sur Git. Quelqu’un qui l’aurait pourrait parler à la place du bot.
