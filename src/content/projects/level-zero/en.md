---
title: "Level Zero"
summary: "A role-playing game in the terminal: pick a hero, leave the village, fight and gear up."
role: "I built the items: the weapons, the potions and the inventory, with their documentation."
---

## The game

A role-playing game played in a terminal. You choose a warrior, a mage or a paladin, start from a village with its inn, merchant and mine, fight and gear up. The course’s aim was to practise object-oriented programming as a group, with design patterns chosen for a reason.

## My part: what you carry

I mostly made the items: weapons, potions and the inventory. The first classes repeated themselves from one weapon to the next. So I moved the way to attack and the way to defend into separate pieces. A sword, a staff or a shield is then an object that carries its way to act. The fight no longer needs to know which weapon it is.

Potions follow the same idea. A factory gives the small, medium or large one, and the effect is described apart. A new kind of potion does not require touching the others.

I also wrote the documentation for this part, so the others could use it without reading all the code.
