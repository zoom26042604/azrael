---
title: "Exulux"
summary: "A Windows application that helps you build your character in Path of Exile 2."
role: "Personal project. Every commit is mine."
---

## The problem

In Path of Exile 2, a character has hundreds of settings, and an item found on the ground can change everything. Exulux keeps your characters, tells you what to take next and compares the item you just found with the one you wear.

## Not rewriting what exists

The game’s formulas are very complex, and an open reference already exists: Path of Building. Instead of rewriting everything in Python, I run its real engine inside the application. The numbers on screen are therefore its own.

## Built to last

The data of each game season is kept apart from the code: a game update changes data files, not the logic. The application has an installer and updates itself. A new version is only published if the automatic checks pass, with a fingerprint to verify the downloaded file.
