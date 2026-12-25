---
title: "Instant Valorant"
summary: "A site to keep your video game collection, with play time, levels and achievements."
role: "I built the foundation with Docker, the accounts and roles, the games, the library, the achievements and the admin area."
---

## The application

Instant Valorant is a site where everyone keeps their video game collection. Despite its name, it is not about a single game.

You keep your games in a library, with time played and date added. You can take a game from the catalogue, only once, or create your own entry. Each game has levels and achievements, and the first one unlocks by itself when you add it.

There are two roles. A player manages their library. An administrator also manages games, achievements and members, but cannot delete their own account.

## No framework, and you feel it

Working without a framework means writing yourself what you never see. Which page answers which address? Who is signed in? Are they allowed here? The application has one switch for pages and another for the API, controllers that do the work, and views that display.

You then understand what frameworks do for us, and why.

## The front door

Passwords are never stored, only a fingerprint computed with Argon2id, slow to guess. At sign-in the session changes number: a number planted in advance by someone else becomes useless.

Everything starts with Docker. nginx serves images and styles, PHP only handles pages, and PostgreSQL keeps the rest.
