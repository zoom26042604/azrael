---
title: "Capgeminimum"
summary: "A connected foosball table: sensors count the goals, a site handles players, tournaments and the ranking."
role: "I was on infrastructure: the automatic Raspberry Pi setup with Ansible, the Kubernetes cluster and the three Helm packages."
---

## The project

Capgeminimum turns an ordinary foosball table into a connected game. The table counts goals by itself, and a site keeps the players, matches, tournaments and ranking. We built it as a team during a hackathon.

The hackathon’s brief: make a foosball table smart. Two ultrasonic sensors watch the goals. When the ball passes, the measured distance drops at once: that is a goal. The sensor must then be ignored for almost two seconds, or the same ball counts several times. The score shows on a small screen.

The site handles players, tournaments and a ranking computed as in chess: beating someone stronger earns more. A new player starts at one thousand points.

## My part: the infrastructure

I was on infrastructure, with a Raspberry Pi 5 in place of a server. Rather than install everything by hand, I wrote an Ansible script: it updates the system, installs a light Kubernetes, then waits until it answers before finishing.

If the memory card dies, you put in another and run the script again. The machine’s real address stays out of the repository, which only holds an example.

## The Helm packages

Each service has its own Helm package. The interface and the API can go from one to two copies when the load goes up. The database keeps a single copy and a disk of its own, because its data must survive a restart.

So the interface can change without touching the rest, which was handy during the hackathon, when we were all working at once.
