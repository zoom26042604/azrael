---
title: "LeForum"
summary: "A complete forum in Go, written without a framework."
role: "A team of three. I made 145 commits out of 202."
---

## A real forum

Topics, replies, categories, votes and notifications. You create an account with an address, or come in with Google or GitHub. There is a light and a dark theme, and the site remembers the choice.

There were three of us, for about a month. I am the biggest contributor, with 145 commits out of 202.

## No framework, on purpose

In Go, the language’s own library is enough to receive requests and fill pages. We started from there, with only a few extra packages, for the database, passwords and sign-in.

The code is split in layers. The first receives the request, the second applies the rules, the third talks to MySQL. Before reaching the first, each request goes through small filters: who are you, and are you allowed? So a new screen for moderators is protected in one line.

## Keeping the house clean

Any member can report a message. Moderators see the waiting list and decide. The administrator handles roles and categories.

There is also invisible housekeeping. An expired session must not stay in the database: a background task removes them every hour, while the server keeps answering. It is little code, and a good example of what Go does well: several things at once.
