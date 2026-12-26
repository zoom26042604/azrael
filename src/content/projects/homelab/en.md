---
title: "Homelab"
summary: "My own server, which I set up and look after alone. It hosts this site, my CV and my tools."
role: "I did all of it, from installation to upkeep: the server, the deployments, the metrics and the backups."
---

## The server

My homelab is a rented server where I host what I make myself, instead of handing it to a ready-made service. It holds this portfolio, my CV site, a game and my personal tools. I also use it to learn how to install, update, monitor and repair a server.

I started in January 2024 with Docker and Docker Compose. Everything moved to Kubernetes in 2026.

Everything running on this server is described in a Git repository: every site, every tool, its memory, its health checks. I change nothing by hand. I write the state I want, a robot compares it with the real one and closes the gap.

When something breaks, the history says what changed and when, and going back means restoring the version before.

## Sites and databases

A site like this one keeps nothing. It can be stopped, deleted and recreated identically in seconds. A database needs to keep its name and its disk, even when it restarts. Learning to treat the two differently is what helped me most in this project.

Each application also states what it consumes and how to check it is well. If it stops answering, it is restarted without me.

## Monitoring

Measurements are taken all the time and shown on dashboards. Another tool checks from outside that the sites answer. Both are needed, because a program can be perfectly well on the server and still be out of reach for a visitor.

## What I leave out

This server is in use, so I do not say here which tools run it or how to get in. I can talk about it in person.
