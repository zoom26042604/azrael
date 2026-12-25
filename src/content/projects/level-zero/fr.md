---
title: "Level Zero"
summary: "Un jeu de rôle dans le terminal : on choisit son héros, on part du village, on se bat et on s’équipe."
role: "J’ai développé les objets : les armes, les potions et l’inventaire, avec leur documentation."
---

## Le jeu

Un jeu de rôle qui se joue dans un terminal. On choisit un guerrier, un mage ou un paladin, on part d’un village avec son auberge, son marchand et sa mine, on se bat et on s’équipe. Le but du cours était de pratiquer la programmation objet à plusieurs, avec des modèles de conception choisis pour une raison.

## Ma partie : ce qu’on porte

J’ai surtout fait les objets : les armes, les potions et l’inventaire. Les premières classes se répétaient d’une arme à l’autre. J’ai donc sorti la manière d’attaquer et celle de se défendre dans des morceaux à part. Une épée, un bâton ou un bouclier est alors un objet qui porte sa façon d’agir. Le combat n’a plus besoin de savoir de quelle arme il s’agit.

Les potions suivent la même idée. Une fabrique donne la petite, la moyenne ou la grande, et l’effet est décrit à part. Une potion d’un nouveau genre ne demande pas de toucher aux autres.

J’ai aussi écrit la documentation de cette partie, pour que les autres puissent s’en servir sans relire tout le code.
