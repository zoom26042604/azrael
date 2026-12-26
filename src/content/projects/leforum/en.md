---
title: "LeForum"
summary: "A complete discussion forum, with accounts, categories, votes and notifications, written in Go."
role: "I built the sign-up and sign-in, with Google and GitHub, the server side of the topics, the admin area and the dark theme."
---

## The forum

LeForum is a discussion site. You open a topic, others reply and vote, and everyone is told when someone answers them.

You create an account with an address, or come in with Google or GitHub. There is a light and a dark theme, and the site remembers the choice.

There were three of us, for about a month. I wrote the largest part of it.

## The Go server

In Go, the language’s own library is enough to receive requests and fill pages. We started from there, with only a few extra packages, for the database, passwords and sign-in.

The code is split in layers. The first receives the request, the second applies the rules, the third talks to MySQL. Before reaching the first, each request goes through small filters that check sign-in and permissions. So a new screen for moderators is protected in one line.

## Moderation and clean-up

Any member can report a message. Moderators see the waiting list and decide. The administrator handles roles and categories.

A background task also removes expired sessions every hour, while the server keeps answering. Go makes this easy to write.
