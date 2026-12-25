---
title: "Yggdrasil"
summary: "Une idée d’application pour les lecteurs : retrouver qui est qui dans un roman, sans se gâcher la suite. Projet arrêté."
role: "J’ai développé les comptes et la connexion, l’espace d’administration, la base de données et l’environnement Docker."
---

## L’idée

On reprend un gros roman après trois mois et on ne sait plus qui est qui. Chercher sur Internet, c’est se faire gâcher la fin. L’idée : on indique le dernier chapitre lu, et l’application ne montre que les personnages et les événements déjà rencontrés.

## Ce qui existe

Le projet s’est arrêté avant d’être fini, et ce filtre est resté une idée. Ce qui existe, c’est le socle : les comptes, les rôles, un profil, un espace d’administration et des pages fermées à ceux qui n’y ont pas droit. J’y ai aussi mis en place un environnement Docker identique pour tout le monde.

Les formulaires sont vérifiés deux fois avec la même règle, écrite une seule fois. Dans le navigateur, pour aider la personne. Sur le serveur, parce qu’on ne peut pas faire confiance à ce qui en vient.
