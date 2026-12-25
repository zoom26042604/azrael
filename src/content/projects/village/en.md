---
title: "Village"
summary: "A role-playing game in C++: pick a hero, gear up in the village and go down to fight in the mine."
role: "I built the game window and its screens: the menu, the class choice, the shop with its inventory, the pause and the mine."
---

## The game

My oldest school project: a game in C++, with a real window and pictures. You choose a warrior, a mage or a paladin. In the village, you rest at the inn and buy a weapon, a shield or a potion. Then you go down the mine.

The number of enemies was meant to follow the Fibonacci sequence. In fact, one misplaced line doubles it each time: one, two, four, eight. So the game is harder than planned. The mage dodges one blow in five.

## One screen at a time

Menu, village, shop, fight, pause: each screen is a state of the game, with its pictures and keys. Only one is active, and it says which comes next. Without that, everything ends up in one huge chain of conditions.

## The mistake not to repeat

I had copied the whole graphics library into the repository, more than a thousand files. The project gets heavy and our own code disappears in it. Today I would declare a dependency.
