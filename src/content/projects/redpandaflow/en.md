---
title: "RedPandaFlow"
summary: "Shared task boards that move live for everyone."
role: "I built the sign-in, the workspaces and their invitations, the search, the notifications and the live updates, on the server and on the screen. I also did most of the infrastructure."
---

## The project

RedPandaFlow is a shared task board, in the spirit of Trello. A team has a workspace with boards, columns and cards. A card holds a description, a checklist, labels, comments and people. You can search, archive and read back the activity.

The interesting part is what happens with several people. When someone moves a card, it moves for everyone else too, with no reload. You can see who is there, and notifications travel the same way: a connection that stays open between browser and server, using SignalR.

## Rules first

The server is split in four parts. In the middle, the business rules know nothing about the database or the web. Around them, one part describes what can be asked, another talks to PostgreSQL, and the last one receives requests. So I can test a rule without starting a database, and swap a tool without rewriting the rest.

## Signing in, my biggest piece

The access token lasts fifteen minutes. The one that renews it lasts seven days and changes every time it is used. If an old token comes back, it was probably stolen: it is spotted and refused. Both live in cookies that the page’s JavaScript cannot read. Past five attempts a minute, the server makes you wait.

## Shipping without surprises

One command starts everything. There are two separate networks: the API is the only part on both, so the database is never exposed. It also starts after the database, not before, thanks to a health check.

Every time code is pushed, checks look for a forgotten secret, build, test, then publish the image. Scripts back up and restore the database.

Two limits remain. Tests cover the logic, not yet the API with its real database. And going live is still done by hand.
