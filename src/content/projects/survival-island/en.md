---
title: "Survival Island"
summary: "Last thirty days on a desert island, without leaving the terminal."
role: "I built the rules of the game: the gauges, the actions, the events and the saves. I also wrote the tests and the documentation."
---

## The game

Everything happens in the terminal. Each day you choose: fish, look for water, sleep or explore. Three gauges, hunger, thirst and energy, decide whether you see tomorrow. After thirty days, you win.

## The actions

Fishing feeds you but tires you. Sleeping rests you, but you wake up hungry and thirsty. Exploring costs the most, and it is the only way to come across something. There are random events too: rain eases thirst, an animal sometimes comes by and you must flee or hunt, and now and then you find something to keep you going.

## The tests

The rules are kept apart from the display. About thirty tests check the game without anyone typing: a gauge never goes past one hundred, the game stops when it should.
