---
title: "2048"
summary: "The sliding tiles game, with an online leaderboard."
role: "I built all of it: the rules, the display, the saved game and the ranking."
---

## The game

You push tiles, two equal tiles add up, and you try to reach 2048. It plays with the keyboard or a finger. The game runs on my server: you can play it now. If you close the page, your game waits for you.

## Moving the tiles

Pushing left takes some thought: pack the tiles, add the pairs, never add the same one twice. Rather than write that rule four times, I wrote it once. For the other directions, the board is turned, pushed left, then turned back. A mistake is fixed in one place.

After each move a tile appears: a 2 nine times out of ten, a 4 otherwise.

## The leaderboard

Scores are kept in a small database, a single file. The leaderboard only keeps each person’s best score, otherwise one good player would fill the page. It refreshes by itself when someone finishes a game.
