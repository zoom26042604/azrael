---
title: "Capgeminimum"
summary: "Un baby-foot connecté : des capteurs comptent les buts, un site gère les joueurs, les tournois et le classement."
role: "J’étais à l’infrastructure : l’installation automatique du Raspberry Pi avec Ansible, le cluster Kubernetes et les trois paquets Helm."
---

## Un baby-foot qui compte

Capgeminimum transforme un baby-foot ordinaire en jeu connecté. La table compte les buts toute seule, et un site garde les joueurs, les matchs, les tournois et le classement. Nous l’avons construit en équipe pendant un hackathon.

Le sujet du hackathon : rendre un baby-foot intelligent. Deux capteurs à ultrasons surveillent les buts. Quand la balle passe devant, la distance mesurée chute d’un coup : c’est un but. Il faut ensuite ignorer le capteur presque deux secondes, sinon la même balle compte plusieurs fois. Le score s’affiche sur un petit écran.

Le site gère les joueurs, les tournois et un classement calculé comme aux échecs : battre plus fort que soi rapporte davantage. Un nouveau joueur part à mille points.

## Ma partie : ce qui fait tourner le tout

J’étais à l’infrastructure, avec un Raspberry Pi 5 à la place d’un serveur. Plutôt que de tout installer à la main, j’ai écrit un script Ansible : il met le système à jour, installe un Kubernetes léger, puis attend qu’il réponde vraiment avant de se dire fini.

Si la carte mémoire meurt, on en met une autre et on relance le script. Personne n’a besoin de se souvenir de ce que j’avais fait. L’adresse réelle de la machine reste hors du dépôt, qui ne contient qu’un exemple.

## Trois services, trois paquets

Chaque service a son propre paquet Helm. L’interface et l’API peuvent passer d’une à deux copies quand la charge monte. La base garde une seule copie et un disque à elle, parce que ses données doivent survivre à un redémarrage.

On peut donc changer l’interface sans toucher au reste, ce qui compte quand plusieurs personnes travaillent en même temps et contre la montre.
