---
title: "LeForum"
summary: "A complete forum in Go, using only the language’s own library."
role: "A team of three. I made 145 commits out of 202."
---

Topics, replies, roles and moderation. You can sign in with a Google or GitHub account.

The code is split into layers: what receives the request, what applies the rules, what talks to the database. A small background task removes expired sessions every hour.
