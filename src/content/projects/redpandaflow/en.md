---
title: "RedPandaFlow"
summary: "Shared task boards that move live for everyone."
role: "A team of two. I made 94 commits out of 156 on the server, 86 out of 103 on the interface and 17 out of 20 on the infrastructure."
---

When someone moves a card, the others see it move without reloading the page.

On the server, the business rules know nothing about the database or the web. On the infrastructure side there are two Docker networks: only the server touches both, so the database is never exposed.

I spent time on signing in. The access token lasts fifteen minutes and the browser keeps it out of reach of JavaScript. The one that renews it changes at every use: if an old one comes back, it was stolen, and that is detected.

Before each release, automatic checks look for forgotten secrets, compile and run the tests. One limit remains: the tests cover the logic, not yet the API with its real database.
