---
title: "Wishtris"
summary: "A falling-block game in a JavaFX window."
role: "I built all of it: the board, the pieces, the game loop, the score and the display."
---

## The game

Bricks fall on a board of ten squares by twenty. You turn them, fit them, and a full line disappears for points. All in a JavaFX window, with the score on the side.

## The code

The board checks whether a piece fits in a place. The game loop lowers the piece every half second, and the display draws the result. A factory picks the next piece at random among the shapes.

I reused that pattern here, seen in my Java exercises. Before each move, the new position is tried without moving. If it does not fit, nothing happens, which settles walls, floor and other pieces at once.
