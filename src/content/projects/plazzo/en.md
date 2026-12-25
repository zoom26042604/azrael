---
title: "Plazzo"
summary: "A fictional estate agency: the network of its thirteen sites, and its web application."
role: "A team of two, final project of the second year."
---

## Thirteen sites, one network

The head office is in Toulouse, with twelve branches attached to it. A branch has about five workstations, the head office around thirty. Each branch is designed with an encrypted tunnel to the head office, so people work as if they shared a building. In the lab, we built the head office and one branch, and checked that the tunnel holds.

## Who may see what

There are five departments, and a table says what each can read, change or never see. That table was written before touching any server. Rights follow a simple rule: give the minimum, and add more when the need is real.

The web server, visible from outside, is isolated from the internal network. The database stays inside.

## And the application

The same project includes the agency’s own tool: an API for properties, offers and mandates, a site with a map, and data analysis in Python. Doing both sides helps you understand what developers ask of a network, and the other way round.
