---
title: "Capgeminimum"
summary: "A connected foosball table that counts goals, with its cluster on a Raspberry Pi."
role: "Team project, during a Ynov hackathon. I was in charge of the infrastructure."
---

## From the goal to the leaderboard

Ultrasonic sensors in the goals, a screen for the score, then tournaments and an online ranking worked out as in chess: beating someone stronger earns you more.

## My part: what keeps it running

I set up a small Kubernetes cluster on a Raspberry Pi 5. The installation is written as an Ansible script: if the memory card dies, you run the script again instead of trying to remember what you did.

Each service has its own Helm package: the interface, the API and the database. One can be updated without touching the others.
