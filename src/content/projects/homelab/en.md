---
title: "Homelab"
summary: "My own server, which I set up and look after alone. It hosts this site, my CV and my tools."
role: "I did all of it, from installation to upkeep: the server, the deployments, the metrics and the backups."
---

## A single source of truth

My homelab is a rented server where I host what I make myself, instead of handing it to a ready-made service. It holds this portfolio, my CV site, a game and my personal tools. It is where I practise my trade for real: installing, updating, watching, repairing.

Everything running on this server is described in a Git repository: every site, every tool, its memory, its health checks. I change nothing by hand. I write the state I want, a robot compares it with the real one and closes the gap.

The benefit shows the day something breaks: the history says what changed and when, and going back means restoring the version before.

## Sites you can throw away

A site like this one keeps nothing. It can be stopped, deleted and recreated identically in seconds. A database is the opposite: it has an identity, and a disk that must outlive it. Telling these two families apart is the most useful thing this project taught me.

Each application also states what it consumes and how to check it is well. If it stops answering, it is restarted without me.

## Seeing it coming

Measurements are taken all the time and shown on dashboards. Another tool checks that the sites really answer, seen from outside. The two do not say the same thing: a program can be perfectly well on the server and still be out of reach for a visitor.

## What I keep to myself

The details of the setup are kept vague here on purpose: it is a real server, not a mock-up. Saying which tools run it and how to get in would teach a recruiter nothing useful, and someone else a lot. I am happy to talk about it in person.
