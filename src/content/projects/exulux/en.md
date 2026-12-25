---
title: "Exulux"
summary: "A Windows application that advises a Path of Exile 2 player: what to take, what to wear, what to throw away."
role: "I built all of it: the app, the link with the Path of Building engine, the reading of screenshots, the installer and the updates."
---

## The application

Exulux is an assistant for Path of Exile 2, a game where you build a character out of hundreds of settings. You save your characters in it, and the application answers the two questions that keep coming back: what should I take next, and is this item I just found better than mine?

To compare an item, you copy it from the game, or give a screenshot the application can read. It shows what you gain and what you lose. Everything stays on the computer.

## Not rewriting what already exists

The game’s formulas are very complex, and a free reference already exists: Path of Building, written in Lua. Rewriting it all in Python would have given numbers that were almost right, so wrong. I run its real engine inside the app instead, without its interface. The damage and resistance on screen are its own.

The screen is a web page, served by the program itself and shown in a Windows window. That server only listens to the computer it runs on.

## Keeping up with a moving game

Each season of the game has its own folder: dates, rewards, item names. When a patch comes out, I change those files, not the logic. A command then recomputes reference characters and says what is broken, what changed and what is intact.

The game log can also be read, to follow level and area. It is off by default, and chat lines are ignored. Nothing leaves the PC.

## Shipping for real

Exulux is made to be installed by people other than me. The installer does not need administrator rights. An update only downloads the files that changed, and each one is compared with a fingerprint. If the new version does not start, the previous one comes back by itself.

The installer went from 140 to 39 MB by shipping pictures already made, and the first start is faster.
