---
title: "Homelab"
summary: "The server that runs this page, my other sites and my tools."
role: "Personal project. All of it is mine, from setup to upkeep."
---

## A single source of truth

Everything running on this server is described in a Git repository: each site, each tool, its memory, its health checks. I change nothing by hand. I write the state I want, and a robot compares it with the real one and fixes the difference.

It pays off the day something breaks: the history says what changed and when, and going back means restoring the previous version.

## Sites you can throw away

A site like this one keeps nothing. It can be stopped, deleted and recreated identically within seconds. A database is the opposite: it has an identity, and a disk that must outlive it. Telling these two families apart is the most useful thing this project taught me.

Each application also states what it uses and how to check that it is well. If it stops answering, it is restarted without me.

## Seeing it before it hurts

Measurements are taken continuously and shown on dashboards. Another tool checks that the sites really answer, as seen from outside.

The details of the setup are left vague here on purpose: this is a real server, not a lab. I am happy to talk about it in person.
