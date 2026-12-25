---
title: "Capgeminimum"
summary: "A connected foosball table that counts goals, with its cluster on a Raspberry Pi."
role: "Team project, during a Ynov hackathon. I was in charge of the infrastructure."
---

Ultrasonic sensors in the goals, a screen for the score, tournaments and an online leaderboard.

I took care of what keeps it all running: a Kubernetes cluster on a Raspberry Pi 5. The setup is written as an Ansible script, so it can be repeated exactly, and each service has its own Helm package.

The real list of machines stays out of the repository: only an example is published.
