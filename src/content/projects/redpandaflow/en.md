---
title: "RedPandaFlow"
summary: "Shared task boards that move live for everyone."
role: "A team of two. I made 94 commits out of 156 on the server, 86 out of 103 on the interface and 17 out of 20 on the infrastructure."
---

## Everything moves live

When someone moves a card, the others see it move without reloading the page. Notifications arrive the same way.

## Rules kept safe

On the server side, the business rules know nothing about the database or the web, so they can be tested alone. On the infrastructure side, there are two separate networks: only the API touches both, so the database is never exposed.

## Signing in, my biggest piece

The access token is short-lived, and the browser keeps it out of reach of JavaScript. The one that renews it changes every time: if an old one comes back, it was probably stolen, and we detect it. Attempts that come too fast are slowed down.

## What is missing

Before each release, automatic checks look for forgotten secrets, build and run the tests. One limit remains: the tests cover the logic, not yet the API with its real database.
