---
title: "Toolbox"
summary: "Une boîte à outils en ligne de commande : créer un projet, ranger mes fichiers, sauvegarder mon travail."
role: "J’ai tout fait : chaque commande, l’installation et la tâche du dimanche."
---

## Des gestes refaits trop souvent

Toolbox est un ensemble de petites commandes que j’ai écrites pour mon ordinateur sous Linux. Chacune remplace une corvée que je faisais à la main, et s’utilise en une ligne dans le terminal.

Créer un projet au bon endroit avec les bons fichiers, voir où en sont tous mes dépôts, mettre à l’abri le travail pas encore envoyé, ranger les téléchargements : à force de refaire ces gestes, j’en ai fait des commandes. Elles sont écrites en Bash et en Python, et rangées dans un dépôt avec leur script d’installation.

## Déplacer sans peur

Un script qui déplace des fichiers fait peur, et c’est normal. J’écris donc un plan, une ligne par déplacement. La commande montre ce qu’elle ferait et s’arrête là. Il faut lui demander d’agir. Elle refuse si la destination existe déjà ou si un programme travaille dans le dossier. Chaque action est notée dans un journal, qu’on peut rejouer à l’envers.

Supprimer n’existe pas vraiment non plus : le fichier va dans une corbeille datée.

## Ce qui n’existe que sur ce PC

Du code pas encore envoyé, une modification en cours, un essai mis de côté : si le disque lâche, c’est perdu. Une commande parcourt mes dépôts, repère seulement ce qui n’existe nulle part ailleurs et l’enregistre dans un dépôt privé. Les fichiers de travail ne sont jamais modifiés, et les secrets sont laissés de côté.

## Sans y penser

Chaque dimanche soir, le système lance seul l’inventaire, la sauvegarde et le rangement. Une sauvegarde qui dépend de ma mémoire finirait par ne plus être faite.
