---
title: "Homelab"
summary: "Le serveur qui fait tourner cette page, mes autres sites et mes outils."
role: "Projet personnel. Tout est de moi, de l’installation à l’entretien."
---

J’ai un serveur loué chez un hébergeur, avec un petit cluster Kubernetes (K3s) dessus. Mes sites y tournent, ainsi que les outils qui les surveillent.

Je ne modifie rien à la main sur le serveur. L’état voulu est écrit dans un dépôt Git, et Argo CD le compare en continu à ce qui tourne vraiment. Quand je change une ligne, il l’applique. Pour revenir en arrière, je remets la version d’avant.

Traefik reçoit les visiteurs et s’occupe des certificats HTTPS. Les outils d’administration, eux, ne sont pas ouverts sur Internet : il faut passer par un réseau privé. Prometheus et Grafana gardent un œil sur les ressources, Uptime Kuma sur la disponibilité.

C’est ici que j’ai compris la différence entre une application qu’on peut jeter et recréer, et une base de données qu’il faut traiter avec soin.
