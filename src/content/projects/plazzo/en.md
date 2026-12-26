---
title: "Plazzo"
summary: "A fictional estate agency: the network of its thirteen sites, and its web application."
role: "As a pair, end-of-Bachelor 2 project. I did all the infrastructure: the network, the tunnel, the permissions and the backup plan. My partner wrote the application."
---

## The network

Plazzo is an estate agency invented for the project. Head office is in Toulouse, with about thirty workstations, and twelve branches of five are attached to it. Each is planned with an encrypted tunnel to head office, to work as if everyone were in the same building.

In the mock-up, I built head office and one branch, each with its pfSense firewall, and checked that the tunnel holds. The eleven others are set up the same way with their own addresses: the plan is written.

## Permissions

There are five departments, and a table says for each what it can read, change or not see. I wrote it before touching any server. Anything not allowed is refused.

The public site is isolated in a zone of its own. The database stays inside, and a single path is open between the two.

## The backup plan

The plan sets two numbers: lose one day of work at most, and be back in under four hours. For that it provides a nightly copy, a full copy on Sunday and a copy outside the building. This plan was not put into service.

## The application

My partner wrote the agency’s tool: an API for homes, offers and mandates, a site with a map, and Python analysis of prices and most viewed listings. Having both sides in one project helps you see what developers ask of the network, and the other way round.
