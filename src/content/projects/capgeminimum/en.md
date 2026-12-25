---
title: "Capgeminimum"
summary: "A connected foosball table: sensors count the goals, a site handles players, tournaments and the ranking."
role: "I was on infrastructure: the automatic Raspberry Pi setup with Ansible, the Kubernetes cluster and the three Helm packages."
---

## A table that keeps score

Capgeminimum turns an ordinary foosball table into a connected game. The table counts goals by itself, and a site keeps the players, matches, tournaments and ranking. We built it as a team during a hackathon.

The hackathon’s brief: make a foosball table smart. Two ultrasonic sensors watch the goals. When the ball passes, the measured distance drops at once: that is a goal. The sensor must then be ignored for almost two seconds, or the same ball counts several times. The score shows on a small screen.

The site handles players, tournaments and a ranking computed as in chess: beating someone stronger earns more. A new player starts at one thousand points.

## My part: what runs it all

I was on infrastructure, with a Raspberry Pi 5 in place of a server. Rather than install everything by hand, I wrote an Ansible script: it updates the system, installs a light Kubernetes, then waits until it really answers before calling itself done.

If the memory card dies, you put in another and run the script again. Nobody has to remember what I had done. The machine’s real address stays out of the repository, which only holds an example.

## Three services, three packages

Each service has its own Helm package. The interface and the API can go from one to two copies when the load goes up. The database keeps a single copy and a disk of its own, because its data must survive a restart.

So the interface can change without touching the rest, which matters when several people work at once and against the clock.
