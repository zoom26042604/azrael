---
title: "Escape game"
summary: "An escape game in the browser: ten minutes to get into a house, then into the computer hidden inside."
role: "I built the interface: the house seen at an angle, the computer desktop and its windows, the server room, the hints, the sign-in and ranking pages."
---

## The game

You have to get into a house, then into the computer inside it, reach the server and get out, in ten minutes. It all happens in the browser, with hints, sounds, an account and a leaderboard at the end. Two of us made it, and I was mostly on the interface.

## The rooms

Rooms are seen at an angle, as in old adventure games, and drawn point by point in the page. Each room has its own drawing code: one can be added without harming the others.

Then you enter a computer, with a sign-in screen, a desktop, windows you can move and a file explorer you can search. I am not giving the solutions here.

## The data

There is no database. Accounts and the leaderboard fit in plain files, read and written by a small server. For a game this size, that was enough.
