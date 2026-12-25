---
title: "Village"
summary: "Un jeu de rôle en C++ : on choisit son héros, on s’équipe au village et on descend se battre à la mine."
role: "J’ai développé la fenêtre du jeu et ses écrans : le menu, le choix de la classe, la boutique avec son inventaire, la pause et la mine."
---

## Le jeu

Mon plus ancien projet d’école : un jeu en C++, avec une vraie fenêtre et des images. On choisit un guerrier, un mage ou un paladin. Au village, on se repose à l’auberge et on achète une arme, un bouclier ou une potion. Puis on descend à la mine.

Le nombre d’ennemis devait suivre la suite de Fibonacci. En réalité, une ligne mal placée le double à chaque fois : un, deux, quatre, huit. Le jeu est donc plus dur que prévu. Le mage, lui, esquive un coup sur cinq.

## Un écran à la fois

Menu, village, boutique, combat, pause : chaque écran est un état du jeu, avec ses images et ses touches. Un seul est actif, et il dit lequel vient ensuite. Sans cela, tout finit dans une énorme suite de conditions.

## L’erreur à ne pas refaire

J’avais copié toute la bibliothèque graphique dans le dépôt, plus de mille fichiers. Le projet devient lourd et on ne voit plus notre propre code. Aujourd’hui, je déclarerais une dépendance.
