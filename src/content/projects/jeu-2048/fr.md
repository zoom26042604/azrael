---
title: "2048"
summary: "Le jeu des tuiles à additionner, avec un classement en ligne."
role: "J’ai tout développé : les règles, l’affichage, la sauvegarde de la partie et le classement."
---

## Le jeu

On pousse des tuiles, deux tuiles égales s’additionnent, et on essaie d’atteindre 2048. On joue au clavier ou au doigt. Le jeu tourne sur mon serveur : vous pouvez y jouer maintenant. Si vous fermez la page, la partie vous attend.

## Les déplacements

Pousser vers la gauche demande un peu de réflexion : serrer les tuiles, additionner les paires, ne pas additionner deux fois la même. Plutôt que d’écrire cette règle quatre fois, je l’ai écrite une fois. Pour les autres directions, le plateau est tourné, poussé à gauche, puis remis droit. Une erreur se corrige à un seul endroit.

Après chaque coup, une tuile apparaît : un 2 neuf fois sur dix, un 4 sinon.

## Le classement

Les scores sont enregistrés dans une petite base, un simple fichier. Le classement ne garde que le meilleur score de chacun, sinon un seul bon joueur remplirait la page. Il se met à jour tout seul quand quelqu’un termine une partie.
