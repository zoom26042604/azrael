---
title: "Bamboo Bounce"
summary: "A game where you jump from platform to platform, ever higher."
role: "I built the platforms, the enemies, the chests, the score and the menus, then added the animations and the music."
---

## The game

You jump from platform to platform, ever higher, without falling. Some break, others bounce you very high. Flying enemies get in the way, and chests, some rarer than others, give bonuses. Leave on the left and you come back on the right. The score counts the greatest height reached, and the best one is kept.

It is a Unity project made by two people.

## A tower that never ends

Creating platforms without stopping would end up slowing the game. Those that leave at the bottom of the screen are taken back and placed at the top, with a new draw. Enemies work the same way: a small group waits and is woken when needed.

## Small pieces

Each behaviour is separate: moving, bouncing, attacking, scrolling the scenery. An object in the game is an assembly of these pieces. Enemies and chests are described by sheets. Adding one means filling in a sheet, not writing code.

The same game plays with keyboard, gamepad or finger, and the picture keeps its proportions on a wide screen and on a phone.
