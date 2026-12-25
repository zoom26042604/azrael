---
title: "Homelab"
summary: "The server that runs this page, my other sites and my tools."
role: "Personal project. All of it is mine, from setup to upkeep."
---

I rent a server and run a small Kubernetes cluster (K3s) on it. My sites live there, along with the tools that watch over them.

I never change anything by hand on the server. The state I want is written in a Git repository, and Argo CD keeps comparing it with what is really running. When I change a line, it applies it. To go back, I restore the previous version.

Traefik receives visitors and handles the HTTPS certificates. The admin tools are not open to the Internet: you have to go through a private network. Prometheus and Grafana watch the resources, Uptime Kuma watches availability.

This is where I understood the difference between an application you can throw away and recreate, and a database you have to treat with care.
