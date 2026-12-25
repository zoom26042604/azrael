---
title: "LeForum"
summary: "A complete forum in Go, using only the language’s own library."
role: "A team of three. I made 145 commits out of 202."
---

Topics, replies, roles and moderation. You can sign in with your Google or GitHub account.

Go lets you write a whole site without a framework, so we did. The code is split into layers: what receives the request, what applies the rules, what talks to the database. Between the first two, small filters check who you are and what you are allowed to do.

A background task deletes expired sessions every hour. It is very little code, and a good example of what Go does well: several things at once.
