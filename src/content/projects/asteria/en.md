---
title: "Asteria"
summary: "A site for playing tabletop role-playing games remotely: your characters, your games and an online table."
role: "I handle the infrastructure: architecture, hosting choice, budget. On the site, I built the navigation bar, the home page, the sign-in, account and tables pages, and their mobile version."
---

## The project

Asteria is a platform for playing tabletop role-playing games remotely. You discover the world on the site, create an account, prepare your characters, then join a table where the game is played with others.

It is a YDAYS project: a team of students from several trades, with time taken from the school year. It started in September 2025 and is still going. I wear two hats: infrastructure, and a good share of the site.

## Deciding before renting

Before renting anything, I wrote down the target architecture, compared hosts, costed the budget and looked into the domain name. These documents are read by people who are not technical. A word like "container" does not help them. A diagram, a price and another possible solution do.

Every big decision is written down with its reason. Six months later, when someone asks why, the answer exists, and nobody replays the discussion.

## The site

I built it with Angular. Public pages are prepared in advance: they show up fast and search engines read them easily. Pages that depend on the player are built in their browser. Choosing page by page avoids paying the price of the heaviest solution everywhere.

## The heart of the game

The first API was written with Express. The team is now building a game service in Java, where the rules are kept apart from everything else. They do not even read the system clock: the time is handed to them. So a test can replay exactly the same game. A teammate started this part, and I mostly learned from it.
