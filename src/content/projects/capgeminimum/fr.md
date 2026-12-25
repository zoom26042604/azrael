---
title: "Capgeminimum"
summary: "Un baby-foot connecté qui compte les buts, avec son cluster sur Raspberry Pi."
role: "En équipe, pendant un hackathon Ynov. J’étais à l’infrastructure."
---

## Du but au classement

Des capteurs à ultrasons dans les buts, un écran pour le score, puis des tournois et un classement en ligne calculé comme aux échecs : battre plus fort que soi rapporte davantage.

## Ma partie : ce qui fait tourner le tout

J’ai monté un petit cluster Kubernetes sur un Raspberry Pi 5. L’installation est écrite dans un script Ansible : si la carte mémoire meurt, on relance le script au lieu de se souvenir de ce qu’on avait fait.

Chaque service a son propre paquet Helm : l’interface, l’API et la base. On peut donc en mettre un à jour sans toucher aux autres.
