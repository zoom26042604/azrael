---
title: "Capgeminimum"
summary: "Un baby-foot connecté qui compte les buts, avec son cluster sur Raspberry Pi."
role: "En équipe, pendant un hackathon Ynov. J’étais à l’infrastructure."
---

Des capteurs à ultrasons dans les buts, un écran pour le score, des tournois et un classement en ligne.

Je me suis occupé de ce qui fait tourner l’ensemble : un cluster Kubernetes sur un Raspberry Pi 5. L’installation est écrite dans un script Ansible, donc on peut la refaire à l’identique, et chaque service a son propre paquet Helm.

La liste réelle des machines reste hors du dépôt : seul un exemple est publié.
